import type { FontSizeMode } from '../types/domain';

/**
 * 汇丰私行克制极简风格基础 Design Tokens（供小程序端与后台 PC 手机框预览共享）
 */
export const PB_THEME_TOKENS = {
  colors: {
    surfacePrimary: '#FFFFFF',
    surfaceSubtle: '#F7F7F8',
    surfaceCard: '#FFFFFF',
    textPrimary: '#1A1C1E',
    textSecondary: '#5A6069',
    textMuted: '#8C939D',
    borderSubtle: '#E6E8EC',
    brandPrimary: '#8C1D24',
    brandAccent: '#A67C52',
  },
  shareCoverAspectRatio: '5 / 4',
  fontSizeScale: {
    standard: {
      titlePx: 21,
      bodyPx: 15,
      lineHeight: 1.75,
    },
    large: {
      titlePx: 24,
      bodyPx: 18,
      lineHeight: 1.85,
    },
  } satisfies Record<FontSizeMode, { titlePx: number; bodyPx: number; lineHeight: number }>,
} as const;
