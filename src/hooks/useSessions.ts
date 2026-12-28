import { useQuery } from '@tanstack/react-query';
import { getSessions } from '@/services/sessionsApi';

export function useSessions() {
  const {
    data,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ['sessions'],
    queryFn: () => getSessions(),
    staleTime: 5 * 60 * 1000,
  });

  return {
    sessions: data ?? [],
    isLoading,
    isError,
    refetch,
    isRefetching,
  };
}
