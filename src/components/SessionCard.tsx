import { memo } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';
import type { TutorSession } from '@/types/tutoring';

type Props = {
  session: TutorSession;
  booked: boolean;
  conflict?: boolean;
  onPress: () => void;
};

function SessionCard({ session, booked, conflict = false, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={[styles.circle, { backgroundColor: session.color }]}>
        <Text style={styles.initial}>{session.subject.charAt(0)}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.subject}>{session.subject}</Text>
        <Text style={styles.meta}>{session.category}, {session.tutor}</Text>
        <Text style={styles.schedule}>{session.day} {session.start_time} to {session.end_time}</Text>
        <Text style={styles.description} numberOfLines={2}>{session.description}</Text>
        {booked && <Text style={styles.badge}>Booked</Text>}
        {conflict && <Text style={styles.conflictBadge}>Conflict</Text>}
      </View>
    </Pressable>
  );
}

export default memo(SessionCard);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', gap: 12, padding: 14, marginHorizontal: 16, marginBottom: 12,
    backgroundColor: colors.card, borderRadius: 14,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
      android: { elevation: 2 },
    }),
  },
  pressed: { opacity: 0.7 },
  circle: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  initial: { color: '#fff', fontSize: 20, fontWeight: '700' },
  body: { flex: 1, gap: 3 },
  subject: { fontSize: 17, fontWeight: '700', color: colors.text },
  meta: { color: colors.muted },
  schedule: { color: colors.blue, fontWeight: '600' },
  description: { color: colors.text },
  badge: {
    alignSelf: 'flex-start', marginTop: 4, paddingHorizontal: 10, paddingVertical: 3,
    borderRadius: 10, overflow: 'hidden', backgroundColor: colors.navy, color: '#fff', fontSize: 12,
  },
  conflictBadge: {
    alignSelf: 'flex-start', marginTop: 4, paddingHorizontal: 10, paddingVertical: 3,
    borderRadius: 10, overflow: 'hidden', backgroundColor: '#FDE7C3', color: '#8A4B08', fontSize: 12, fontWeight: '700',
  },
});
