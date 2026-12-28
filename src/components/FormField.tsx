import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { colors } from '../theme';

type Props = TextInputProps & { label: string; error?: string };

export default function FormField({ label, error, ...inputProps }: Props) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={[styles.input, !!error && styles.invalid]} placeholderTextColor={colors.muted} {...inputProps} />
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 6 },
  label: { fontWeight: '600', color: colors.text },
  input: {
    borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12,
    backgroundColor: colors.card, color: colors.text,
  },
  invalid: { borderColor: colors.error },
  error: { color: colors.error },
});
