import { supabase } from '@/services/supabase';
import { getSessions } from '@/services/sessionsApi';
import type { Booking } from '@/types/booking';
import { cancelSessionReminder } from '@/services/remindersApi';

type CreateBookingInput = {
  sessionId: number;
  studentId: string;
  topic: string;
};

export async function getBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('id, user_id, session_id, student_id, topic, checked_in, created_at')
    .order('created_at', { ascending: false });

  if (error) throw new Error('Unable to load your bookings. Please try again.');

  const sessions = await getSessions();
  const sessionById = new Map<number, import('@/types/tutoring').TutorSession>(
    sessions.map((session) => [session.id, session] as const)
  );
  const rows = (data ?? []) as unknown as Omit<Booking, 'session'>[];

  return rows.map((booking) => ({
    ...booking,
    session: sessionById.get(booking.session_id) ?? null,
  }));
}

export async function createBooking(input: CreateBookingInput): Promise<void> {
  const { error } = await supabase.from('bookings').insert({
    session_id: input.sessionId,
    student_id: input.studentId,
    topic: input.topic,
  });

  if (error) {
    if (error.code === '23505') {
      throw new Error('You have already booked this tutoring session.');
    }
    throw new Error('Unable to submit your booking. Please try again.');
  }
}

export async function cancelBooking(bookingId: number): Promise<void> {
  const { error } = await supabase.from('bookings').delete().eq('id', bookingId);
  if (error) throw new Error('Unable to cancel this booking. Please try again.');
  try {
    await cancelSessionReminder(bookingId);
  } catch {
    // The booking is already deleted; a device reminder failure must not undo that result.
  }
}
