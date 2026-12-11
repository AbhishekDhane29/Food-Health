import { colors, type ColorSchemeName, type ThemeColors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';

export { colors, spacing, typography };
export type { ColorSchemeName, ThemeColors };

export const theme = {
  colors,
  spacing,
  typography,
} as const;

export function getThemeColors(scheme: ColorSchemeName | null | undefined): ThemeColors {
  return colors[scheme === 'dark' ? 'dark' : 'light'];
}
