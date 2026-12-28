import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { colors } from '@/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export default function SessionDetailsScreen({ route, navigation }: Props) {
  const { sessions } = useSessions();
  const session = sessions.find((s) => s.id === route.params.sessionId);
  if (!session) return <Text style={styles.content}>Session not found.</Text>;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>{session.subject}</Text>
      <Text style={styles.line}>Tutor: {session.tutor}</Text>
      <Text style={styles.line}>Category: {session.category}</Text>
      <Text style={styles.line}>Schedule: {session.day} {session.start_time} to {session.end_time}</Text>
      <Text style={styles.line}>Room: {session.room}</Text>
      <Text style={styles.line}>Seats: {session.seats}</Text>
      <Text style={styles.line}>{session.description}</Text>
      <Pressable style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={() => navigation.navigate('BookSession', { sessionId: session.id })}>
        <Text style={styles.buttonText}>Book session</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 10 },
  title: { fontSize: 24, fontWeight: '700', color: colors.navy },
  line: { fontSize: 16, color: colors.text },
  button: { marginTop: 12, padding: 14, borderRadius: 10, alignItems: 'center', backgroundColor: colors.blue },
  pressed: { opacity: 0.7 },
  buttonText: { color: '#fff', fontWeight: '700' },
});
