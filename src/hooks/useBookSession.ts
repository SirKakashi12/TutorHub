import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBooking } from '@/services/bookingsApi';

export function useBookSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBooking,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
}
