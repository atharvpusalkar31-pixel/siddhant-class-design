import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  role: 'teacher' | 'student';
  login_id: string | null;
  full_name: string;
};

export type Teacher = {
  id: string;
  profile_id: string;
  full_name: string;
  subject: string;
  standards: string;
};

export type Student = {
  id: string;
  profile_id: string | null;
  roll_no: string;
  full_name: string;
  standard: string;
  guardian_contact: string;
  archived: boolean;
};

export type AcademicYear = {
  id: string;
  label: string;
  is_current: boolean;
};

export type Holiday = {
  id: string;
  academic_year_id: string;
  holiday_date: string;
  title: string;
};

export type Exam = {
  id: string;
  title: string;
  subject: string;
  standard: string;
  exam_date: string;
  max_marks: number;
};

export type Mark = {
  id: string;
  exam_id: string;
  student_id: string;
  marks_obtained: number | null;
  absent: boolean;
};

export type Attendance = {
  id: string;
  student_id: string;
  attendance_date: string;
  standard: string;
  present: boolean;
};

export type FeePlan = {
  id: string;
  student_id: string;
  academic_year_id: string;
  total_fee: number;
};

export type FeeInstallment = {
  id: string;
  fee_plan_id: string;
  label: string;
  installment_no: number;
  due_date: string;
  amount: number;
  paid: boolean;
  paid_date: string | null;
  receipt_no: string | null;
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  target_standard: string | null;
  target_student_id: string | null;
  created_by: string | null;
  created_at: string;
};

export const STANDARDS = ['5th', '6th', '7th', '8th', '9th', '10th'] as const;
export const SUBJECTS = ['Mathematics', 'Science', 'English'] as const;

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

export function formatDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
