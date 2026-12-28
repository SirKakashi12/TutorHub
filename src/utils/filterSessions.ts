import type { Category, TutorSession } from '../types/tutoring';

export type CategoryFilter = Category | 'All';

// Pure function: same input, same output, and the original array is not changed.
export function filterSessions(sessions: TutorSession[], query: string, category: CategoryFilter): TutorSession[] {
  const text = query.trim().toLowerCase();
  return sessions.filter((s) => {
    const inCategory = category === 'All' || s.category === category;
    const matches = s.subject.toLowerCase().includes(text) || s.tutor.toLowerCase().includes(text);
    return inCategory && matches;
  });
}
