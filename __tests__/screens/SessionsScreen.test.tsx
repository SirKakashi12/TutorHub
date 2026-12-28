import { render } from '@testing-library/react-native';
import SessionsScreen from '@/screens/SessionsScreen';
import { useSessions } from '@/hooks/useSessions';
import { useBookings } from '@/hooks/useBookings';
import type { TutorSession } from '@/types/tutoring';

jest.mock('@/hooks/useSessions', () => ({ useSessions: jest.fn() }));
jest.mock('@/hooks/useBookings', () => ({ useBookings: jest.fn() }));
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ navigate: jest.fn() }),
}));

const session: TutorSession = {
  id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming',
  description: 'Learn lists and trees.', day: 'Mon', start_time: '09:00',
  end_time: '10:00', room: 'Lab 1', lat: 0, lng: 0, seats: 5, color: '#123456',
};

describe('SessionsScreen', () => {
  beforeEach(() => {
    jest.mocked(useBookings).mockReturnValue({
      bookings: [], isLoading: false, isError: false,
      refetch: jest.fn(), isRefetching: false,
    });
  });

  test('displays session information when data is available', async () => {
    jest.mocked(useSessions).mockReturnValue({
      sessions: [session], isLoading: false, isError: false,
      refetch: jest.fn(), isRefetching: false,
    });
    const result = await render(<SessionsScreen />);
    expect(result.getByText('Data Structures')).toBeTruthy();
  });

  test('displays the error state when loading sessions fails', async () => {
    jest.mocked(useSessions).mockReturnValue({
      sessions: [], isLoading: false, isError: true,
      refetch: jest.fn(), isRefetching: false,
    });
    const result = await render(<SessionsScreen />);
    expect(result.getByText('Unable to load sessions. Please check your connection and try again.')).toBeTruthy();
  });
});
