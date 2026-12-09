/*
# Siddhant Classes — core academic schema

1. Purpose
   Creates the core data model for a coaching institute (Standards 5th-10th,
   Semi-English medium) with a teacher portal and a student portal.

2. New Tables
   - `profiles`        — one row per login account. `id` matches auth.users.id.
                         `role` is 'teacher' or 'student' (stored in
                         raw_app_meta_data mirroring, but authoritative here).
   - `teachers`        — staff records: full name, subject, standards taught,
                         optional login id (e.g. TCH-AMIT).
   - `students`        — student records: roll no, full name, standard, guardian
                         contact, archive flag, links to a login account
                         (user_id, nullable so teachers can enroll a student
                         before the student account exists).
   - `academic_years`  — e.g. 2026-27, with an is_current flag.
   - `holidays`        — holiday calendar entries per academic year.
   - `exams`           — examinations (name, standard, exam date, max marks,
                         subject).
   - `marks`           — one row per (exam, student): marks obtained, absent
                         flag.
   - `attendance`      — one row per (student, date, standard): present flag.
   - `fee_plans`       — total fee for a student per academic year, with a
                         number of installments.
   - `fee_installments` — per installment: label, due date, amount, paid flag,
                         paid date, receipt no.
   - `notifications`   — messages targeted at a standard (null = all standards)
                         or a specific student; created by a teacher.

3. Referential integrity
   - profiles.id -> auth.users(id) ON DELETE CASCADE.
   - students.user_id -> profiles(id) ON DELETE SET NULL.
   - Child tables reference their parents with ON DELETE CASCADE except where
     history must survive (marks/attendance/installments cascade with their
     student; archiving a student hides them instead of deleting).

4. Security
   - RLS enabled on every table in this migration.
   - No policies yet: a follow-up migration adds them, keeping each migration
     a single logical change.
   - No grants in this migration for the same reason; policy migration grants
     the minimum roles and verbs.
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid() REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('teacher', 'student')),
  login_id text UNIQUE,
  full_name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS teachers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL UNIQUE REFERENCES profiles(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  subject text NOT NULL,
  standards text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid UNIQUE REFERENCES profiles(id) ON DELETE SET NULL,
  roll_no text NOT NULL UNIQUE,
  full_name text NOT NULL,
  standard text NOT NULL,
  guardian_contact text NOT NULL,
  archived boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS academic_years (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL UNIQUE,
  is_current boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS holidays (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE CASCADE,
  holiday_date date NOT NULL,
  title text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (academic_year_id, holiday_date)
);

CREATE TABLE IF NOT EXISTS exams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  subject text NOT NULL,
  standard text NOT NULL,
  exam_date date NOT NULL,
  max_marks numeric NOT NULL CHECK (max_marks > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS marks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_id uuid NOT NULL REFERENCES exams(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  marks_obtained numeric,
  absent boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (exam_id, student_id)
);

CREATE TABLE IF NOT EXISTS attendance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  attendance_date date NOT NULL,
  standard text NOT NULL,
  present boolean NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (student_id, attendance_date)
);

CREATE TABLE IF NOT EXISTS fee_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE CASCADE,
  total_fee numeric NOT NULL CHECK (total_fee >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (student_id, academic_year_id)
);

CREATE TABLE IF NOT EXISTS fee_installments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  fee_plan_id uuid NOT NULL REFERENCES fee_plans(id) ON DELETE CASCADE,
  label text NOT NULL,
  installment_no integer NOT NULL,
  due_date date NOT NULL,
  amount numeric NOT NULL CHECK (amount >= 0),
  paid boolean NOT NULL DEFAULT false,
  paid_date date,
  receipt_no text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (fee_plan_id, installment_no)
);

CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  body text NOT NULL,
  target_standard text,
  target_student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  created_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_students_standard ON students (standard) WHERE NOT archived;
CREATE INDEX IF NOT EXISTS idx_marks_exam ON marks (exam_id);
CREATE INDEX IF NOT EXISTS idx_marks_student ON marks (student_id);
CREATE INDEX IF NOT EXISTS idx_attendance_student_date ON attendance (student_id, attendance_date);
CREATE INDEX IF NOT EXISTS idx_fee_installments_plan ON fee_installments (fee_plan_id);
CREATE INDEX IF NOT EXISTS idx_notifications_standard ON notifications (target_standard);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE academic_years ENABLE ROW LEVEL SECURITY;
ALTER TABLE holidays ENABLE ROW LEVEL SECURITY;
ALTER TABLE exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE marks ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_installments ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
