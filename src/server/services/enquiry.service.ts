import {
  type CreateCampaignInput,
  type CreateEnquiryInput,
  type CreateUserInput,
  EnquiryRepository,
} from '@/server/repositories/enquiry.repository';
import { logger } from '@/server/utils/logger';
import type { NormalizedEnquirySubmission } from '@/server/validators/enquiry.validator';

export interface SubmitEnquiryResult {
  ignored: boolean;
  userStatus?: 'new' | 'existing';
  enquiryId?: string;
  userId?: string;
}

export class EnquiryService {
  constructor(private readonly repository: EnquiryRepository) {}

  async submitEnquiry(
    data: NormalizedEnquirySubmission,
    clientIp?: string,
    userAgent?: string,
  ): Promise<SubmitEnquiryResult> {
    if (data.honeypotTriggered) {
      logger.info(
        { sourceForm: data.sourceForm ?? 'unknown' },
        'Honeypot triggered; skipping persistence',
      );
      return {
        ignored: true,
      };
    }

    const userData: CreateUserInput = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      countryCode: data.countryCode,
      timezone: data.timezone,
      ...(data.profession !== undefined ? { profession: data.profession } : {}),
      ...(data.city !== undefined ? { city: data.city } : {}),
    };

    const enquiryData: CreateEnquiryInput = {
      interest: data.interest,
      route: data.route,
      submittedName: data.name,
      submittedEmail: data.email,
      submittedPhone: data.phone,
      ...(data.sourceForm !== undefined ? { sourceForm: data.sourceForm } : {}),
    };

    const campaignData: CreateCampaignInput = {
      route: data.route,
      utm_source: data.attribution.utm.utm_source,
      utm_medium: data.attribution.utm.utm_medium,
      utm_campaign: data.attribution.utm.utm_campaign,
      utm_content: data.attribution.utm.utm_content,
      utm_term: data.attribution.utm.utm_term,
      platform: data.attribution.platform,
      gclid: data.attribution.gclid,
      fbclid: data.attribution.fbclid,
      fbp: data.attribution.fbp,
      fbc: data.attribution.fbc,
      matchtype: data.attribution.matchtype,
      network: data.attribution.network,
      device: data.attribution.device,
      keyword: data.attribution.keyword,
      placement: data.attribution.placement,
      campaignid: data.attribution.campaignid,
      adgroupid: data.attribution.adgroupid,
      clientIp,
      userAgent,
    };

    const result = await this.repository.upsertEnquirySubmission(
      userData,
      enquiryData,
      campaignData,
    );

    logger.info(
      {
        userStatus: result.userStatus,
        sourceForm: data.sourceForm ?? 'unknown',
        route: data.route,
      },
      'HEAL 4D enquiry persisted',
    );

    return {
      ignored: false,
      userStatus: result.userStatus,
      enquiryId: String(result.enquiry._id),
      userId: String(result.user._id),
    };
  }
}
