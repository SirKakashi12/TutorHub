import { useMutation } from '@tanstack/react-query';
import { toggleSessionReminder } from '@/services/remindersApi';

type Input = { bookingId: number; subject: string; room: string };

export function useReminder() {
  return useMutation({
    mutationFn: ({ bookingId, subject, room }: Input) =>
      toggleSessionReminder(bookingId, subject, room),
  });
}
