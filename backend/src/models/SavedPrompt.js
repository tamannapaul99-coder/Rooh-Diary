import mongoose from 'mongoose';

const savedPromptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    promptId: {
      type: String,
      required: true,
      trim: true,
    },
    promptText: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

savedPromptSchema.index({ userId: 1, promptId: 1 }, { unique: true });

export const SavedPrompt = mongoose.model('SavedPrompt', savedPromptSchema);
