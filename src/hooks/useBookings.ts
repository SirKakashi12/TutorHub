import { useQuery } from '@tanstack/react-query';
import { getBookings } from '@/services/bookingsApi';

export function useBookings() {
  const query = useQuery({
    queryKey: ['bookings'],
    queryFn: getBookings,
  });

  return {
    bookings: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
  };
}
