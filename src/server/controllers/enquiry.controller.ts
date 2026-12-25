import type { NextRequest } from 'next/server';
import mongoose from 'mongoose';
import { ERROR_CODES, HTTP_STATUS } from '@/server/config/constants';
import connectToDatabase from '@/server/config/db';
import { IdentityConflictError } from '@/server/repositories/enquiry.repository';
import { EnquiryService } from '@/server/services/enquiry.service';
import { logger } from '@/server/utils/logger';
import { sendError, sendSuccess } from '@/server/utils/response';
import { validateEnquirySubmissionPayload } from '@/server/validators/enquiry.validator';

function extractClientIp(req: NextRequest): string | undefined {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const firstHop = forwardedFor.split(',')[0]?.trim();
    if (firstHop) {
      return firstHop.slice(0, 64);
    }
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  return realIp ? realIp.slice(0, 64) : undefined;
}

function isDatabaseConfigurationOrConnectionError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }
  if (error.message.includes('MONGODB_URI')) {
    return true;
  }
  return (
    error.name === 'MongooseServerSelectionError' ||
    error.name === 'MongoNetworkError' ||
    error.name === 'MongoServerSelectionError'
  );
}

export class EnquiryController {
  constructor(private readonly service: EnquiryService) {}

  async submitEnquiry(req: NextRequest) {
    try {
      const body: unknown = await req.json();
      const validation = validateEnquirySubmissionPayload(body);

      if (!validation.success) {
        logger.warn({ errorKeys: Object.keys(validation.errors) }, 'Enquiry validation failed');
        return sendError(
          validation.message,
          ERROR_CODES.VALIDATION_ERROR,
          HTTP_STATUS.BAD_REQUEST,
          validation.errors,
        );
      }

      if (validation.data.honeypotTriggered) {
        return sendSuccess(
          { accepted: true },
          'Thank you. Your enquiry has been received.',
          HTTP_STATUS.OK,
        );
      }

      await connectToDatabase();

      const clientIp = extractClientIp(req);
      const userAgent =
        req.headers.get('user-agent')?.trim().slice(0, 512) || undefined;

      const result = await this.service.submitEnquiry(
        validation.data,
        clientIp,
        userAgent,
      );
      const status =
        result.userStatus === 'new' ? HTTP_STATUS.CREATED : HTTP_STATUS.OK;

      return sendSuccess(
        result,
        'Thank you. Your HEAL 4D enquiry has been saved.',
        status,
      );
    } catch (error: unknown) {
      if (error instanceof SyntaxError) {
        logger.warn('Malformed JSON payload in enquiry submission');
        return sendError(
          'Invalid JSON request payload.',
          ERROR_CODES.VALIDATION_ERROR,
          HTTP_STATUS.BAD_REQUEST,
        );
      }

      if (error instanceof IdentityConflictError) {
        logger.warn('Identity conflict during enquiry submission');
        return sendError(
          error.message,
          ERROR_CODES.IDENTITY_CONFLICT,
          HTTP_STATUS.CONFLICT,
        );
      }

      if (error instanceof mongoose.Error.ValidationError) {
        logger.warn('Mongoose validation error during enquiry submission');
        return sendError(
          'Some submitted fields are invalid.',
          ERROR_CODES.VALIDATION_ERROR,
          HTTP_STATUS.BAD_REQUEST,
        );
      }

      if (isDatabaseConfigurationOrConnectionError(error)) {
        logger.error('Database unavailable during enquiry submission');
        return sendError(
          'Enquiry service is temporarily unavailable. Please try again shortly.',
          ERROR_CODES.SERVICE_UNAVAILABLE,
          HTTP_STATUS.SERVICE_UNAVAILABLE,
        );
      }

      const errorMeta =
        error instanceof Error
          ? { errorName: error.name, code: (error as { code?: unknown }).code }
          : { errorName: 'NonError' };
      logger.error(errorMeta, 'Unexpected error during enquiry submission');
      return sendError(
        'Something went wrong on our end. Please try again later.',
        ERROR_CODES.UNKNOWN_ERROR,
        HTTP_STATUS.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
