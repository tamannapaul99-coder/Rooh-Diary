import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { JournalEntry } from '../models/JournalEntry.js';
import { MoodLog } from '../models/MoodLog.js';
import { Whisper } from '../models/Whisper.js';
import { ComfortHeld } from '../models/ComfortHeld.js';
import { UnsentLetter } from '../models/UnsentLetter.js';
import { BlogArticle } from '../models/BlogArticle.js';
import { BLOG_ARTICLES } from './blogArticlesData.js';
import { formatDateKey } from '../utils/moodMapper.js';

const STITCH_PEBBLES = [
  { dayLabel: 'May 1', tapestryCategory: 'Reflective', mood: 'Reflective', moodTitle: 'Reflective Stillness', note: 'Sat by the window observing early morning mist. Felt balanced.' },
  { dayLabel: 'May 2', tapestryCategory: 'Peaceful', mood: 'Quiet', moodTitle: 'Gentle Peace', note: 'A quiet walk through the pine reserve. Breathing felt deep and unburdened.' },
  { dayLabel: 'May 3', tapestryCategory: 'Peaceful', mood: 'Quiet', moodTitle: 'Gentle Peace', note: 'Tended to house herbs. Mind settled easily.' },
  { dayLabel: 'May 4', tapestryCategory: 'Radiant', mood: 'Grateful', moodTitle: 'Warm Radiance', note: 'Shared tea and candid laughter with an old acquaintance.' },
  { dayLabel: 'May 5', tapestryCategory: 'Reflective', mood: 'Reflective', moodTitle: 'Reflective Stillness', note: 'Journaling late under warm reading lamplight.' },
  { dayLabel: 'May 6', tapestryCategory: 'Dusk', mood: 'Heavy', moodTitle: 'Tender Dusk', note: 'Felt the heaviness of overdue sleep. Rested without self-criticism.' },
  { dayLabel: 'May 7', tapestryCategory: 'Peaceful', mood: 'Quiet', moodTitle: 'Gentle Peace', note: 'Slow Tuesday morning. No alarms, just daylight.' },
  { dayLabel: 'May 8', tapestryCategory: 'Reflective', mood: 'Reflective', moodTitle: 'Reflective Stillness', note: 'Revisited memories from three years ago. Softened by distance.' },
  { dayLabel: 'May 9', tapestryCategory: 'Reflective', mood: 'Fragile', moodTitle: 'Reflective Stillness', note: 'Spent two quiet hours listening to rainfall against the awning.' },
  { dayLabel: 'May 10', tapestryCategory: 'Radiant', mood: 'Grateful', moodTitle: 'Warm Radiance', note: 'Unplanned baking. Cardamom and sourdough aroma filled the rooms.' },
  { dayLabel: 'May 11', tapestryCategory: 'Peaceful', mood: 'Quiet', moodTitle: 'Gentle Peace', note: 'Meditated on letting unanswered questions simply exist.' },
  { dayLabel: 'May 12', tapestryCategory: 'Reflective', mood: 'Reflective', moodTitle: 'Reflective Stillness', note: 'Reading poetry on the balcony as twilight faded.' },
  { dayLabel: 'May 13', tapestryCategory: 'Dusk', mood: 'Heavy', moodTitle: 'Tender Dusk', note: 'A heavy afternoon of overthinking. Embraced a warm bath and unplugged.' },
  { dayLabel: 'May 14', tapestryCategory: 'Peaceful', mood: 'Quiet', moodTitle: 'Gentle Peace', note: 'Tuesday slow pace. Prepared a nourishing broth.' },
  { dayLabel: 'May 15', tapestryCategory: 'Reflective', mood: 'Reflective', moodTitle: 'Reflective Stillness', note: 'Noticed my breathing slowing down spontaneously during work.' },
  { dayLabel: 'May 16', tapestryCategory: 'Reflective', mood: 'Fragile', moodTitle: 'Reflective Stillness', note: 'A long phone call listening to a close friend. Felt grounded.' },
  { dayLabel: 'May 17', tapestryCategory: 'Radiant', mood: 'Grateful', moodTitle: 'Warm Radiance', note: 'Felt deeply appreciated during a small work presentation.' },
  { dayLabel: 'May 18', tapestryCategory: 'Peaceful', mood: 'Quiet', moodTitle: 'Gentle Peace', note: 'Saturday morning silence before the world awakened.' },
  { dayLabel: 'May 19', tapestryCategory: 'Reflective', mood: 'Reflective', moodTitle: 'Reflective Stillness', note: 'Sorting old postcards and pressed wildflowers.' },
  { dayLabel: 'May 20', tapestryCategory: 'Reflective', mood: 'Reflective', moodTitle: 'Reflective Stillness', note: 'Quiet realization: I do not have to fix what is not broken.' },
  { dayLabel: 'May 21', tapestryCategory: 'Peaceful', mood: 'Quiet', moodTitle: 'Gentle Peace', note: 'Tuesday slow morning. Practiced ten mindful breaths before opening email.' },
  { dayLabel: 'May 22', tapestryCategory: 'Dusk', mood: 'Tired', moodTitle: 'Tender Dusk', note: 'Energy drained early. Allowed myself to leave tasks unfinished.' },
  { dayLabel: 'May 23', tapestryCategory: 'Reflective', mood: 'Reflective', moodTitle: 'Reflective Stillness', note: 'Reflecting on boundaries. Said no with genuine kindness.' },
  { dayLabel: 'May 24', tapestryCategory: 'Radiant', mood: 'Grateful', moodTitle: 'Warm Radiance', note: 'Warm sun on my arms at the courtyard. Felt sudden lightness.' },
  { dayLabel: 'May 25', tapestryCategory: 'Peaceful', mood: 'Quiet', moodTitle: 'Gentle Peace', note: 'Deep body relaxation during restorative evening yoga.' },
  { dayLabel: 'May 26', tapestryCategory: 'Reflective', mood: 'Reflective', moodTitle: 'Reflective Stillness', note: "Pondering next month's intentions with no pressure or strict targets." },
  { dayLabel: 'May 27', tapestryCategory: 'Reflective', mood: 'Reflective', moodTitle: 'Reflective Stillness', note: 'Observing cloud patterns shift before sunset. Total quietude.' },
  { dayLabel: 'May 28', tapestryCategory: 'Peaceful', mood: 'Quiet', moodTitle: 'Gentle Peace', note: 'Tuesday slow morning ritual: poured coffee slowly, watched the morning sparrow.' },
  { dayLabel: 'May 29', tapestryCategory: 'Radiant', mood: 'Grateful', moodTitle: 'Warm Radiance', note: 'Received an unexpected note of gratitude. Heart felt warm.' },
  { dayLabel: 'Today', tapestryCategory: 'Reflective', mood: 'Reflective', moodTitle: 'Reflective Stillness', note: 'Arriving here today with gratitude for every quiet breath.' },
];

