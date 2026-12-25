import mongoose, { Schema, type Document, type Model } from 'mongoose';
import {
  DEFAULT_ROUTE,
  ENQUIRY_FORM_SOURCES,
  type EnquiryFormSource,
} from '@/server/config/constants';
import {
  ENQUIRY_INTEREST_OPTIONS,
  type EnquiryInterest,
} from '@/types/enquiry';

export interface IEnquiry extends Document {
  userId: mongoose.Types.ObjectId;
  interest: EnquiryInterest;
  route: string;
  sourceForm?: EnquiryFormSource;
  submittedName?: string;
  submittedEmail?: string;
  submittedPhone?: string;
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'User',
      index: true,
    },
    interest: {
      type: String,
      required: true,
      trim: true,
      enum: [...ENQUIRY_INTEREST_OPTIONS],
    },
    route: {
      type: String,
      required: true,
      trim: true,
      default: DEFAULT_ROUTE,
      maxlength: 256,
    },
    sourceForm: {
      type: String,
      required: false,
      enum: ENQUIRY_FORM_SOURCES,
    },
    submittedName: {
      type: String,
      required: false,
      trim: true,
      maxlength: 80,
    },
    submittedEmail: {
      type: String,
      required: false,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    submittedPhone: {
      type: String,
      required: false,
      trim: true,
      maxlength: 16,
    },
  },
  {
    timestamps: true,
    autoIndex: process.env.NODE_ENV !== 'production',
  },
);

EnquirySchema.index({ createdAt: -1 });
EnquirySchema.index({ userId: 1, createdAt: -1 });
EnquirySchema.index({ interest: 1, createdAt: -1 });

const Enquiry: Model<IEnquiry> =
  mongoose.models.Enquiry ||
  mongoose.model<IEnquiry>('Enquiry', EnquirySchema, 'enquiries');

export default Enquiry;
