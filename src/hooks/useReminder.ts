import { useMutation } from '@tanstack/react-query';
import { toggleSessionReminder } from '@/services/remindersApi';

type Input = { bookingId: number; subject: string; room: string; day: string; startTime: string };

export function useReminder() {
  return useMutation({
    mutationFn: ({ bookingId, subject, room, day, startTime }: Input) =>
      toggleSessionReminder(bookingId, subject, room, day, startTime),
  });
}
