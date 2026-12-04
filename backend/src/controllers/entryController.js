import { JournalEntry } from '../models/JournalEntry.js';
import { MoodLog } from '../models/MoodLog.js';
import { formatDateKey, mapMoodToTapestry } from '../utils/moodMapper.js';

const GENTLE_INQUIRIES = [
  'What thought has been lingering in the back of your mind?',
  'Where in your body are you holding today’s quiet tension?',
  'What small kindness did you offer yourself without noticing?',
  'If tonight could speak softly to you, what would it say?',
  'What are you ready to lay down before resting?',
];

export async function listEntries(req, res, next) {
  try {
    const { mood, category, tag, search, bookmarked } = req.query;
    const filter = { userId: req.userId };

    if (mood && mood !== 'all') {
      filter.mood = mood;
    }
    if (category && category !== 'all') {
      filter.category = category;
    }
    if (tag) {
      filter.tags = tag.replace(/^#/, '');
    }
    if (bookmarked === 'true') {
      filter.isBookmarked = true;
    }
    if (search && String(search).trim()) {
      const q = String(search).trim();
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
        { tags: { $regex: q, $options: 'i' } },
      ];
    }

    const entries = await JournalEntry.find(filter).sort({ recordedAt: -1 }).lean();

    const memoryHighlight =
      entries.find((e) => e.isMemoryHighlight) || null;
    const timelineEntries = entries.filter((e) => !e.isMemoryHighlight);

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayEntriesCount = await JournalEntry.countDocuments({
      userId: req.userId,
      recordedAt: { $gte: startOfToday },
    });

    const dayIndex = new Date().getDate() % GENTLE_INQUIRIES.length;

    res.json({
      entries: timelineEntries,
      allCount: entries.length,
      memoryHighlight,
      todayMomentsCount: Math.max(4, todayEntriesCount + 3),
      dailyInquiry: GENTLE_INQUIRIES[0],
      inquiryPool: GENTLE_INQUIRIES,
      todayInquiryAlt: GENTLE_INQUIRIES[dayIndex],
    });
  } catch (err) {
    next(err);
  }
}

export async function getEntry(req, res, next) {
  try {
    const entry = await JournalEntry.findOne({
      _id: req.params.id,
      userId: req.userId,
    }).lean();

    if (!entry) {
      return res.status(404).json({ message: 'Journal entry not found.' });
    }
    res.json({ entry });
  } catch (err) {
    next(err);
  }
}

export async function createEntry(req, res, next) {
  try {
    const {
      title,
      content,
      mood,
      category,
      tags,
      ambience,
      promptUsed,
      isPrivate,
      isDraft,
      recordedAt,
    } = req.body;
    if (!content || !String(content).trim()) {
      return res.status(400).json({ message: 'Please write a few words before sealing your page.' });
    }

    const cleanedTags = Array.isArray(tags)
      ? tags.map((t) => String(t).replace(/^#/, '').trim()).filter(Boolean)
      : [];

    const parsedDate = recordedAt ? new Date(recordedAt) : new Date();
    const validRecordedAt = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;

    const entry = await JournalEntry.create({
      userId: req.userId,
      title: title && String(title).trim() ? String(title).trim() : 'Quiet reflection',
      content: String(content).trim(),
      mood: mood || 'Reflective',
      category: category || 'Daily Reflection',
      tags: cleanedTags,
      ambience: ambience || '',
      promptUsed: promptUsed || '',
      isPrivate: isPrivate !== undefined ? Boolean(isPrivate) : true,
      isDraft: Boolean(isDraft),
      recordedAt: validRecordedAt,
    });

    // Also update today's Mood Tapestry pebble gently
    const dateKey = formatDateKey(new Date());
    const { tapestryCategory, moodTitle } = mapMoodToTapestry(entry.mood);
    await MoodLog.findOneAndUpdate(
      { userId: req.userId, dateKey },
      {
        $set: {
          dayLabel: 'Today',
          mood: entry.mood,
          tapestryCategory,
          moodTitle,
          note: entry.title || entry.content.slice(0, 110),
        },
        $setOnInsert: {
          shapeIndex: 29,
        },
      },
      { upsert: true, new: true }
    );

    res.status(201).json({ entry });
  } catch (err) {
    next(err);
  }
}

export async function updateEntry(req, res, next) {
  try {
    const { title, content, mood, category, tags, ambience, isPrivate, isDraft, recordedAt } = req.body;
    const entry = await JournalEntry.findOne({ _id: req.params.id, userId: req.userId });
    if (!entry) {
      return res.status(404).json({ message: 'Journal entry not found.' });
    }

    if (typeof title === 'string') {
      entry.title = title.trim() || 'Quiet reflection';
    }
    if (typeof content === 'string' && content.trim()) {
      entry.content = content.trim();
    }
    if (mood) {
      entry.mood = mood;
    }
    if (category) {
      entry.category = category;
    }
    if (Array.isArray(tags)) {
      entry.tags = tags.map((t) => String(t).replace(/^#/, '').trim()).filter(Boolean);
    }
    if (typeof ambience === 'string') {
      entry.ambience = ambience;
    }
    if (typeof isPrivate === 'boolean') {
      entry.isPrivate = isPrivate;
    }
    if (typeof isDraft === 'boolean') {
      entry.isDraft = isDraft;
    }
    if (recordedAt) {
      const parsed = new Date(recordedAt);
      if (!Number.isNaN(parsed.getTime())) {
        entry.recordedAt = parsed;
      }
    }

    await entry.save();
    res.json({ entry });
  } catch (err) {
    next(err);
  }
}

export async function toggleBookmark(req, res, next) {
  try {
    const entry = await JournalEntry.findOne({ _id: req.params.id, userId: req.userId });
    if (!entry) {
      return res.status(404).json({ message: 'Journal entry not found.' });
    }
    entry.isBookmarked = !entry.isBookmarked;
    await entry.save();
    res.json({ entry });
  } catch (err) {
    next(err);
  }
}

export async function deleteEntry(req, res, next) {
  try {
    const deleted = await JournalEntry.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!deleted) {
      return res.status(404).json({ message: 'Journal entry not found.' });
    }
    res.json({ message: 'Reflection dissolved into ash and released.' });
  } catch (err) {
    next(err);
  }
}
