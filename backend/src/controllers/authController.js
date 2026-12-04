import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { JournalEntry } from '../models/JournalEntry.js';
import { MoodLog } from '../models/MoodLog.js';
import { ComfortHeld } from '../models/ComfortHeld.js';
import { UnsentLetter } from '../models/UnsentLetter.js';
import { SavedPrompt } from '../models/SavedPrompt.js';
import { signToken } from '../middleware/authMiddleware.js';
import { ensureDemoSanctuaryUser, seedMoodTapestryForUser } from '../seed/seedService.js';

function sanitizeUser(userDoc) {
  return {
    id: userDoc._id,
    name: userDoc.name,
    email: userDoc.email,
    avatarStyle: userDoc.avatarStyle,
    locationLabel: userDoc.locationLabel,
    passcodeEnabled: Boolean(userDoc.passcodeEnabled),
    hasPasscodePin: Boolean(userDoc.passcodeHash),
    ambientSound: userDoc.ambientSound,
    ambientVolume: userDoc.ambientVolume,
    isDemo: Boolean(userDoc.isDemo),
  };
}

export async function startDemoSession(req, res, next) {
  try {
    const user = await ensureDemoSanctuaryUser();
    const fullUser = await User.findById(user._id).select('+passcodeHash');
    const token = signToken(fullUser._id);
    res.json({
      token,
      user: sanitizeUser(fullUser),
    });
  } catch (err) {
    next(err);
  }
}

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ message: 'A sanctuary with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash,
      passcodeEnabled: false,
      isDemo: false,
    });

    await seedMoodTapestryForUser(user._id);
    const token = signToken(user._id);

    res.status(201).json({
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select(
      '+passwordHash +passcodeHash'
    );
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = signToken(user._id);
    res.json({
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req, res, next) {
  try {
    const user = await User.findById(req.userId).select('+passcodeHash');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.json({ user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const user = await User.findById(req.userId).select('+passcodeHash');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const { name, avatarStyle, locationLabel, passcodeEnabled, passcodePin, ambientSound, ambientVolume } =
      req.body;

    if (typeof name === 'string' && name.trim()) user.name = name.trim();
    if (avatarStyle === 'realistic' || avatarStyle === 'illustrated') user.avatarStyle = avatarStyle;
    if (typeof locationLabel === 'string') user.locationLabel = locationLabel.trim();
    if (typeof passcodeEnabled === 'boolean') user.passcodeEnabled = passcodeEnabled;
    if (['Soft Rain', 'Wind Chimes', 'Forest Dusk'].includes(ambientSound)) {
      user.ambientSound = ambientSound;
    }
    if (typeof ambientVolume === 'number' && ambientVolume >= 0 && ambientVolume <= 100) {
      user.ambientVolume = ambientVolume;
    }

    if (typeof passcodePin === 'string' && /^\d{4}$/.test(passcodePin)) {
      user.passcodeHash = await bcrypt.hash(passcodePin, 10);
      user.passcodeEnabled = true;
    }

    await user.save();
    res.json({ user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
}

export async function verifyPasscode(req, res, next) {
  try {
    const { pin } = req.body;
    const user = await User.findById(req.userId).select('+passcodeHash');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    if (!user.passcodeEnabled || !user.passcodeHash) {
      return res.json({ verified: true });
    }
    const valid = await bcrypt.compare(String(pin || ''), user.passcodeHash);
    if (!valid) {
      return res.status(403).json({ verified: false, message: 'Passcode did not match.' });
    }
    res.json({ verified: true });
  } catch (err) {
    next(err);
  }
}

export async function deleteAccount(req, res, next) {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    if (user.isDemo) {
      return res.status(400).json({
        message: 'The shared demo sanctuary cannot be deleted. Register a personal account to manage full account deletion.',
      });
    }

    await Promise.all([
      JournalEntry.deleteMany({ userId: req.userId }),
      MoodLog.deleteMany({ userId: req.userId }),
      ComfortHeld.deleteMany({ userId: req.userId }),
      UnsentLetter.deleteMany({ userId: req.userId }),
      SavedPrompt.deleteMany({ userId: req.userId }),
    ]);

    await User.deleteOne({ _id: req.userId });

    res.json({ message: 'Your sanctuary account and all personal data have been permanently deleted.' });
  } catch (err) {
    next(err);
  }
}
