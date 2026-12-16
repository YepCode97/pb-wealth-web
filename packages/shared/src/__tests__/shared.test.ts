import { describe, expect, it } from 'vitest';
import {
  buildPosterScene,
  classifyActivityGroup,
  DEFAULT_LANG,
  formatHkDateTime,
  normalizeLangCode,
  parsePosterScene,
  resolveI18nFallback,
  resolveI18nStrict,
  WE_ANALYTICS_EVENTS,
} from '../index';

describe('@pb-wealth/shared i18n helpers', () => {
  it('defaults to zh-CN in phase one and normalizes variants', () => {
    expect(DEFAULT_LANG).toBe('zh-CN');
    expect(normalizeLangCode(undefined)).toBe('zh-CN');
    expect(normalizeLangCode('zh_CN')).toBe('zh-CN');
    expect(normalizeLangCode('zh_TW')).toBe('zh-HK');
    expect(normalizeLangCode('en-HK')).toBe('en');
  });

  it('falls back to zh-CN for base config and filters strictly for content', () => {
    const sample = { 'zh-CN': '环球投资洞察', 'zh-HK': '環球投資洞察' };
    expect(resolveI18nFallback(sample, 'en')).toBe('环球投资洞察');
    expect(resolveI18nFallback(sample, 'zh-HK')).toBe('環球投資洞察');
    expect(resolveI18nStrict(sample, 'en')).toBeNull();
    expect(resolveI18nStrict(sample, 'zh-CN')).toBe('环球投资洞察');
  });
});

describe('@pb-wealth/shared HK UTC+8 time & poster scene helpers', () => {
  it('formats UTC timestamp into UTC+8', () => {
    expect(formatHkDateTime('2026-12-11T08:30:00.000Z')).toBe('2026-12-11 16:30');
  });

  it('classifies upcoming vs past activity by endTime', () => {
    const now = new Date('2026-12-11T16:00:00+08:00');
    expect(classifyActivityGroup('2026-12-11T18:00:00+08:00', now)).toBe('UPCOMING');
    expect(classifyActivityGroup('2026-12-11T15:59:59+08:00', now)).toBe('PAST');
  });

  it('encodes and decodes compact poster scene within 32 chars', () => {
    const scene = buildPosterScene('ARTICLE', '1890123456789012345');
    expect(scene).toBe('a_1890123456789012345_p');
    expect(scene.length).toBeLessThanOrEqual(32);
    expect(parsePosterScene(scene)).toEqual({
      targetType: 'ARTICLE',
      targetId: '1890123456789012345',
      fromPoster: true,
    });
    expect(parsePosterScene('e_88_p')).toEqual({
      targetType: 'ACTIVITY',
      targetId: '88',
      fromPoster: true,
    });
    expect(parsePosterScene('invalid')).toBeNull();
  });

  it('declares all 17 We Analytics custom events', () => {
    expect(Object.keys(WE_ANALYTICS_EVENTS)).toHaveLength(17);
    expect(WE_ANALYTICS_EVENTS.POSTER_SAVE_CLICK).toBe('poster_save_click');
    expect(WE_ANALYTICS_EVENTS.POSTER_SCAN_ENTER).toBe('poster_scan_enter');
  });
});
