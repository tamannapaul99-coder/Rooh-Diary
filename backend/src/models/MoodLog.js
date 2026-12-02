import mongoose from 'mongoose';

const moodLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    dateKey: {
      type: String,
      required: true,
      trim: true,
    },
    dayLabel: {
      type: String,
      required: true,
      trim: true,
    },
    mood: {
      type: String,
      required: true,
      trim: true,
    },
    tapestryCategory: {
      type: String,
      enum: ['Peaceful', 'Reflective', 'Radiant', 'Dusk'],
      required: true,
    },
    moodTitle: {
      type: String,
      required: true,
      trim: true,
    },
    note: {
      type: String,
      trim: true,
      default: '',
    },
    shapeIndex: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

moodLogSchema.index({ userId: 1, dateKey: 1 }, { unique: true });

export const MoodLog = mongoose.model('MoodLog', moodLogSchema);
