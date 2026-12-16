import type { I18nText, LangCode } from '../i18n/lang';
import type { ActivityGroup, ContentSourceType, PublishStatus } from './domain';

/**
 * 与后端 pb-wealth-server/docs/api/openapi.yaml 1:1 对齐的前后端接口契约 DTO。
 * 所有 BIGINT 主键统一以 string 传输，防止 JavaScript Number 精度丢失。
 */

export type LegalDocType = 'IMPORTANT_NOTICE' | 'DISCLAIMER' | 'PRIVACY_POLICY';
export type BannerTargetType = 'ARTICLE' | 'ACTIVITY';
export type PushType = 'FULL' | 'TEST';
export type PushBatchStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'PARTIAL_FAILED' | 'FAILED';
export type PushDetailStatus = 'PENDING' | 'SUCCESS' | 'FAILED';
export type FansSyncStatus = 'IDLE' | 'RUNNING';

/* ============================= 小程序 C 端 DTO ============================= */

export interface MpSilentLoginVO {
  token: string;
  subscribed: boolean;
  mpFollowed: boolean;
  preferredLang: LangCode;
  noticeVersion: number;
}

export interface DictOptionVO {
  code: string;
  label: string;
}

export interface MediaVideoVO {
  videoUrl?: string;
  posterUrl?: string;
}

export interface MpLegalDocVO {
  docType: LegalDocType;
  version: number;
  title: string;
  content: string;
}

export interface MpFeatureFlagsVO {
  articleRelatedEnabled: boolean;
  noticeGateEnabled: boolean;
  i18nSwitcherEnabled: boolean;
}

export interface MpPosterQrCodeVO {
  targetType: BannerTargetType;
  targetId: string;
  scene: string;
  qrCodeUrl: string;
  cached: boolean;
}

export interface MpBootstrapVO {
  lang: LangCode;
  importantNotice: MpLegalDocVO;
  columns: DictOptionVO[];
  tags: DictOptionVO[];
  brandVideo: MediaVideoVO;
  featureFlags: MpFeatureFlagsVO;
}

export interface MpBannerVO {
  id: string;
  title: string;
  imageUrl: string;
  targetType: BannerTargetType;
  targetId: string;
}

export interface MpArticleSummaryVO {
  id: string;
  sourceType: ContentSourceType;
  columnCode: string;
  tagCode: string;
  title: string;
  coverUrl: string;
  publishDate: string;
  viewCount: number;
}

export interface MpArticleDetailVO extends MpArticleSummaryVO {
  summary?: string;
  contentHtml?: string;
  disclaimerHtml?: string;
  mpArticleUrl?: string;
  relatedArticles: MpArticleSummaryVO[];
}

export interface MpArticleReadResultVO {
  articleId: string;
  title?: string;
  coverUrl?: string;
  mpArticleUrl: string;
  viewCount: number;
}

export interface ActivityGuestVO {
  avatarUrl?: string;
  name: string;
  title?: string;
  bio?: string;
}

export interface MpActivitySummaryVO {
  id: string;
  sourceType: ContentSourceType;
  title: string;
  coverUrl: string;
  startTime: string;
  endTime: string;
  location: string;
  group: ActivityGroup;
}

export interface MpActivityDetailVO extends MpActivitySummaryVO {
  guests: ActivityGuestVO[];
  contentHtml?: string;
  mpArticleUrl?: string;
}

