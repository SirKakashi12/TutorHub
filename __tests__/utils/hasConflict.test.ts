import { hasConflict } from '@/utils/hasConflict';
import type { TutorSession } from '@/types/tutoring';

const candidate: TutorSession = {
  id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming',
  description: 'DS', day: 'Mon', start_time: '09:00', end_time: '10:00',
  room: 'Lab 1', lat: 0, lng: 0, seats: 5, color: '#123456',
};
const booked: TutorSession = {
  ...candidate, id: 2, subject: 'Web Systems', start_time: '09:30', end_time: '10:30',
};

describe('hasConflict', () => {
  test('returns the first overlapping session on the same day', () => {
    expect(hasConflict(candidate, [booked])).toBe(booked);
  });

  test('allows sessions that touch at a boundary', () => {
    expect(hasConflict(candidate, [{ ...booked, start_time: '10:00', end_time: '11:00' }])).toBeNull();
  });

  test('does not conflict across different days', () => {
    expect(hasConflict(candidate, [{ ...booked, day: 'Tue' }])).toBeNull();
  });

  test('returns null for an empty list', () => {
    expect(hasConflict(candidate, [])).toBeNull();
  });
});
