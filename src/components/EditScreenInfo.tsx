import { StyleSheet } from 'react-native';

import { ExternalLink } from './ExternalLink';
import { MonoText } from './StyledText';
import { Text, View } from './Themed';
import { spacing, typography } from '@/theme';

export default function EditScreenInfo({ path }: { path: string }) {
  return (
    <View>
      <View style={styles.getStartedContainer}>
        <Text
          style={styles.getStartedText}
          lightColor="rgba(0,0,0,0.8)"
          darkColor="rgba(255,255,255,0.8)"
        >
          Open this screen in your editor to get started:
        </Text>

        <View
          style={[styles.codeHighlightContainer, styles.homeScreenFilename]}
          darkColor="rgba(255,255,255,0.05)"
          lightColor="rgba(0,0,0,0.05)"
        >
          <MonoText>{path}</MonoText>
        </View>

        <Text
          style={styles.getStartedText}
          lightColor="rgba(0,0,0,0.8)"
          darkColor="rgba(255,255,255,0.8)"
        >
          Change any of the text, save the file, and your app will automatically update.
        </Text>
      </View>

      <View style={styles.helpContainer}>
        <ExternalLink
          style={styles.helpLink}
          href="https://docs.expo.dev/get-started/create-a-new-app/#opening-the-app-on-your-phonetablet"
        >
          <Text style={styles.helpLinkText} lightColor="#2e78b7">
            Tap here if your app does not automatically update after making changes
          </Text>
        </ExternalLink>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  getStartedContainer: {
    alignItems: 'center',
    marginHorizontal: spacing.xxl,
  },
  homeScreenFilename: {
    marginVertical: spacing.lg,
  },
  codeHighlightContainer: {
    borderRadius: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  getStartedText: {
    ...typography.body,
    textAlign: 'center',
  },
  helpContainer: {
    marginTop: spacing.xl,
    marginHorizontal: spacing.xxl,
    alignItems: 'center',
  },
  helpLink: {
    paddingVertical: spacing.xl,
  },
  helpLinkText: {
    textAlign: 'center',
  },
});
