import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { type UnsupportedDeviceReason, unsupportedDeviceMessage } from '@/lib/platform';
import { spacing, typography } from '@/theme';

type Props = {
  reason: UnsupportedDeviceReason;
};

export function UnsupportedDevice({ reason }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Unsupported device</Text>
      <Text style={styles.body}>{unsupportedDeviceMessage(reason)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
  },
  title: {
    ...typography.headline,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  body: {
    ...typography.body,
    textAlign: 'center',
  },
});
