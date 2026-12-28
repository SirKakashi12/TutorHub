import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import FormField from '@/components/FormField';
import { useAuth } from '@/context/AuthContext';
import type { RootStackParamList } from '@/navigation/types';
import { colors } from '@/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  const submit = async () => {
    setError('');
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }

    setPending(true);
    try {
      const result = await signIn(email.trim(), password);
      if (result.error) setError('Unable to sign in. Check your email and password, then try again.');
    } catch {
      setError('Unable to connect to the authentication service. Check your internet connection.');
    } finally {
      setPending(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>Welcome to TutorHub</Text>
        <Text style={styles.description}>Sign in to manage your tutoring sessions.</Text>
        <FormField label="Email" value={email} onChangeText={setEmail}
          keyboardType="email-address" autoCapitalize="none" autoComplete="email"
          placeholder="you@example.com" />
        <FormField label="Password" value={password} onChangeText={setPassword}
          secureTextEntry autoCapitalize="none" autoComplete="password" placeholder="Your password" />
        {!!error && <Text style={styles.error}>{error}</Text>}
        <Pressable disabled={pending} onPress={submit}
          style={({ pressed }) => [styles.button, (pressed || pending) && styles.disabled]}>
          <Text style={styles.buttonText}>{pending ? 'Signing in...' : 'Login'}</Text>
        </Pressable>
        <View style={styles.footer}>
          <Text style={styles.description}>New to TutorHub?</Text>
          <Text onPress={() => navigation.navigate('Register')} style={styles.link}>Create an account</Text>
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
  error: { color: colors.error },
  button: { padding: 14, borderRadius: 10, alignItems: 'center', backgroundColor: colors.blue },
  disabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontWeight: '700' },
  footer: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 12 },
  link: { color: colors.blue, fontWeight: '700' },
});
