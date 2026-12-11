export const palette = {
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#F7F8FA',
  gray100: '#EEF1F5',
  gray200: '#D8DEE6',
  gray400: '#8B95A5',
  gray600: '#4A5565',
  gray800: '#1F2937',
  gray900: '#111827',
  brand500: '#0A7EA4',
  brand600: '#086687',
  danger500: '#D92D20',
  success500: '#12B76A',
  warning500: '#F79009',
} as const;

export const colors = {
  light: {
    text: palette.gray900,
    textSecondary: palette.gray600,
    background: palette.white,
    backgroundSecondary: palette.gray50,
    border: palette.gray200,
    tint: palette.brand500,
    tintPressed: palette.brand600,
    tabIconDefault: palette.gray400,
    tabIconSelected: palette.brand500,
    danger: palette.danger500,
    success: palette.success500,
    warning: palette.warning500,
  },
  dark: {
    text: palette.white,
    textSecondary: palette.gray200,
    background: palette.black,
    backgroundSecondary: palette.gray900,
    border: palette.gray800,
    tint: palette.brand500,
    tintPressed: palette.brand600,
    tabIconDefault: palette.gray400,
    tabIconSelected: palette.brand500,
    danger: palette.danger500,
    success: palette.success500,
    warning: palette.warning500,
  },
} as const;

export type ColorSchemeName = keyof typeof colors;
export type ThemeColors = (typeof colors)[ColorSchemeName];
