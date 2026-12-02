import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
      default: 'Noor',
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    avatarStyle: {
      type: String,
      enum: ['realistic', 'illustrated'],
      default: 'realistic',
    },
    locationLabel: {
      type: String,
      trim: true,
      default: 'Kyoto',
    },
    passcodeEnabled: {
      type: Boolean,
      default: true,
    },
    passcodeHash: {
      type: String,
      select: false,
      default: null,
    },
    ambientSound: {
      type: String,
      enum: ['Soft Rain', 'Wind Chimes', 'Forest Dusk'],
      default: 'Soft Rain',
    },
    ambientVolume: {
      type: Number,
      min: 0,
      max: 100,
      default: 45,
    },
    isDemo: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