export interface MpBrandEntryVO {
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface MpHomeVO {
  banners: MpBannerVO[];
  latestArticles: MpArticleSummaryVO[];
  upcomingActivities: MpActivitySummaryVO[];
  brandEntry: MpBrandEntryVO;
}

export interface MpSubscriptionStatusVO {
  subscribed: boolean;
  mpFollowed: boolean;
  effective: boolean;
  preferredLang: LangCode;
}

export interface MpSubscribeActionVO {
  subscribed: boolean;
  mpFollowed: boolean;
  needFollow: boolean;
  followQrCodeUrl?: string;
  qrExpireAt?: string;
}

export interface MpFaqVO {
  id: string;
  question: string;
  answer: string;
}

export interface MpContactVO {
  email: string;
  mpQrCodeUrl: string;
  websiteQrCodeUrl: string;
  faqs: MpFaqVO[];
}

/* ============================= 管理后台 B 端 DTO ============================= */

export interface AdminUserVO {
  id: string;
  username: string;
  displayName: string;
  status: 0 | 1;
  lastLoginAt?: string;
  lastLoginIp?: string;
  createTime?: string;
}

export interface AdminLoginVO {
  token: string;
  user: AdminUserVO;
}

export interface OperationLogVO {
  id: string;
  operatorId?: string;
  operatorName?: string;
  module: string;
  action: string;
  requestUri: string;
  httpMethod: string;
  clientIp?: string;
  success: boolean;
  errorMessage?: string;
  costMs: number;
  operateTime: string;
}

export interface UploadedFileVO {
  objectKey: string;
  publicUrl: string;
  contentType: string;
  size: number;
}

export interface AdminBannerSaveDTO {
  titleI18n: I18nText;
  imageUrlI18n: I18nText;
  targetType: BannerTargetType;
  targetId: string;
  sortOrder?: number;
  enabled: boolean;
}

export interface AdminBannerVO extends AdminBannerSaveDTO {
  id: string;
  sortOrder: number;
}

export interface ArticleI18nInput {
  lang: LangCode;
  title: string;
  coverUrl: string;
  summary?: string;
  contentHtml?: string;
  disclaimerHtml?: string;
  mpArticleUrl?: string;
}

export interface AdminArticleSaveDTO {
  sourceType: ContentSourceType;
  columnCode: string;
  tagCode: string;
  publishDate: string;
  status?: PublishStatus;
  translations: ArticleI18nInput[];
}

export interface AdminArticleRowVO {
  id: string;
  sourceType: ContentSourceType;
  columnCode: string;
  tagCode: string;
  titleZhHk: string;
  publishDate: string;
  status: PublishStatus;
  homePinned: boolean;
  homePinSort?: number;
  viewCount: number;
  fullPushed: boolean;
  availableLangs: LangCode[];
  updateTime?: string;
}

export interface AdminArticleDetailVO {
  id: string;
  sourceType: ContentSourceType;
  columnCode: string;
  tagCode: string;
  publishDate: string;
  status: PublishStatus;
  homePinned: boolean;
  homePinSort?: number;
  viewCount: number;
  fullPushed: boolean;
  posterQrUrl?: string;
  translations: ArticleI18nInput[];
}

export interface ActivityI18nInput {
  lang: LangCode;
  title: string;
  coverUrl: string;
  location: string;
  guests?: ActivityGuestVO[];
  contentHtml?: string;
  mpArticleUrl?: string;
}

export interface AdminActivitySaveDTO {
  sourceType: ContentSourceType;
  startTime: string;
  endTime: string;
  status?: PublishStatus;
  translations: ActivityI18nInput[];
}

export interface AdminActivityRowVO {
  id: string;
  sourceType: ContentSourceType;
  titleZhHk: string;
  startTime: string;
  endTime: string;
  group: ActivityGroup;
  status: PublishStatus;
  homePinned: boolean;
  homePinSort?: number;
  availableLangs: LangCode[];
}

export interface AdminActivityDetailVO {
  id: string;
  sourceType: ContentSourceType;
  startTime: string;
  endTime: string;
  group: ActivityGroup;
  status: PublishStatus;
  homePinned: boolean;
  homePinSort?: number;
  posterQrUrl?: string;
  translations: ActivityI18nInput[];
}

export interface ContentReferenceVO {
  referencedByBanner: boolean;
  bannerIds?: string[];
  homePinned: boolean;
}

export interface HomePinDTO {
  pinned: boolean;
  pinSort?: number;
}

export interface AdminPushOverviewVO {
  subscribedCount: number;
  mpFollowedCount: number;
  reachableCount: number;
  lastFansSyncTime?: string | null;
  lastFansSyncedCount?: number;
  fansSyncStatus: FansSyncStatus;
}

export interface PushBatchVO {
  id: string;
  articleId: string;
  articleTitleZhHk: string;
  pushType: PushType;
  testLang?: LangCode;
  targetCount: number;
  successCount: number;
  failCount: number;
  status: PushBatchStatus;
  operatorName: string;
  startedAt?: string;
  finishedAt?: string;
  createTime: string;
}

export interface PushDetailVO {
  id: string;
  batchId: string;
  mpOpenIdMasked: string;
  langUsed: LangCode;
  titleSnapshot: string;
  status: PushDetailStatus;
  retryCount: number;
  errorCode?: string;
  errorMsg?: string;
  sentAt?: string;
}

export interface AdminSiteConfigVO {
  homeBrandEntry: {
    title: I18nText;
    subtitle: I18nText;
    imageUrl: I18nText;
  };
  contactInfo: {
    email: string;
    mpQrCodeUrl: string;
    websiteQrCodeUrl: string;
  };
  brandVideo: {
    'zh-CN': MediaVideoVO;
    'zh-HK'?: MediaVideoVO;
    en?: MediaVideoVO;
  };
  articleDefaultDisclaimer: I18nText;
}

export interface AdminFaqSaveDTO {
  questionI18n: I18nText;
  answerI18n: I18nText;
  sortOrder?: number;
  enabled: boolean;
}

export interface AdminFaqVO extends AdminFaqSaveDTO {
  id: string;
  sortOrder: number;
}

export interface AdminLegalDocVO {
  docType: LegalDocType;
  version: number;
  titleI18n: I18nText;
  contentI18n: I18nText;
  updateTime?: string;
}

export interface AdminLegalDocUpdateDTO {
  titleI18n: I18nText;
  contentI18n: I18nText;
  bumpVersion?: boolean;
}
