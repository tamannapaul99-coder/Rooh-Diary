const MOOD_TO_TAPESTRY = {
  Quiet: {
    tapestryCategory: 'Peaceful',
    moodTitle: 'Gentle Peace',
  },
  Hopeful: {
    tapestryCategory: 'Peaceful',
    moodTitle: 'Gentle Peace',
  },
  Peaceful: {
    tapestryCategory: 'Peaceful',
    moodTitle: 'Gentle Peace',
  },
  Fragile: {
    tapestryCategory: 'Reflective',
    moodTitle: 'Reflective Stillness',
  },
  Reflective: {
    tapestryCategory: 'Reflective',
    moodTitle: 'Reflective Stillness',
  },
  Vulnerable: {
    tapestryCategory: 'Reflective',
    moodTitle: 'Reflective Stillness',
  },
  Grateful: {
    tapestryCategory: 'Radiant',
    moodTitle: 'Warm Radiance',
  },
  Radiant: {
    tapestryCategory: 'Radiant',
    moodTitle: 'Warm Radiance',
  },
  Heavy: {
    tapestryCategory: 'Dusk',
    moodTitle: 'Tender Dusk',
  },
  Yearning: {
    tapestryCategory: 'Dusk',
    moodTitle: 'Tender Dusk',
  },
  Tired: {
    tapestryCategory: 'Dusk',
    moodTitle: 'Tender Dusk',
  },
  Dusk: {
    tapestryCategory: 'Dusk',
    moodTitle: 'Tender Dusk',
  },
};

export function mapMoodToTapestry(mood) {
  return (
    MOOD_TO_TAPESTRY[mood] || {
      tapestryCategory: 'Reflective',
      moodTitle: 'Reflective Stillness',
    }
  );
}

export function formatDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
