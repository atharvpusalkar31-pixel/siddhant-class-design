/*
# Siddhant Classes — row level security policies and grants

1. Purpose
   Locks down who can read and write each table. Two roles exist:
   - teacher: full staff access (manage students, exams, marks, attendance,
     fees, holidays, notifications).
   - student: can read ONLY their own records. A student reaches their row via
     students.profile_id = auth.uid(); every student-scoped policy chains
     through that link, so one student can never read another student's marks,
     attendance, fees or notifications.

2. Policy summary
   - profiles: users read/update only their own profile. Role changes are
     blocked from the client (role column not updatable by non-teachers —
     in practice clients never update profiles; only SELECT is granted).
   - teachers: all authenticated users can read (public faculty list uses the
     static site instead); only teachers can write.
   - students: teachers full CRUD; a student can read only the row where
     profile_id = auth.uid().
   - academic_years, holidays: all authenticated users read; teachers write.
   - exams: all authenticated read; teachers write.
   - marks: teachers full; students read only marks whose student row is theirs.
   - attendance: teachers full; students read only their own.
   - fee_plans: teachers full; students read only their own.
   - fee_installments: teachers full; students read only installments of their
     own fee plan.
   - notifications: teachers full CRUD; students read notifications targeted to
     their standard or to them specifically (or institute-wide, standard null).

3. Grants
   - authenticated: the only role that touches these tables (both portals
     require sign-in). Verbs granted per table as above.
   - service_role: full grants for potential server-side tasks.
   - anon: no grants — nothing is public through the Data API; the public
     marketing pages are static content in the app bundle.
*/

-- profiles: users can see and edit their own row only
DROP POLICY IF EXISTS "profiles_select_own" ON profiles;
CREATE POLICY "profiles_select_own" ON profiles FOR SELECT
TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON profiles;
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE
TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- teachers: readable by any signed-in user, writable by teachers only
DROP POLICY IF EXISTS "teachers_select_authenticated" ON teachers;
CREATE POLICY "teachers_select_authenticated" ON teachers FOR SELECT
TO authenticated USING (true);

DROP POLICY IF EXISTS "teachers_write_teacher_only" ON teachers;
CREATE POLICY "teachers_write_teacher_only" ON teachers FOR INSERT
TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "teachers_update_teacher_only" ON teachers;
CREATE POLICY "teachers_update_teacher_only" ON teachers FOR UPDATE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
) WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "teachers_delete_teacher_only" ON teachers;
CREATE POLICY "teachers_delete_teacher_only" ON teachers FOR DELETE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

-- students: teachers manage; students see only their own record
DROP POLICY IF EXISTS "students_select_teacher_or_self" ON students;
CREATE POLICY "students_select_teacher_or_self" ON students FOR SELECT
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
  OR profile_id = auth.uid()
);

DROP POLICY IF EXISTS "students_insert_teacher_only" ON students;
CREATE POLICY "students_insert_teacher_only" ON students FOR INSERT
TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "students_update_teacher_only" ON students;
CREATE POLICY "students_update_teacher_only" ON students FOR UPDATE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
) WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "students_delete_teacher_only" ON students;
CREATE POLICY "students_delete_teacher_only" ON students FOR DELETE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

-- academic_years and holidays: shared reference data
DROP POLICY IF EXISTS "academic_years_select_authenticated" ON academic_years;
CREATE POLICY "academic_years_select_authenticated" ON academic_years FOR SELECT
TO authenticated USING (true);

DROP POLICY IF EXISTS "academic_years_write_teacher_only" ON academic_years;
CREATE POLICY "academic_years_write_teacher_only" ON academic_years FOR INSERT
TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "academic_years_update_teacher_only" ON academic_years;
CREATE POLICY "academic_years_update_teacher_only" ON academic_years FOR UPDATE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "holidays_select_authenticated" ON holidays;
CREATE POLICY "holidays_select_authenticated" ON holidays FOR SELECT
TO authenticated USING (true);

DROP POLICY IF EXISTS "holidays_insert_teacher_only" ON holidays;
CREATE POLICY "holidays_insert_teacher_only" ON holidays FOR INSERT
TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "holidays_delete_teacher_only" ON holidays;
CREATE POLICY "holidays_delete_teacher_only" ON holidays FOR DELETE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

-- exams: all portal users read (needed for toppers and records), teachers write
DROP POLICY IF EXISTS "exams_select_authenticated" ON exams;
CREATE POLICY "exams_select_authenticated" ON exams FOR SELECT
TO authenticated USING (true);

DROP POLICY IF EXISTS "exams_insert_teacher_only" ON exams;
CREATE POLICY "exams_insert_teacher_only" ON exams FOR INSERT
TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "exams_update_teacher_only" ON exams;
CREATE POLICY "exams_update_teacher_only" ON exams FOR UPDATE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
) WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "exams_delete_teacher_only" ON exams;
CREATE POLICY "exams_delete_teacher_only" ON exams FOR DELETE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

