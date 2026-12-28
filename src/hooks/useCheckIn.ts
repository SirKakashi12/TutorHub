import { useMutation, useQueryClient } from '@tanstack/react-query';
import { checkInToSession } from '@/services/checkInApi';
import type { TutorSession } from '@/types/tutoring';

type Input = { bookingId: number; session: TutorSession };

export function useCheckIn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ bookingId, session }: Input) => checkInToSession(bookingId, session),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
}