export async function seedGlobalWhispersIfEmpty() {
  const count = await Whisper.countDocuments();
  if (count > 0) return;

  const now = Date.now();
  await Whisper.insertMany([
    {
      content: 'It is okay that you only survived today.',
      category: 'solace',
      cardTheme: 'lavender',
      iconName: 'water_drop',
      imageUrl: '/images/whisper-twilight.svg',
      createdAt: new Date(now - 1000 * 60 * 15),
    },
    {
      content: 'Bought myself a pastry to celebrate alone. Sweet, and a little bittersweet.',
      category: 'hope',
      cardTheme: 'almond',
      iconName: 'bakery_dining',
      imageUrl: '/images/whisper-pastry.svg',
      createdAt: new Date(now - 1000 * 60 * 60 * 3),
    },
    {
      content: 'Two years without grandmother. Her handwriting still rests between vanilla-stained pages.',
      category: 'grief',
      cardTheme: 'ivory',
      iconName: 'history_edu',
      imageUrl: '',
      createdAt: new Date(now - 1000 * 60 * 60 * 9),
    },
    {
      content: 'I wrote you three apologies in the notes app and deleted them all because silence felt kinder to us both.',
      category: 'letters',
      cardTheme: 'lavender',
      iconName: 'mail',
      imageUrl: '',
      createdAt: new Date(now - 1000 * 60 * 60 * 18),
    },
    {
      content: 'At 2 AM the city hums like a distant ocean, and I finally stop rehearsing tomorrow.',
      category: 'midnight',
      cardTheme: 'ivory',
      iconName: 'nights_stay',
      imageUrl: '',
      createdAt: new Date(now - 1000 * 60 * 60 * 28),
    },
  ]);
}

export async function seedMoodTapestryForUser(userId) {
  const existing = await MoodLog.countDocuments({ userId });
  if (existing > 0) return;

  const today = new Date();
  const docs = STITCH_PEBBLES.map((item, idx) => {
    const daysAgo = 29 - idx;
    const d = new Date(today);
    d.setDate(today.getDate() - daysAgo);
    return {
      userId,
      dateKey: formatDateKey(d),
      dayLabel: daysAgo === 0 ? 'Today' : item.dayLabel,
      mood: item.mood,
      tapestryCategory: item.tapestryCategory,
      moodTitle: item.moodTitle,
      note: item.note,
      shapeIndex: idx,
    };
  });

  await MoodLog.insertMany(docs);
}

