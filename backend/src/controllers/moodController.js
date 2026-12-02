import { MoodLog } from '../models/MoodLog.js';
import { seedMoodTapestryForUser } from '../seed/seedService.js';
import { formatDateKey, mapMoodToTapestry } from '../utils/moodMapper.js';

export async function getMoodTapestry(req, res, next) {
  try {
    await seedMoodTapestryForUser(req.userId);
    const pebbles = await MoodLog.find({ userId: req.userId })
      .sort({ dateKey: -1 })
      .limit(30)
      .lean();

    const ordered = pebbles.reverse();
    const todayKey = formatDateKey(new Date());
    const todayMood = ordered.find((p) => p.dateKey === todayKey) || ordered[ordered.length - 1] || null;

    res.json({
      pebbles: ordered,
      todayMood,
    });
  } catch (err) {
    next(err);
  }
}

export async function logTodayMood(req, res, next) {
  try {
    const { mood, note } = req.body;
    if (!mood) {
      return res.status(400).json({ message: 'Mood selection is required.' });
    }

    const dateKey = formatDateKey(new Date());
    const { tapestryCategory, moodTitle } = mapMoodToTapestry(mood);

    const updateFields = {
      dayLabel: 'Today',
      mood,
      tapestryCategory,
      moodTitle,
    };

    if (typeof note === 'string' && note.trim()) {
      updateFields.note = note.trim();
    } else {
      updateFields.note = `Heart checked in feeling ${mood.toLowerCase()}.`;
    }

    const pebble = await MoodLog.findOneAndUpdate(
      { userId: req.userId, dateKey },
      {
        $set: updateFields,
        $setOnInsert: { shapeIndex: 29 },
      },
      { upsert: true, new: true }
    ).lean();

    res.json({ pebble });
  } catch (err) {
    next(err);
  }
}
