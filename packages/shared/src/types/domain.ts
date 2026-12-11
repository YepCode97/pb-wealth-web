/** 内容来源：后台录入图文视频 或 已关联自有公众号原文 */
export type ContentSourceType = 'CMS' | 'MP_ARTICLE';

/** 内容发布生命周期状态 */
export type PublishStatus = 'DRAFT' | 'PUBLISHED' | 'OFFLINE';

/** 活动归组（按香港时间 UTC+8 结束时间自动划分） */
export type ActivityGroup = 'UPCOMING' | 'PAST';

/** 文章详情页阅读字号档位（兼顾高净值客群适老化阅读体验） */
export type FontSizeMode = 'standard' | 'large';

/** We 分析 15 项自定义事件名（所有上报统一附带 lang 公共维度） */
export const WE_ANALYTICS_EVENTS = {
  BANNER_CLICK: 'pb_banner_click',
  HOME_ENTRY_CLICK: 'pb_home_entry_click',
  BRAND_VIDEO_PLAY: 'pb_brand_video_play',
  BRAND_CONTENT_CLICK: 'pb_brand_content_click',
  ARTICLE_FILTER: 'pb_article_filter',
  ARTICLE_VIEW: 'pb_article_view',
  ACTIVITY_TAB_SWITCH: 'pb_activity_tab_switch',
  ACTIVITY_VIEW: 'pb_activity_view',
  SUBSCRIBE_CLICK: 'pb_subscribe_click',
  SUBSCRIBE_SUCCESS: 'pb_subscribe_success',
  FOLLOW_QR_EXPOSURE: 'pb_follow_qr_exposure',
  UNSUBSCRIBE_CLICK: 'pb_unsubscribe_click',
  MP_QR_LONG_PRESS: 'pb_mp_qr_long_press',
  WEBSITE_QR_ACTION: 'pb_website_qr_action',
  CONTENT_SHARE: 'pb_content_share',
} as const;

export type WeAnalyticsEventName =
  (typeof WE_ANALYTICS_EVENTS)[keyof typeof WE_ANALYTICS_EVENTS];
