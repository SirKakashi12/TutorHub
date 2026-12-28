import { filterSessions } from '@/utils/filterSessions';
import type { TutorSession } from '@/types/tutoring';

const sessions: TutorSession[] = [
  { id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming', description: 'DS', day: 'Mon', start_time: '09:00', end_time: '10:00', room: 'Lab 1', lat: 0, lng: 0, seats: 5, color: '#123456' },
  { id: 2, subject: 'College Algebra', tutor: 'Ben Santos', category: 'Math', description: 'Math', day: 'Tue', start_time: '10:00', end_time: '11:00', room: 'Room 2', lat: 0, lng: 0, seats: 5, color: '#123456' },
];

describe('filterSessions', () => {
  test('filters by subject', () => {
    expect(filterSessions(sessions, 'Data', 'All').map((item) => item.id)).toEqual([1]);
  });

  test('filters by tutor', () => {
    expect(filterSessions(sessions, 'Ben Santos', 'All').map((item) => item.id)).toEqual([2]);
  });

  test('search is case-insensitive', () => {
    expect(filterSessions(sessions, 'COLLEGE', 'All').map((item) => item.id)).toEqual([2]);
  });

  test('filters by category', () => {
    expect(filterSessions(sessions, '', 'Programming').map((item) => item.id)).toEqual([1]);
  });

  test('empty search with All returns every session', () => {
    expect(filterSessions(sessions, '', 'All')).toEqual(sessions);
  });
});
