import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import FormField from '@/components/FormField';
import { useBookSession } from '@/hooks/useBookSession';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { colors } from '@/theme';
import { hasConflict } from '@/utils/hasConflict';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;
type Errors = { studentId?: string; topic?: string };

export default function BookSessionScreen({ route, navigation }: Props) {
  const { sessions } = useSessions();
  const { bookings } = useBookings();
  const session = sessions.find((item) => item.id === route.params.sessionId);
  const booking = useBookSession();
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [allowConflict, setAllowConflict] = useState(false);

  const bookedSessions = bookings
    .map((item) => item.session)
    .filter((item): item is NonNullable<typeof item> => item !== null);
  const conflict = session ? hasConflict(session, bookedSessions) : null;

  const submitBooking = () => {
    if (!session) return;
    booking.mutate(
      { sessionId: session.id, studentId, topic: topic.trim() },
      {
        onSuccess: () => Alert.alert('Booking submitted', 'Your tutoring session has been booked.', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]),
      }
    );
  };

  const submit = () => {
    const next: Errors = {};
    if (!/^\d{10}$/.test(studentId)) next.studentId = 'Enter exactly 10 digits.';
    if (topic.trim().length < 5) next.topic = 'Enter at least 5 characters.';
    setErrors(next);
    if (next.studentId || next.topic || !session) return;

    if (conflict && !allowConflict) {
      Alert.alert(
        'Schedule conflict',
        `This session overlaps with ${conflict.subject} on ${conflict.day}, ${conflict.start_time} to ${conflict.end_time}. You can choose another session or book anyway.`,
        [
          { text: 'Go back', style: 'cancel', onPress: () => navigation.goBack() },
          { text: 'Book anyway', onPress: () => { setAllowConflict(true); submitBooking(); } },
        ]
      );
      return;
    }

    submitBooking();
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{session?.subject ?? 'Session unavailable'}</Text>
        {conflict && (
          <Text style={styles.warning}>
            Schedule conflict: overlaps with {conflict.subject} ({conflict.day}, {conflict.start_time} to {conflict.end_time}).
            You can choose another session or continue anyway.
          </Text>
        )}
        <FormField label="Student ID" value={studentId} onChangeText={setStudentId}
          error={errors.studentId} keyboardType="number-pad" maxLength={10} placeholder="10 digits" />
        <FormField label="Topic or learning objective" value={topic} onChangeText={setTopic}
          error={errors.topic} placeholder="What do you need help with?" />
        {!!booking.error && <Text style={styles.error}>{booking.error.message}</Text>}
        <Pressable disabled={booking.isPending || !session}
          style={({ pressed }) => [styles.button, (pressed || booking.isPending || !session) && styles.disabled]}
          onPress={submit}>
          <Text style={styles.buttonText}>{booking.isPending ? 'Submitting...' : allowConflict ? 'Book anyway' : 'Submit booking'}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 16 },
  title: { fontSize: 20, fontWeight: '700', color: colors.navy },
  warning: { color: '#8A4B08', backgroundColor: '#FDE7C3', padding: 12, borderRadius: 8 },
  error: { color: colors.error },
  button: { padding: 14, borderRadius: 10, alignItems: 'center', backgroundColor: colors.blue },
  disabled: { opacity: 0.6 },
  buttonText: { color: '#fff', fontWeight: '700' },
});
