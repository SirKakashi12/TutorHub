import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import FormField from '@/components/FormField';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { colors } from '@/theme';


type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;
type Errors = { studentId?: string; topic?: string };

export default function BookSessionScreen({ route, navigation }: Props) {
  const { sessions } = useSessions();
  const session = sessions.find((s) => s.id === route.params.sessionId);
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<Errors>({});

  const submit = () => {
    const next: Errors = {};
    if (!/^\d{10}$/.test(studentId)) next.studentId = 'Enter exactly 10 digits.';
    if (topic.trim().length < 5) next.topic = 'Enter at least 5 characters.';
    setErrors(next);
    if (next.studentId || next.topic) return;
    Alert.alert('Booking confirmed', `Your request for ${session?.subject} passed the checks.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior="padding"
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 80}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{session?.subject}</Text>
        <FormField label="Student ID" value={studentId} onChangeText={setStudentId}
          error={errors.studentId} keyboardType="number-pad" maxLength={10} placeholder="10 digits" />
        <FormField label="Topic or learning objective" value={topic} onChangeText={setTopic}
          error={errors.topic} placeholder="What do you need help with?" />
        <Pressable style={({ pressed }) => [styles.button, pressed && styles.pressed]} onPress={submit}>
          <Text style={styles.buttonText}>Submit booking</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 16 },
  title: { fontSize: 20, fontWeight: '700', color: colors.navy },
  button: { padding: 14, borderRadius: 10, alignItems: 'center', backgroundColor: colors.blue },
  pressed: { opacity: 0.7 },
  buttonText: { color: '#fff', fontWeight: '700' },
});
