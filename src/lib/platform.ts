import { DeviceType, deviceType } from 'expo-device';
import { Platform } from 'react-native';

/** Native mobile OS targets for this app (not web). */
export const isNativeMobileOs = Platform.OS === 'ios' || Platform.OS === 'android';

/**
 * Phone-sized devices only. Tablets are out of scope on both platforms.
 * `deviceType` may be null/unknown in some headless or early-boot contexts;
 * those are treated as allowed so bundling/export can proceed.
 */
export function isSupportedPhoneDevice(): boolean {
  if (!isNativeMobileOs) {
    return false;
  }

  if (deviceType == null || deviceType === DeviceType.UNKNOWN) {
    return true;
  }

  return deviceType === DeviceType.PHONE;
}

export function assertPhoneOnly(): void {
  if (!isNativeMobileOs) {
    throw new Error('Food-Health only supports iOS and Android phone builds.');
  }

  if (deviceType === DeviceType.TABLET) {
    throw new Error('Food-Health is phone-only; tablets are not supported.');
  }
}
