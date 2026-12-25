import mongoose, { type ClientSession } from 'mongoose';
import type { EnquiryFormSource } from '@/server/config/constants';
import Enquiry, { type IEnquiry } from '@/server/models/Enquiry';
import User, { type IUser } from '@/server/models/User';
import UtmCampaign, { type IUtmCampaign } from '@/server/models/UtmCampaign';
import { logger } from '@/server/utils/logger';
import type { EnquiryInterest } from '@/types/enquiry';

export class IdentityConflictError extends Error {
  constructor(
    message = 'Email address and mobile number are already associated with different profiles.',
  ) {
    super(message);
    this.name = 'IdentityConflictError';
  }
}

export interface CreateUserInput {
  name: string;
  email: string;
  phone: string;
  profession?: string;
  city?: string;
  countryCode: string;
  timezone: string;
}

export interface CreateEnquiryInput {
  interest: EnquiryInterest;
  route: string;
  sourceForm?: EnquiryFormSource;
  submittedName?: string;
  submittedEmail?: string;
  submittedPhone?: string;
}

export interface CreateCampaignInput {
  route: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  platform?: string;
  gclid?: string;
  fbclid?: string;
  fbp?: string;
  fbc?: string;
  matchtype?: string;
  network?: string;
  device?: string;
  keyword?: string;
  placement?: string;
  campaignid?: string;
  adgroupid?: string;
  clientIp?: string;
  userAgent?: string;
}

const MAX_TRANSACTION_RETRIES = 4;

// In-process single-flight lock per identity key so concurrent requests for the
// same email/phone serialize cleanly instead of creating duplicate User documents.
const identityLocks = new Map<string, Promise<void>>();

// Ensures collections and indexes are initialized once per process before transactions.
let collectionsInitializedPromise: Promise<void> | null = null;

async function ensureCollectionsAndIndexes(): Promise<void> {
  if (!collectionsInitializedPromise) {
    collectionsInitializedPromise = (async () => {
      const models = [
        { name: 'User', model: User },
        { name: 'Enquiry', model: Enquiry },
        { name: 'UtmCampaign', model: UtmCampaign },
      ];

      for (const entry of models) {
        try {
          await entry.model.createCollection();
        } catch (error: unknown) {
          const code = (error as { code?: number })?.code;
          // 48 = NamespaceExists
          if (code !== 48) {
            logger.warn(
              { model: entry.name, code },
              'Collection initialization skipped',
            );
          }
        }
        try {
          await entry.model.createIndexes();
        } catch (error: unknown) {
          const code = (error as { code?: number })?.code;
          logger.warn(
            { model: entry.name, code },
            'Index creation warning (check pre-existing duplicates if code 11000)',
          );
        }
      }
    })();
  }
  await collectionsInitializedPromise;
}

async function withIdentityLock<T>(
  keys: string[],
  work: () => Promise<T>,
): Promise<T> {
  const uniqueKeys = [...new Set(keys)].sort();
  const prevChains = uniqueKeys.map(
    (key) => identityLocks.get(key) ?? Promise.resolve(),
  );

  let release!: () => void;
  const currentGate = new Promise<void>((resolve) => {
    release = resolve;
  });

  const nextChains = uniqueKeys.map((key) => {
    const prev = identityLocks.get(key) ?? Promise.resolve();
    const chained = prev.then(() => currentGate, () => currentGate);
    identityLocks.set(key, chained);
    return { key, chained };
  });

  await Promise.all(prevChains);

  try {
    return await work();
  } finally {
    release();
    for (const { key, chained } of nextChains) {
      if (identityLocks.get(key) === chained) {
        identityLocks.delete(key);
      }
    }
  }
}

function isUnsupportedTransactionError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  const err = error as { code?: number; message?: string };
  return (
    err.code === 20 ||
    err.code === 263 ||
    (typeof err.message === 'string' &&
      (err.message.includes('Transaction numbers are only allowed on a replica set') ||
        err.message.includes('Cannot create namespace')))
  );
}

function isTransientTransactionError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  const err = error as {
    code?: number;
    errorLabels?: string[];
    hasErrorLabel?: (label: string) => boolean;
  };
  if (err.code === 112) {
    return true;
  }
  if (typeof err.hasErrorLabel === 'function') {
    return (
      err.hasErrorLabel('TransientTransactionError') ||
      err.hasErrorLabel('UnknownTransactionCommitResult')
    );
  }
  return Array.isArray(err.errorLabels)
    ? err.errorLabels.includes('TransientTransactionError')
    : false;
}

function isDuplicateKeyError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  return (error as { code?: number }).code === 11000;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runWithOptionalTransaction<T>(
  work: (session?: ClientSession) => Promise<T>,
): Promise<T> {
  for (let attempt = 0; attempt <= MAX_TRANSACTION_RETRIES; attempt++) {
    const session = await mongoose.startSession();
    try {
      session.startTransaction();
      try {
        const result = await work(session);
        await session.commitTransaction();
        return result;
      } catch (error) {
        if (session.inTransaction()) {
          await session.abortTransaction();
        }
        if (isUnsupportedTransactionError(error)) {
          return work(undefined);
        }
        if (
          isTransientTransactionError(error) &&
          attempt < MAX_TRANSACTION_RETRIES
        ) {
          await sleep(15 * (attempt + 1));
          continue;
        }
        throw error;
      }
    } finally {
      await session.endSession();
    }
  }

  return work(undefined);
}

/**
 * Conservative update: only fills missing/blank fields on an existing User
 * so unauthenticated submissions cannot overwrite already-populated identity data.
 */
