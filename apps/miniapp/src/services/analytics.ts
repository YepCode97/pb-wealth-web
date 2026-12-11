import type { LangCode, WeAnalyticsEventName } from '@pb-wealth/shared';

type ReportPayload = Record<string, string | number | boolean>;

declare const wx:
  | {
      reportEvent?: (eventId: string, data: ReportPayload) => void;
    }
  | undefined;

/**
 * 微信 We 分析 15 项自定义事件统一上报入口（自动附带 lang 公共维度）。
 */
export function reportWeEvent(
  eventName: WeAnalyticsEventName,
  lang: LangCode,
  payload: ReportPayload = {},
): void {
  if (typeof wx !== 'undefined' && typeof wx.reportEvent === 'function') {
    wx.reportEvent(eventName, {
      ...payload,
      lang,
    });
  }
}
