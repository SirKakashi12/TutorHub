import { sessions } from '@/data/sessions';
import type { TutorSession } from '@/types/tutoring';

// The only place that knows where sessions come from. Stage 3 swaps this for Supabase.
export function getSessions(): TutorSession[] {
  return sessions;
}