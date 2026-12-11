import { describe, expect, it } from 'vitest';
import {
  classifyActivityGroup,
  DEFAULT_LANG,
  formatHkDateTime,
  normalizeLangCode,
  resolveI18nFallback,
  resolveI18nStrict,
} from '../index';

describe('@pb-wealth/shared i18n helpers', () => {
  it('defaults to zh-HK and normalizes variants', () => {
    expect(DEFAULT_LANG).toBe('zh-HK');
    expect(normalizeLangCode(undefined)).toBe('zh-HK');
    expect(normalizeLangCode('zh_TW')).toBe('zh-HK');
    expect(normalizeLangCode('zh-CN')).toBe('zh-CN');
    expect(normalizeLangCode('en-HK')).toBe('en');
  });

  it('falls back to zh-HK for base config and filters strictly for content', () => {
    const sample = { 'zh-HK': '環球投資洞察', 'zh-CN': '环球投资洞察' };
    expect(resolveI18nFallback(sample, 'en')).toBe('環球投資洞察');
    expect(resolveI18nFallback(sample, 'zh-CN')).toBe('环球投资洞察');
    expect(resolveI18nStrict(sample, 'en')).toBeNull();
    expect(resolveI18nStrict(sample, 'zh-CN')).toBe('环球投资洞察');
  });
});

describe('@pb-wealth/shared HK UTC+8 time helpers', () => {
  it('formats UTC timestamp into UTC+8', () => {
    expect(formatHkDateTime('2026-12-11T08:30:00.000Z')).toBe('2026-12-11 16:30');
  });

  it('classifies upcoming vs past activity by endTime', () => {
    const now = new Date('2026-12-11T16:00:00+08:00');
    expect(classifyActivityGroup('2026-12-11T18:00:00+08:00', now)).toBe('UPCOMING');
    expect(classifyActivityGroup('2026-12-11T15:59:59+08:00', now)).toBe('PAST');
  });
});
