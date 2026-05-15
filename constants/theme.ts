export const NEON_COLORS = {
  primary: '#00D4FF',
  primaryDark: '#0099CC',
  secondary: '#00FFD1',
  secondaryDark: '#00CC99',
  accent: '#FF6B35',
  accentDark: '#CC5429',
  error: '#FF1744',
  warning: '#FF9800',
  success: '#4CAF50',
  info: '#2196F3',
  darkBg: '#0A0A0F',
  surface: '#1A1A2E',
  surfaceLight: '#16213E',
  white: '#FFFFFF',
  gray: '#999999',
  glowBlue: 'rgba(0, 212, 255, 0.3)',
  glowCyan: 'rgba(0, 255, 209, 0.3)',
  glowGreen: 'rgba(57, 255, 20, 0.3)',
  glowOrange: 'rgba(255, 107, 53, 0.3)',
};

export const SPACING = {
  xs: 2,
  sm: 4,
  md: 8,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
};

export const FONT_WEIGHTS = {
  light: '300' as const,
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
  },
};

export const KEYBOARD_THEMES = {
  neon_blue: {
    primary: NEON_COLORS.primary,
    secondary: NEON_COLORS.secondary,
    accent: NEON_COLORS.primary,
    glow: NEON_COLORS.glowBlue,
  },
  cyber_green: {
    primary: NEON_COLORS.success,
    secondary: '#39FF14',
    accent: NEON_COLORS.success,
    glow: NEON_COLORS.glowGreen,
  },
  plasma_orange: {
    primary: NEON_COLORS.accent,
    secondary: '#FF6B35',
    accent: NEON_COLORS.accent,
    glow: NEON_COLORS.glowOrange,
  },
  ghost_white: {
    primary: NEON_COLORS.white,
    secondary: NEON_COLORS.gray,
    accent: NEON_COLORS.gray,
    glow: 'rgba(255, 255, 255, 0.2)',
  },
};
