import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { UnsupportedDevice } from '@/components/UnsupportedDevice';
import { useColorScheme } from '@/components/useColorScheme';
import { getUnsupportedDeviceReason } from '@/lib/platform';
import { getThemeColors } from '@/theme';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  anchor: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const unsupportedReason = getUnsupportedDeviceReason();

  const [loaded, error] = useFonts({
    SpaceMono: require('../../assets/fonts/SpaceMono-Regular.ttf'),
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  // Skip throwing on unsupported devices — that screen does not need custom fonts.
  useEffect(() => {
    if (error && unsupportedReason == null) throw error;
  }, [error, unsupportedReason]);

  useEffect(() => {
    // Always dismiss the splash once fonts settle (or fail), including on
    // unsupported devices, so rejection UI is never covered by a stuck splash.
    if (loaded || error || unsupportedReason != null) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error, unsupportedReason]);

  if (unsupportedReason != null) {
    return <UnsupportedDevice reason={unsupportedReason} />;
  }

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const themeColors = getThemeColors(colorScheme);

  const navigationTheme = colorScheme === 'dark' ? DarkTheme : DefaultTheme;

  return (
    <ThemeProvider
      value={{
        ...navigationTheme,
        colors: {
          ...navigationTheme.colors,
          primary: themeColors.tint,
          background: themeColors.background,
          card: themeColors.background,
          text: themeColors.text,
          border: themeColors.border,
        },
      }}
    >
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
    </ThemeProvider>
  );
}
