import { Whisper } from '../models/Whisper.js';
import { ComfortHeld } from '../models/ComfortHeld.js';
import { seedGlobalWhispersIfEmpty } from '../seed/seedService.js';

const CATEGORY_TO_THEME = {
  solace: { cardTheme: 'lavender', iconName: 'water_drop' },
  hope: { cardTheme: 'almond', iconName: 'bakery_dining' },
  grief: { cardTheme: 'ivory', iconName: 'history_edu' },
  letters: { cardTheme: 'lavender', iconName: 'mail' },
  midnight: { cardTheme: 'ivory', iconName: 'nights_stay' },
};

export async function listWhispers(req, res, next) {
  try {
    await seedGlobalWhispersIfEmpty();
    const { category } = req.query;
    const filter = {};
    if (category && category !== 'all') {
      filter.category = category;
    }

    const [whispers, heldComforts] = await Promise.all([
      Whisper.find(filter).sort({ createdAt: -1 }).lean(),
      ComfortHeld.find({ userId: req.userId, whisperId: { $ne: null } }).select('whisperId').lean(),
    ]);

    const heldIds = new Set(heldComforts.map((c) => String(c.whisperId)));
    const userIdStr = String(req.userId);

    const formatted = whispers.map((w) => ({
      _id: w._id,
      content: w.content,
      category: w.category,
      cardTheme: w.cardTheme,
      iconName: w.iconName,
      imageUrl: w.imageUrl,
      createdAt: w.createdAt,
      hasSentWarmth: Array.isArray(w.warmthBy) && w.warmthBy.some((id) => String(id) === userIdStr),
      isHeld: heldIds.has(String(w._id)),
    }));

    res.json({ whispers: formatted });
  } catch (err) {
    next(err);
  }
}

export async function createWhisper(req, res, next) {
  try {
    const { content, category } = req.body;
    if (!content || !String(content).trim()) {
      return res.status(400).json({ message: 'Please write a gentle whisper before releasing.' });
    }

    const validCategory = CATEGORY_TO_THEME[category] ? category : 'solace';
    const { cardTheme, iconName } = CATEGORY_TO_THEME[validCategory];

    const whisper = await Whisper.create({
      authorId: req.userId,
      content: String(content).trim(),
      category: validCategory,
      cardTheme,
      iconName,
    });

    res.status(201).json({
      whisper: {
        _id: whisper._id,
        content: whisper.content,
        category: whisper.category,
        cardTheme: whisper.cardTheme,
        iconName: whisper.iconName,
        imageUrl: whisper.imageUrl,
        createdAt: whisper.createdAt,
        hasSentWarmth: false,
        isHeld: false,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function toggleWarmth(req, res, next) {
  try {
    const whisper = await Whisper.findById(req.params.id);
    if (!whisper) {
      return res.status(404).json({ message: 'Whisper not found.' });
    }

    const userIdStr = String(req.userId);
    const idx = whisper.warmthBy.findIndex((id) => String(id) === userIdStr);
    let hasSentWarmth = false;

    if (idx === -1) {
      whisper.warmthBy.push(req.userId);
      hasSentWarmth = true;
    } else {
      whisper.warmthBy.splice(idx, 1);
      hasSentWarmth = false;
    }

    await whisper.save();
    res.json({
      _id: whisper._id,
      hasSentWarmth,
    });
  } catch (err) {
    next(err);
  }
}
