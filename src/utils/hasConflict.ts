import type { TutorSession } from '@/types/tutoring';

// Returns the first booked session that overlaps with the candidate.
export function hasConflict(
  candidate: TutorSession,
  bookedSessions: TutorSession[]
): TutorSession | null {
  return bookedSessions.find((existing) =>
    existing.id !== candidate.id &&
    existing.day === candidate.day &&
    candidate.start_time < existing.end_time &&
    candidate.end_time > existing.start_time
  ) ?? null;
}
