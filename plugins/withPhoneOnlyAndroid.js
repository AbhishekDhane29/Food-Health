const { withAndroidManifest } = require('@expo/config-plugins');

/**
 * Declares phone-sized screens only in AndroidManifest so Play Store
 * distribution can exclude large/xlarge (tablet) form factors.
 */
function withPhoneOnlyAndroid(config) {
  return withAndroidManifest(config, (config) => {
    const manifest = config.modResults.manifest;

    if (!manifest) {
      throw new Error('AndroidManifest.xml is malformed; cannot set supports-screens.');
    }

    manifest['supports-screens'] = [
      {
        $: {
          'android:smallScreens': 'true',
          'android:normalScreens': 'true',
          'android:largeScreens': 'false',
          'android:xlargeScreens': 'false',
          // Handset-oriented width ceiling (dp); tablets typically exceed this.
          'android:largestWidthLimitDp': '600',
        },
      },
    ];

    return config;
  });
}

module.exports = withPhoneOnlyAndroid;
