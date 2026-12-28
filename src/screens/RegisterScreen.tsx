import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import FormField from '@/components/FormField';
import { useAuth } from '@/context/AuthContext';
import type { RootStackParamList } from '@/navigation/types';
import { colors } from '@/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;
type Errors = { email?: string; password?: string; confirmPassword?: string };

export default function RegisterScreen({ navigation }: Props) {
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);

  const submit = async () => {
    const next: Errors = {};
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    if (password !== confirmPassword) next.confirmPassword = 'Passwords do not match.';
    setErrors(next);
    setMessage('');
    if (Object.keys(next).length > 0) return;

    setPending(true);
    try {
      const result = await signUp(email.trim(), password);
      if (result.error) {
        setMessage(`Signup failed: ${result.error.message}`);
        console.log('Supabase signup error:', result.error.message);
      } else if (result.needsEmailConfirmation) {
        setMessage('Account created. Check your email for the confirmation link, then log in.');
      } else {
        setMessage('Account created successfully. You can now continue.');
      }
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'Unknown error';
      setMessage(`Unable to connect to the authentication service: ${detail}`);
      console.log('Supabase signup exception:', detail);
    } finally {
      setPending(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>Create your account</Text>
        <Text style={styles.description}>Register to book peer tutoring sessions.</Text>
        <FormField label="Email" value={email} onChangeText={setEmail}
          error={errors.email} keyboardType="email-address" autoCapitalize="none"
          autoComplete="email" placeholder="you@example.com" />
        <FormField label="Password" value={password} onChangeText={setPassword}
          error={errors.password} secureTextEntry autoCapitalize="none" placeholder="At least 6 characters" />
        <FormField label="Confirm password" value={confirmPassword} onChangeText={setConfirmPassword}
          error={errors.confirmPassword} secureTextEntry autoCapitalize="none" placeholder="Re-enter password" />
        {!!message && <Text style={styles.message}>{message}</Text>}
        <Pressable disabled={pending} onPress={submit}
          style={({ pressed }) => [styles.button, (pressed || pending) && styles.disabled]}>
          <Text style={styles.buttonText}>{pending ? 'Creating account...' : 'Register'}</Text>
        </Pressable>
        <View style={styles.footer}>
          <Text style={styles.description}>Already registered?</Text>
          <Text onPress={() => navigation.navigate('Login')} style={styles.link}>Log in</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 16 },
  heading: { fontSize: 26, fontWeight: '700', color: colors.navy },
  description: { color: colors.muted },
  message: { color: colors.error },
  button: { padding: 14, borderRadius: 10, alignItems: 'center', backgroundColor: colors.blue },
  disabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontWeight: '700' },
  footer: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 12 },
  link: { color: colors.blue, fontWeight: '700' },
});
