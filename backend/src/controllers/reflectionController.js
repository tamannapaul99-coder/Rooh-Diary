import { ComfortHeld } from '../models/ComfortHeld.js';
import { UnsentLetter } from '../models/UnsentLetter.js';
import { JournalEntry } from '../models/JournalEntry.js';
import { MoodLog } from '../models/MoodLog.js';
import { SavedPrompt } from '../models/SavedPrompt.js';

export async function listComforts(req, res, next) {
  try {
    const comforts = await ComfortHeld.find({ userId: req.userId }).sort({ createdAt: -1 }).lean();
    res.json({ comforts });
  } catch (err) {
    next(err);
  }
}

export async function toggleHoldComfort(req, res, next) {
  try {
    const { whisperId, quote, sourceLabel } = req.body;

    if (whisperId) {
      const existing = await ComfortHeld.findOne({ userId: req.userId, whisperId });
      if (existing) {
        await existing.deleteOne();
        return res.json({ held: false, removedId: existing._id });
      }
    }

    if (!quote || !String(quote).trim()) {
      return res.status(400).json({ message: 'Comfort quote is required.' });
    }

    const dateLabel = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
    });

    const comfort = await ComfortHeld.create({
      userId: req.userId,
      whisperId: whisperId || null,
      quote: String(quote).trim(),
      sourceLabel: sourceLabel || 'Anonymous whisper',
      receivedDateLabel: `Received ${dateLabel}`,
    });

    res.status(201).json({ held: true, comfort });
  } catch (err) {
    next(err);
  }
}

export async function toggleComfortGratitude(req, res, next) {
  try {
    const comfort = await ComfortHeld.findOne({ _id: req.params.id, userId: req.userId });
    if (!comfort) {
      return res.status(404).json({ message: 'Comfort item not found.' });
    }
    comfort.gratitudeSent = !comfort.gratitudeSent;
    await comfort.save();
    res.json({ comfort });
  } catch (err) {
    next(err);
  }
}

export async function removeComfort(req, res, next) {
  try {
    const removed = await ComfortHeld.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!removed) {
      return res.status(404).json({ message: 'Comfort item not found.' });
    }
    res.json({ message: 'Removed from comforts held.' });
  } catch (err) {
    next(err);
  }
}

export async function listLetters(req, res, next) {
  try {
    const letters = await UnsentLetter.find({ userId: req.userId }).sort({ createdAt: 1 }).lean();
    res.json({ letters });
  } catch (err) {
    next(err);
  }
}

export async function createLetter(req, res, next) {
  try {
    const { recipientTitle, body } = req.body;
    if (!recipientTitle || !String(recipientTitle).trim() || !body || !String(body).trim()) {
      return res.status(400).json({ message: 'Both recipient title and letter message are required.' });
    }

    const letter = await UnsentLetter.create({
      userId: req.userId,
      recipientTitle: String(recipientTitle).trim(),
      body: String(body).trim(),
      iconType: 'mail',
      isSealed: true,
    });

    res.status(201).json({ letter });
  } catch (err) {
    next(err);
  }
}

export async function updateLetter(req, res, next) {
  try {
    const { recipientTitle, body, isSealed } = req.body;
    const letter = await UnsentLetter.findOne({ _id: req.params.id, userId: req.userId });
    if (!letter) {
      return res.status(404).json({ message: 'Unsent letter not found.' });
    }

    if (typeof recipientTitle === 'string' && recipientTitle.trim()) {
      letter.recipientTitle = recipientTitle.trim();
    }
    if (typeof body === 'string' && body.trim()) {
      letter.body = body.trim();
    }
    if (typeof isSealed === 'boolean') {
      letter.isSealed = isSealed;
    }

    await letter.save();
    res.json({ letter });
  } catch (err) {
    next(err);
  }
}

export async function deleteLetter(req, res, next) {
  try {
    const deleted = await UnsentLetter.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!deleted) {
      return res.status(404).json({ message: 'Unsent letter not found.' });
    }
    res.json({ message: 'Unsent letter dissolved safely.' });
  } catch (err) {
    next(err);
  }
}

export async function listSavedPrompts(req, res, next) {
  try {
    const savedPrompts = await SavedPrompt.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .lean();
    res.json({ savedPrompts });
  } catch (err) {
    next(err);
  }
}

export async function toggleSavedPrompt(req, res, next) {
  try {
    const { promptId, promptText, category } = req.body;
    if (!promptId || !promptText || !category) {
      return res.status(400).json({ message: 'Prompt details are required.' });
    }

    const existing = await SavedPrompt.findOne({ userId: req.userId, promptId });
    if (existing) {
      await existing.deleteOne();
      return res.json({ saved: false, promptId });
    }

    const savedPrompt = await SavedPrompt.create({
      userId: req.userId,
      promptId: String(promptId).trim(),
      promptText: String(promptText).trim(),
      category: String(category).trim(),
    });
    res.status(201).json({ saved: true, savedPrompt });
  } catch (err) {
    next(err);
  }
}

export async function exportArchive(req, res, next) {
  try {
    const [entries, moodTapestry, comfortsHeld, unsentLetters, savedPrompts] = await Promise.all([
      JournalEntry.find({ userId: req.userId }).sort({ recordedAt: -1 }).lean(),
      MoodLog.find({ userId: req.userId }).sort({ dateKey: -1 }).lean(),
      ComfortHeld.find({ userId: req.userId }).sort({ createdAt: -1 }).lean(),
      UnsentLetter.find({ userId: req.userId }).sort({ createdAt: -1 }).lean(),
      SavedPrompt.find({ userId: req.userId }).sort({ createdAt: -1 }).lean(),
    ]);

    const payload = {
      sanctuary: 'Rooh Diary — Emotional Sanctuary Journal',
      exportedAt: new Date().toISOString(),
      owner: {
        name: req.user.name,
        location: req.user.locationLabel,
      },
      summary: {
        totalEntries: entries.length,
        moodDaysRecorded: moodTapestry.length,
        comfortsHeldCount: comfortsHeld.length,
        unsentLettersCount: unsentLetters.length,
        savedPromptsCount: savedPrompts.length,
      },
      entries,
      moodTapestry,
      comfortsHeld,
      unsentLetters,
      savedPrompts,
    };

    res.json(payload);
  } catch (err) {
    next(err);
  }
}