-- marks: students read ONLY their own marks
DROP POLICY IF EXISTS "marks_select_teacher_or_own" ON marks;
CREATE POLICY "marks_select_teacher_or_own" ON marks FOR SELECT
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
  OR EXISTS (
    SELECT 1 FROM students
    WHERE students.id = marks.student_id AND students.profile_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "marks_write_teacher_only" ON marks;
CREATE POLICY "marks_write_teacher_only" ON marks FOR INSERT
TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "marks_update_teacher_only" ON marks;
CREATE POLICY "marks_update_teacher_only" ON marks FOR UPDATE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
) WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "marks_delete_teacher_only" ON marks;
CREATE POLICY "marks_delete_teacher_only" ON marks FOR DELETE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

-- attendance: students read ONLY their own attendance
DROP POLICY IF EXISTS "attendance_select_teacher_or_own" ON attendance;
CREATE POLICY "attendance_select_teacher_or_own" ON attendance FOR SELECT
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
  OR EXISTS (
    SELECT 1 FROM students
    WHERE students.id = attendance.student_id AND students.profile_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "attendance_write_teacher_only" ON attendance;
CREATE POLICY "attendance_write_teacher_only" ON attendance FOR INSERT
TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "attendance_update_teacher_only" ON attendance;
CREATE POLICY "attendance_update_teacher_only" ON attendance FOR UPDATE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
) WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "attendance_delete_teacher_only" ON attendance;
CREATE POLICY "attendance_delete_teacher_only" ON attendance FOR DELETE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

-- fee_plans: students read ONLY their own plan
DROP POLICY IF EXISTS "fee_plans_select_teacher_or_own" ON fee_plans;
CREATE POLICY "fee_plans_select_teacher_or_own" ON fee_plans FOR SELECT
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
  OR EXISTS (
    SELECT 1 FROM students
    WHERE students.id = fee_plans.student_id AND students.profile_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "fee_plans_write_teacher_only" ON fee_plans;
CREATE POLICY "fee_plans_write_teacher_only" ON fee_plans FOR INSERT
TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "fee_plans_update_teacher_only" ON fee_plans;
CREATE POLICY "fee_plans_update_teacher_only" ON fee_plans FOR UPDATE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
) WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "fee_plans_delete_teacher_only" ON fee_plans;
CREATE POLICY "fee_plans_delete_teacher_only" ON fee_plans FOR DELETE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

-- fee_installments: students read ONLY installments of their own plan
DROP POLICY IF EXISTS "fee_installments_select_teacher_or_own" ON fee_installments;
CREATE POLICY "fee_installments_select_teacher_or_own" ON fee_installments FOR SELECT
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
  OR EXISTS (
    SELECT 1 FROM fee_plans
    JOIN students ON students.id = fee_plans.student_id
    WHERE fee_plans.id = fee_installments.fee_plan_id AND students.profile_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "fee_installments_write_teacher_only" ON fee_installments;
CREATE POLICY "fee_installments_write_teacher_only" ON fee_installments FOR INSERT
TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "fee_installments_update_teacher_only" ON fee_installments;
CREATE POLICY "fee_installments_update_teacher_only" ON fee_installments FOR UPDATE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
) WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "fee_installments_delete_teacher_only" ON fee_installments;
CREATE POLICY "fee_installments_delete_teacher_only" ON fee_installments FOR DELETE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

-- notifications: teachers manage; students see institute-wide, their standard, or them personally
DROP POLICY IF EXISTS "notifications_select_teacher_or_targeted" ON notifications;
CREATE POLICY "notifications_select_teacher_or_targeted" ON notifications FOR SELECT
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
  OR target_standard IS NULL AND target_student_id IS NULL
  OR EXISTS (
    SELECT 1 FROM students
    WHERE students.profile_id = auth.uid()
    AND (students.standard = notifications.target_standard OR students.id = notifications.target_student_id)
  )
);

DROP POLICY IF EXISTS "notifications_write_teacher_only" ON notifications;
CREATE POLICY "notifications_write_teacher_only" ON notifications FOR INSERT
TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "notifications_update_teacher_only" ON notifications;
CREATE POLICY "notifications_update_teacher_only" ON notifications FOR UPDATE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
) WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

DROP POLICY IF EXISTS "notifications_delete_teacher_only" ON notifications;
CREATE POLICY "notifications_delete_teacher_only" ON notifications FOR DELETE
TO authenticated USING (
  EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.role = 'teacher')
);

-- Grants: both portals require sign-in; nothing is anon-readable
GRANT SELECT ON profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON teachers, students, exams, marks, attendance,
  fee_plans, fee_installments, notifications, academic_years, holidays TO authenticated;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