export async function seedBlogArticlesIfEmpty() {
  for (const article of BLOG_ARTICLES) {
    await BlogArticle.findOneAndUpdate(
      { slug: article.slug },
      { $setOnInsert: article },
      { upsert: true, new: false }
    );
  }
}

export async function ensureDemoSanctuaryUser() {
  await Promise.all([seedGlobalWhispersIfEmpty(), seedBlogArticlesIfEmpty()]);

  let user = await User.findOne({ email: 'noor@rooh.sanctuary' });
  if (!user) {
    const passwordHash = await bcrypt.hash('rooh-sanctuary-2026', 10);
    const passcodeHash = await bcrypt.hash('2026', 10);
    user = await User.create({
      name: 'Noor',
      email: 'noor@rooh.sanctuary',
      passwordHash,
      avatarStyle: 'realistic',
      locationLabel: 'Kyoto',
      passcodeEnabled: true,
      passcodeHash,
      ambientSound: 'Soft Rain',
      ambientVolume: 45,
      isDemo: true,
    });
  }

  const entryCount = await JournalEntry.countDocuments({ userId: user._id });
  if (entryCount === 0) {
    const now = new Date();
    const todayEntryDate = new Date(now);
    todayEntryDate.setHours(16, 15, 0, 0);

    const yesterdayEntryDate = new Date(now);
    yesterdayEntryDate.setDate(now.getDate() - 1);
    yesterdayEntryDate.setHours(23, 30, 0, 0);

    const lastYearDate = new Date(now);
    lastYearDate.setFullYear(now.getFullYear() - 1);

    await JournalEntry.insertMany([
      {
        userId: user._id,
        title: 'The silence between meetings',
        content:
          'A pigeon settled into the stone archway without any hurry at all. I muted my audio for two minutes and borrowed that composure.',
        mood: 'Quiet',
        tags: ['unspoken', 'stillness'],
        isPrivate: true,
        isBookmarked: false,
        recordedAt: todayEntryDate,
      },
      {
        userId: user._id,
        title: 'Permission to rest',
        content: 'I finally gave myself permission to step back and just rest.',
        mood: 'Reflective',
        tags: ['rest', 'grace'],
        isPrivate: true,
        isBookmarked: true,
        isMemoryHighlight: true,
        memoryDateLabel: 'One year ago today — March 29',
        recordedAt: lastYearDate,
      },
      {
        userId: user._id,
        title: 'Midnight cup of chamomile',
        content:
          "The sound of rain on zinc gutters makes everything forgiving. The tea steam carries the chill away from my fingers after a day spent rushing between words that weren't mine.",
        mood: 'Fragile',
        tags: ['nightnotes', 'solitude'],
        ambience: 'Rainfall ambience',
        isPrivate: true,
        isBookmarked: false,
        recordedAt: yesterdayEntryDate,
      },
    ]);
  }

  await seedMoodTapestryForUser(user._id);

  const comfortCount = await ComfortHeld.countDocuments({ userId: user._id });
  if (comfortCount === 0) {
    await ComfortHeld.insertMany([
      {
        userId: user._id,
        quote: 'Your softness is not a weakness; it is the reason people feel safe near you.',
        sourceLabel: 'Anonymous whisper',
        receivedDateLabel: 'Received April 18',
        gratitudeSent: false,
      },
      {
        userId: user._id,
        quote: 'Even the quietest river carves through stone simply by continuing softly.',
        sourceLabel: 'Anonymous whisper',
        receivedDateLabel: 'Received May 2',
        gratitudeSent: true,
      },
      {
        userId: user._id,
        quote: 'You are allowed to outgrow survival mode and step into gentleness.',
        sourceLabel: 'Anonymous whisper',
        receivedDateLabel: 'Received May 14',
        gratitudeSent: false,
      },
    ]);
  }

  const letterCount = await UnsentLetter.countDocuments({ userId: user._id });
  if (letterCount === 0) {
    await UnsentLetter.insertMany([
      {
        userId: user._id,
        recipientTitle: 'To my younger self',
        body: 'You did not need to carry every room on your shoulders. Thank you for keeping your heart tender even when you felt unseen. We made it to quieter mornings.',
        iconType: 'mail',
        isSealed: true,
      },
      {
        userId: user._id,
        recipientTitle: 'To the friend I lost touch with',
        body: 'Sometimes a song or a rainy afternoon still reminds me of our walk back from the station. I hope the years have been gentle to you, wherever you are.',
        iconType: 'mark_email_read',
        isSealed: true,
      },
      {
        userId: user._id,
        recipientTitle: 'To tomorrow',
        body: 'Please arrive unhurried. Whatever tomorrow brings, I promise to meet it with kindness and honest breath.',
        iconType: 'mail',
        isSealed: true,
      },
    ]);
  }

  return user;
}
