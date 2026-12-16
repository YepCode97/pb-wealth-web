/** 平台支持的三语代码（底层预埋繁/简/英三语，一期默认首选简体中文 zh-CN） */
export type LangCode = 'zh-CN' | 'zh-HK' | 'en';

export const DEFAULT_LANG: LangCode = 'zh-CN';

export const SUPPORTED_LANGS: readonly LangCode[] = ['zh-CN', 'zh-HK', 'en'] as const;

export const LANG_LABELS: Record<LangCode, string> = {
  'zh-CN': '简体中文',
  'zh-HK': '繁體中文',
  en: 'English',
};

export const LANG_SHORT_LABELS: Record<LangCode, string> = {
  'zh-CN': '简',
  'zh-HK': '繁',
  en: 'EN',
};

export type I18nText = {
  'zh-CN': string;
  'zh-HK'?: string;
  en?: string;
};

export function normalizeLangCode(raw?: string | null): LangCode {
  if (!raw) return DEFAULT_LANG;
  const normalized = raw.trim().replace('_', '-').toLowerCase();
  if (normalized === 'zh-cn' || normalized === 'zh-hans' || normalized === 'zh') {
    return 'zh-CN';
  }
  if (normalized === 'zh-hk' || normalized === 'zh-tw' || normalized === 'zh-hant') {
    return 'zh-HK';
  }
  if (normalized === 'en' || normalized.startsWith('en-')) {
    return 'en';
  }
  return DEFAULT_LANG;
}

/**
 * 基础配置与站点文案回退解析：缺失目标语种时回退默认语种（zh-CN），再兜底 zh-HK。
 */
export function resolveI18nFallback(text: Partial<I18nText> | null | undefined, lang: LangCode): string {
  if (!text) return '';
  const direct = text[lang]?.trim();
  if (direct) return direct;
  const def = text[DEFAULT_LANG]?.trim();
  if (def) return def;
  return text['zh-HK']?.trim() ?? '';
}

/**
 * 文章与活动严格语种匹配：未配置对应语种时返回 null（前端与接口均不展示）。
 */
export function resolveI18nStrict(text: Partial<I18nText> | null | undefined, lang: LangCode): string | null {
  if (!text) return null;
  const direct = text[lang]?.trim();
  return direct ? direct : null;
}