function buildMissingUserFieldsUpdate(
  existing: IUser,
  userData: CreateUserInput,
): Record<string, unknown> {
  const updateSet: Record<string, unknown> = {};

  if (!existing.name?.trim() && userData.name) {
    updateSet.name = userData.name;
  }
  if (userData.profession !== undefined && !existing.profession?.trim()) {
    updateSet.profession = userData.profession;
  }
  if (userData.city !== undefined && !existing.city?.trim()) {
    updateSet.city = userData.city;
  }
  if (!existing.countryCode?.trim() && userData.countryCode) {
    updateSet.countryCode = userData.countryCode;
  }
  if (!existing.timezone?.trim() && userData.timezone) {
    updateSet.timezone = userData.timezone;
  }

  return updateSet;
}

function hasDistinctIdentityConflict(
  matches: IUser[],
  email: string,
  phone: string,
): boolean {
  if (matches.length <= 1) {
    return false;
  }
  const distinctEmails = new Set(matches.map((m) => m.email));
  const distinctPhones = new Set(matches.map((m) => m.phone));
  return (
    distinctEmails.size > 1 ||
    distinctPhones.size > 1 ||
    (matches[0].email !== email && matches[0].phone !== phone)
  );
}

export class EnquiryRepository {
  async findUsersByEmailOrPhone(
    email: string,
    phone: string,
    session?: ClientSession,
  ): Promise<IUser[]> {
    const query = User.find({ $or: [{ email }, { phone }] }).sort({ createdAt: 1 });
    if (session) {
      query.session(session);
    }
    return query.exec();
  }

  private async insertEnquiryAndCampaign(
    userId: mongoose.Types.ObjectId,
    enquiryData: CreateEnquiryInput,
    campaignData: CreateCampaignInput,
    session?: ClientSession,
  ): Promise<{ enquiry: IEnquiry; campaign: IUtmCampaign }> {
    const sessionOpts = session ? { session } : {};
    const [enquiry] = await Enquiry.create(
      [{ ...enquiryData, userId }],
      sessionOpts,
    );

    try {
      const [campaign] = await UtmCampaign.create(
        [{ ...campaignData, userId }],
        sessionOpts,
      );

      return { enquiry, campaign };
    } catch (error) {
      if (!session) {
        await Enquiry.deleteOne({ _id: enquiry._id }).catch(() => undefined);
      }
      throw error;
    }
  }

  private async appendSubmissionToExistingUser(
    existing: IUser,
    userData: CreateUserInput,
    enquiryData: CreateEnquiryInput,
    campaignData: CreateCampaignInput,
    session?: ClientSession,
  ): Promise<{
    user: IUser;
    enquiry: IEnquiry;
    campaign: IUtmCampaign;
    userStatus: 'existing';
  }> {
    const sessionOpts = session ? { session } : {};
    const missingFields = buildMissingUserFieldsUpdate(existing, userData);
    const updatedUser =
      Object.keys(missingFields).length > 0
        ? await User.findByIdAndUpdate(
            existing._id,
            { $set: missingFields },
            { returnDocument: 'after', ...sessionOpts },
          )
        : existing;

    const resolvedUser = updatedUser ?? existing;
    const { enquiry, campaign } = await this.insertEnquiryAndCampaign(
      resolvedUser._id as mongoose.Types.ObjectId,
      enquiryData,
      campaignData,
      session,
    );

    return {
      user: resolvedUser,
      enquiry,
      campaign,
      userStatus: 'existing',
    };
  }

  async upsertEnquirySubmission(
    userData: CreateUserInput,
    enquiryData: CreateEnquiryInput,
    campaignData: CreateCampaignInput,
  ): Promise<{
    user: IUser;
    enquiry: IEnquiry;
    campaign: IUtmCampaign;
    userStatus: 'new' | 'existing';
  }> {
    await ensureCollectionsAndIndexes();

    return withIdentityLock(
      [`email:${userData.email}`, `phone:${userData.phone}`],
      async () => {
        try {
          return await runWithOptionalTransaction(async (session) => {
            const matches = await this.findUsersByEmailOrPhone(
              userData.email,
              userData.phone,
              session,
            );

            if (hasDistinctIdentityConflict(matches, userData.email, userData.phone)) {
              throw new IdentityConflictError();
            }

            if (matches.length >= 1) {
              return this.appendSubmissionToExistingUser(
                matches[0],
                userData,
                enquiryData,
                campaignData,
                session,
              );
            }

            const sessionOpts = session ? { session } : {};
            const [createdUser] = await User.create([{ ...userData }], sessionOpts);

            try {
              const { enquiry, campaign } = await this.insertEnquiryAndCampaign(
                createdUser._id as mongoose.Types.ObjectId,
                enquiryData,
                campaignData,
                session,
              );

              return {
                user: createdUser,
                enquiry,
                campaign,
                userStatus: 'new' as const,
              };
            } catch (error) {
              if (!session) {
                await User.deleteOne({ _id: createdUser._id }).catch(() => undefined);
              }
              throw error;
            }
          });
        } catch (error) {
          if (isDuplicateKeyError(error)) {
            const matches = await this.findUsersByEmailOrPhone(
              userData.email,
              userData.phone,
            );
            if (hasDistinctIdentityConflict(matches, userData.email, userData.phone)) {
              throw new IdentityConflictError();
            }
            if (matches.length >= 1) {
              return this.appendSubmissionToExistingUser(
                matches[0],
                userData,
                enquiryData,
                campaignData,
              );
            }
          }
          throw error;
        }
      },
    );
  }
}
