import mongoose, { Schema, type Document, type Model } from 'mongoose';
import {
  DEFAULT_COUNTRY_CODE,
  DEFAULT_TIMEZONE,
  USER_STATUSES,
  type UserStatus,
} from '@/server/config/constants';

export interface IUser extends Document {
  name: string;
  email: string;
  phone: string;
  profession?: string;
  city?: string;
  countryCode: string;
  timezone: string;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: /^[6-9]\d{9}$/,
    },
    profession: {
      type: String,
      required: false,
      trim: true,
      maxlength: 120,
    },
    city: {
      type: String,
      required: false,
      trim: true,
      maxlength: 120,
    },
    countryCode: {
      type: String,
      required: true,
      trim: true,
      default: DEFAULT_COUNTRY_CODE,
    },
    timezone: {
      type: String,
      required: true,
      trim: true,
      default: DEFAULT_TIMEZONE,
    },
    status: {
      type: String,
      enum: USER_STATUSES,
      default: 'ACTIVE',
    },
  },
  {
    timestamps: true,
    autoIndex: process.env.NODE_ENV !== 'production',
  },
);

UserSchema.index({ createdAt: -1 });

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>('User', UserSchema, 'users');

export default User;
