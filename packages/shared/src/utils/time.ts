import type { ActivityGroup } from '../types/domain';

const HK_OFFSET_MS = 8 * 60 * 60 * 1000;

/**
 * 将时间戳或 ISO 字符串按香港时间（UTC+8）格式化为 YYYY-MM-DD HH:mm。
 */
export function formatHkDateTime(input: string | number | Date): string {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return '';
  const hk = new Date(date.getTime() + HK_OFFSET_MS);
  const y = hk.getUTCFullYear();
  const m = String(hk.getUTCMonth() + 1).padStart(2, '0');
  const d = String(hk.getUTCDate()).padStart(2, '0');
  const hh = String(hk.getUTCHours()).padStart(2, '0');
  const mm = String(hk.getUTCMinutes()).padStart(2, '0');
  return `${y}-${m}-${d} ${hh}:${mm}`;
}

/**
 * 活动自动归组判定：当前时间 <= 活动结束时间归为 UPCOMING，否则为 PAST。
 */
export function classifyActivityGroup(
  endTime: string | number | Date,
  now: Date = new Date(),
): ActivityGroup {
  const end = endTime instanceof Date ? endTime : new Date(endTime);
  if (Number.isNaN(end.getTime())) return 'PAST';
  return now.getTime() <= end.getTime() ? 'UPCOMING' : 'PAST';
}
