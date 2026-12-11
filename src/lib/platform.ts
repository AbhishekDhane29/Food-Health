import { DeviceType, deviceType } from 'expo-device';
import { Platform } from 'react-native';

export type UnsupportedDeviceReason = 'web' | 'tablet' | 'other';

/** Native mobile OS targets for this app (not web). */
export const isNativeMobileOs = Platform.OS === 'ios' || Platform.OS === 'android';

/**
 * Phone-sized devices only. Tablets are out of scope on both platforms.
 * `deviceType` may be null/unknown in some headless or early-boot contexts;
 * those are treated as allowed so bundling/export can proceed.
 */
export function isSupportedPhoneDevice(): boolean {
  return getUnsupportedDeviceReason() == null;
}

/** Returns why the current device is unsupported, or null when the app may run. */
export function getUnsupportedDeviceReason(): UnsupportedDeviceReason | null {
  if (!isNativeMobileOs) {
    return Platform.OS === 'web' ? 'web' : 'other';
  }

  if (deviceType === DeviceType.TABLET) {
    return 'tablet';
  }

  return null;
}

export function unsupportedDeviceMessage(reason: UnsupportedDeviceReason): string {
  switch (reason) {
    case 'tablet':
      return 'Food-Health is built for phones only. Tablets are not supported.';
    case 'web':
      return 'Food-Health is a mobile app for iOS and Android phones. Web is not supported.';
    default:
      return 'Food-Health only supports iOS and Android phone builds.';
  }
}
