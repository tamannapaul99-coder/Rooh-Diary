import mongoose from 'mongoose';

const comfortHeldSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    whisperId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Whisper',
      default: null,
    },
    quote: {
      type: String,
      required: true,
      trim: true,
    },
    sourceLabel: {
      type: String,
      default: 'Anonymous whisper',
    },
    receivedDateLabel: {
      type: String,
      default: 'Received recently',
    },
    gratitudeSent: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

comfortHeldSchema.index({ userId: 1, createdAt: -1 });

export const ComfortHeld = mongoose.model('ComfortHeld', comfortHeldSchema);
