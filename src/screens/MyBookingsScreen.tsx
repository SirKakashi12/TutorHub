import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import StatusView from '@/components/StatusView';
import { useBookings } from '@/hooks/useBookings';
import { useCancelBooking } from '@/hooks/useCancelBooking';
import { useCheckIn } from '@/hooks/useCheckIn';
import { useReminder } from '@/hooks/useReminder';
import { colors } from '@/theme';

export default function MyBookingsScreen() {
  const { bookings, isLoading, isError, refetch, isRefetching } = useBookings();
  const cancel = useCancelBooking();
  const checkIn = useCheckIn();
  const reminder = useReminder();

  const confirmCancel = (bookingId: number) => {
    Alert.alert('Cancel booking?', 'This will remove your booking.', [
      { text: 'Keep booking', style: 'cancel' },
      { text: 'Cancel booking', style: 'destructive', onPress: () => cancel.mutate(bookingId) },
    ]);
  };

  if (isLoading) return <StatusView message="Loading your bookings..." />;
  if (isError && bookings.length === 0) {
    return <StatusView message="Unable to load your bookings." onRetry={() => refetch()} />;
  }

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={bookings}
      keyExtractor={(item) => String(item.id)}
      refreshing={isRefetching}
      onRefresh={() => refetch()}
      ListEmptyComponent={<Text style={styles.empty}>You have no bookings yet.</Text>}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.session?.subject ?? 'Session details unavailable'}</Text>
          <Text style={styles.line}>Schedule: {item.session?.day ?? '—'} {item.session?.start_time ?? ''} - {item.session?.end_time ?? ''}</Text>
          <Text style={styles.line}>Room: {item.session?.room ?? '—'}</Text>
          <Text style={styles.line}>Topic: {item.topic}</Text>
          <Text style={styles.line}>Check-in: {item.checked_in ? 'Completed' : 'Not checked in'}</Text>
          {!!cancel.error && <Text style={styles.error}>{cancel.error.message}</Text>}
          {!!checkIn.error && <Text style={styles.error}>{checkIn.error.message}</Text>}
          {!!reminder.error && <Text style={styles.error}>{reminder.error.message}</Text>}
          {item.session && (
            <>
              <Pressable disabled={checkIn.isPending || item.checked_in} style={styles.secondary}
                onPress={() => checkIn.mutate({ bookingId: item.id, session: item.session! },
                  { onSuccess: (result) => Alert.alert(result.allowed ? 'Check-in successful' : 'Too far away', result.message) })}>
                <Text style={styles.secondaryText}>{item.checked_in ? 'Checked in' : checkIn.isPending ? 'Checking...' : 'Check in'}</Text>
              </Pressable>
              <Pressable disabled={reminder.isPending} style={styles.secondary}
                onPress={() => reminder.mutate({
                  bookingId: item.id,
                  subject: item.session!.subject,
                  room: item.session!.room,
                  day: item.session!.day,
                  startTime: item.session!.start_time,
                }, { onSuccess: (result) => Alert.alert('Reminder', result) })}>
                <Text style={styles.secondaryText}>{reminder.isPending ? 'Please wait...' : 'Toggle reminder'}</Text>
              </Pressable>
            </>
          )}
          <Pressable disabled={cancel.isPending} style={styles.cancel}
            onPress={() => confirmCancel(item.id)}>
            <Text style={styles.cancelText}>{cancel.isPending ? 'Please wait...' : 'Cancel booking'}</Text>
          </Pressable>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, flexGrow: 1, gap: 12 },
  card: { backgroundColor: colors.card, borderRadius: 12, padding: 16, gap: 8, borderWidth: 1, borderColor: colors.border },
  title: { fontSize: 18, fontWeight: '700', color: colors.navy },
  line: { color: colors.text },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 40 },
  error: { color: colors.error },
  secondary: { backgroundColor: colors.blue, borderRadius: 8, padding: 11, alignItems: 'center' },
  secondaryText: { color: '#fff', fontWeight: '600' },
  cancel: { borderWidth: 1, borderColor: colors.error, borderRadius: 8, padding: 11, alignItems: 'center' },
  cancelText: { color: colors.error, fontWeight: '600' },
});
