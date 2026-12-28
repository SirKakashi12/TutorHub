import type { TutorSession } from '@/types/tutoring';

export type Booking = {
  id: number;
  user_id: string;
  session_id: number;
  student_id: string;
  topic: string;
  checked_in: boolean;
  created_at: string;
  session: TutorSession | null;
};
