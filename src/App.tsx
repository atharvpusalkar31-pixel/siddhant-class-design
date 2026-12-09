import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './lib/auth';
import { RequireRole, PageLoader } from './components/ui';
import { useAuth } from './lib/auth';

import PublicHome from './pages/public/Home';
import About from './pages/public/About';
import Teachers from './pages/public/Teachers';
import Subjects from './pages/public/Subjects';
import Contact from './pages/public/Contact';
import LoginSelection from './pages/auth/LoginSelection';
import TeacherLogin from './pages/auth/TeacherLogin';
import StudentLogin from './pages/auth/StudentLogin';

import TeacherDashboard from './pages/teacher/Dashboard';
import StudentManagement from './pages/teacher/StudentManagement';
import EnrollStudent from './pages/teacher/EnrollStudent';
import Attendance from './pages/teacher/Attendance';
import MarksManagement from './pages/teacher/MarksManagement';
import CreateExam from './pages/teacher/CreateExam';
import EditExam from './pages/teacher/EditExam';
import FeeManagement from './pages/teacher/FeeManagement';
import StudentFeeDetails from './pages/teacher/StudentFeeDetails';
import HolidayCalendar from './pages/teacher/HolidayCalendar';
import AcademicPromotion from './pages/teacher/AcademicPromotion';
import TeacherNotifications from './pages/teacher/TeacherNotifications';

import StudentHome from './pages/student/StudentHome';
import MyRecords from './pages/student/MyRecords';
import MyFees from './pages/student/MyFees';
import StudentNotifications from './pages/student/StudentNotifications';

function HomeRoute() {
  const { profile, loading } = useAuth();
  if (loading) return <PageLoader />;
  if (profile?.role === 'teacher') return <Navigate to="/teacher" replace />;
  if (profile?.role === 'student') return <Navigate to="/student" replace />;
  return <PublicHome />;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<HomeRoute />} />
        <Route path="/about" element={<About />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<LoginSelection />} />
        <Route path="/login/teacher" element={<TeacherLogin />} />
        <Route path="/login/student" element={<StudentLogin />} />

        <Route
          path="/teacher"
          element={
            <RequireRole role="teacher">
              <TeacherDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/teacher/students"
          element={
            <RequireRole role="teacher">
              <StudentManagement />
            </RequireRole>
          }
        />
        <Route
          path="/teacher/students/enroll"
          element={
            <RequireRole role="teacher">
              <EnrollStudent />
            </RequireRole>
          }
        />
        <Route
          path="/teacher/attendance"
          element={
            <RequireRole role="teacher">
              <Attendance />
            </RequireRole>
          }
        />
        <Route
          path="/teacher/marks"
          element={
            <RequireRole role="teacher">
              <MarksManagement />
            </RequireRole>
          }
        />
        <Route
          path="/teacher/marks/new"
          element={
            <RequireRole role="teacher">
              <CreateExam />
            </RequireRole>
          }
        />
        <Route
          path="/teacher/marks/:examId"
          element={
            <RequireRole role="teacher">
              <EditExam />
            </RequireRole>
          }
        />
        <Route
          path="/teacher/fees"
          element={
            <RequireRole role="teacher">
              <FeeManagement />
            </RequireRole>
          }
        />
        <Route
          path="/teacher/fees/:studentId"
          element={
            <RequireRole role="teacher">
              <StudentFeeDetails />
            </RequireRole>
          }
        />
        <Route
          path="/teacher/calendar"
          element={
            <RequireRole role="teacher">
              <HolidayCalendar />
            </RequireRole>
          }
        />
        <Route
          path="/teacher/promotion"
          element={
            <RequireRole role="teacher">
              <AcademicPromotion />
            </RequireRole>
          }
        />
        <Route
          path="/teacher/notifications"
          element={
            <RequireRole role="teacher">
              <TeacherNotifications />
            </RequireRole>
          }
        />

        <Route
          path="/student"
          element={
            <RequireRole role="student">
              <StudentHome />
            </RequireRole>
          }
        />
        <Route
          path="/student/records"
          element={
            <RequireRole role="student">
              <MyRecords />
            </RequireRole>
          }
        />
        <Route
          path="/student/fees"
          element={
            <RequireRole role="student">
              <MyFees />
            </RequireRole>
          }
        />
        <Route
          path="/student/notifications"
          element={
            <RequireRole role="student">
              <StudentNotifications />
            </RequireRole>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
