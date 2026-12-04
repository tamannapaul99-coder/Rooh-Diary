import mongoose from 'mongoose';

const journalEntrySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      trim: true,
      maxlength: 140,
      default: 'Untitled reflection',
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    mood: {
      type: String,
      enum: [
        'Quiet',
        'Fragile',
        'Grateful',
        'Heavy',
        'Yearning',
        'Tired',
        'Reflective',
        'Hopeful',
        'Vulnerable',
      ],
      default: 'Quiet',
    },
    tags: {
      type: [String],
      default: [],
    },
    ambience: {
      type: String,
      trim: true,
      default: '',
    },
    promptUsed: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      enum: [
        'Daily Reflection',
        'Self-Discovery',
        'Emotional Expression',
        'Gratitude',
        'Personal Growth',
        'Healing & Reflection',
        'Life Experiences',
      ],
      default: 'Daily Reflection',
    },
    isDraft: {
      type: Boolean,
      default: false,
    },
    isPrivate: {
      type: Boolean,
      default: true,
    },
    isBookmarked: {
      type: Boolean,
      default: false,
    },
    isMemoryHighlight: {
      type: Boolean,
      default: false,
    },
    memoryDateLabel: {
      type: String,
      trim: true,
      default: '',
    },
    recordedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

journalEntrySchema.index({ userId: 1, recordedAt: -1 });

export const JournalEntry = mongoose.model('JournalEntry', journalEntrySchema);
