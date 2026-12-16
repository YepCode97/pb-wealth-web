/** 内容来源：后台录入图文视频 或 已关联自有公众号原文 */
export type ContentSourceType = 'CMS' | 'MP_ARTICLE';

/** 内容发布生命周期状态 */
export type PublishStatus = 'DRAFT' | 'PUBLISHED' | 'OFFLINE';

/** 活动归组（按香港时间 UTC+8 结束时间自动划分） */
export type ActivityGroup = 'UPCOMING' | 'PAST';

/** 文章详情页阅读字号档位（底层预埋，二期按需开启） */
export type FontSizeMode = 'standard' | 'large';

/** We 分析 17 项自定义事件名（原 15 项 + v4 新增海报保存与扫码进入，所有上报统一附带 lang 维度） */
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
  CONTENT_SHARE: 'content_share',
  POSTER_SAVE_CLICK: 'poster_save_click',
  POSTER_SCAN_ENTER: 'poster_scan_enter',
} as const;

export type WeAnalyticsEventName =
  (typeof WE_ANALYTICS_EVENTS)[keyof typeof WE_ANALYTICS_EVENTS];

export interface ParsedPosterScene {
  targetType: 'ARTICLE' | 'ACTIVITY';
  targetId: string;
  fromPoster: boolean;
}

/**
 * 构建无限制小程序码紧凑 scene（≤32 字符）：a_<id>_p（文章）或 e_<id>_p（活动）。
 */
export function buildPosterScene(targetType: 'ARTICLE' | 'ACTIVITY', targetId: string): string {
  const prefix = targetType === 'ARTICLE' ? 'a' : 'e';
  return `${prefix}_${targetId}_p`;
}

/**
 * 解析小程序 onLoad 传入的 scene 参数，识别海报扫码来源（末尾 _p）。
 */
export function parsePosterScene(rawScene?: string | null): ParsedPosterScene | null {
  if (!rawScene) return null;
  const decoded = decodeURIComponent(rawScene).trim();
  const match = /^(a|e)_([0-9]+)(_p)?$/.exec(decoded);
  if (!match) return null;
  return {
    targetType: match[1] === 'a' ? 'ARTICLE' : 'ACTIVITY',
    targetId: match[2],
    fromPoster: match[3] === '_p',
  };
}
