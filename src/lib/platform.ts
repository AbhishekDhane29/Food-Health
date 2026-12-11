import { Platform } from 'react-native';

/** This app targets iOS and Android phones only. */
export const isNativeMobile = Platform.OS === 'ios' || Platform.OS === 'android';

export function assertNativeMobile(): void {
  if (!isNativeMobile) {
    throw new Error('Food-Health only supports iOS and Android phone builds.');
  }
}
