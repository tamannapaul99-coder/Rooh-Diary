import mongoose from 'mongoose';

const whisperSchema = new mongoose.Schema(
  {
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
      select: false,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 600,
    },
    category: {
      type: String,
      enum: ['grief', 'solace', 'letters', 'midnight', 'hope'],
      default: 'solace',
      index: true,
    },
    cardTheme: {
      type: String,
      enum: ['lavender', 'almond', 'ivory'],
      default: 'lavender',
    },
    iconName: {
      type: String,
      default: 'water_drop',
    },
    imageUrl: {
      type: String,
      default: '',
    },
    warmthBy: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'User',
      default: [],
    },
  },
  { timestamps: true }
);

whisperSchema.index({ createdAt: -1 });

export const Whisper = mongoose.model('Whisper', whisperSchema);
