import { Text, type ThemedTextProps } from './Themed';
import { typography } from '@/theme';

export function MonoText(props: ThemedTextProps) {
  return <Text {...props} style={[typography.mono, props.style]} />;
}
