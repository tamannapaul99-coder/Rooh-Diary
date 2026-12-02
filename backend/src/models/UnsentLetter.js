import mongoose from 'mongoose';

const unsentLetterSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    recipientTitle: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    body: {
      type: String,
      required: true,
      trim: true,
    },
    iconType: {
      type: String,
      enum: ['mail', 'mark_email_read'],
      default: 'mail',
    },
    isSealed: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

unsentLetterSchema.index({ userId: 1, createdAt: -1 });

export const UnsentLetter = mongoose.model('UnsentLetter', unsentLetterSchema);
