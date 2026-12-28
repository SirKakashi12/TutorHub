import { fireEvent, render } from '@testing-library/react-native';
import SessionCard from '@/components/SessionCard';
import type { TutorSession } from '@/types/tutoring';

const session: TutorSession = {
  id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming',
  description: 'Learn lists and trees.', day: 'Mon', start_time: '09:00',
  end_time: '10:00', room: 'Lab 1', lat: 0, lng: 0, seats: 5, color: '#123456',
};

describe('SessionCard', () => {
  test('renders subject, tutor, category, and schedule', () => {
    const { getByText } = render(<SessionCard session={session} booked={false} onPress={jest.fn()} />);
    expect(getByText('Data Structures')).toBeTruthy();
    expect(getByText('Programming, Ana Cruz')).toBeTruthy();
    expect(getByText('Mon 09:00 to 10:00')).toBeTruthy();
  });

  test('shows the Booked badge when booked', () => {
    const { getByText } = render(<SessionCard session={session} booked onPress={jest.fn()} />);
    expect(getByText('Booked')).toBeTruthy();
  });

  test('calls onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByText } = render(<SessionCard session={session} booked={false} onPress={onPress} />);
    fireEvent.press(getByText('Data Structures'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
