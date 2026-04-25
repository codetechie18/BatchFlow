import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import TeacherLayout from "@/components/teacher/TeacherLayout";
import RequireAuth from "@/components/auth/RequireAuth";

import Login from "./pages/auth/Login";

import Index from "./pages/admin/Index";
import Students from "./pages/admin/Students";
import Attendance from "./pages/admin/Attendance";
import Fees from "./pages/admin/Fees";
import Exams from "./pages/admin/Exams";
import Announcements from "./pages/admin/Announcements";
import Analytics from "./pages/admin/Analytics";
import Settings from "./pages/admin/Settings";
import Batches from "./pages/admin/Batches";
import BatchDetail from "./pages/admin/BatchDetail";
import NotFound from "./pages/admin/NotFound";
import CoachingProfile from "./pages/admin/CoachingProfile";
import Users from "./pages/admin/Users";

// Teacher Pages
import TeacherDashboard from "./pages/teacher/Dashboard";
import TeacherMyBatches from "./pages/teacher/MyBatches";
import TeacherStudents from "./pages/teacher/Students";
import TeacherAttendance from "./pages/teacher/Attendance";
import TeacherExams from "./pages/teacher/Exams";
import TeacherAnnouncements from "./pages/teacher/Announcements";
import TeacherSettings from "./pages/teacher/Settings";
import TeacherProfile from "./pages/teacher/Profile";

import { BatchProvider } from "@/features/batches/BatchContext";
import { CoachingProvider } from "@/context/CoachingContext";
import { ExamProvider } from "@/features/exams/ExamContext";
import { AnnouncementProvider } from "@/features/announcements/AnnouncementContext";
import { UserProvider } from "@/features/users/UserContext";
import { AuthProvider } from "@/context/AuthContext";
import StudentPortal from "./pages/student/StudentPortal";
import Register from "./pages/auth/Register";

const App = () => {
  return (
    <CoachingProvider>
      <BatchProvider>
        <UserProvider>
          <AuthProvider>
            <ExamProvider>
              <AnnouncementProvider>
                <Toaster position="top-right" reverseOrder={false} toastOptions={{
                  duration: 3000,
                  style: {
                    background: '#333',
                    color: '#fff',
                  },
                }}/>
                <BrowserRouter>
                  <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/student-portal" element={<StudentPortal />} />
                    
                    {/* ADMIN ROUTES */}
                    <Route element={<RequireAuth role="admin"><DashboardLayout /></RequireAuth>}>
                      <Route path="/"                  element={<Index />} />
                      <Route path="/users"             element={<Users />} />
                      <Route path="/students"          element={<Students />} />
                      <Route path="/attendance"        element={<Attendance />} />
                      <Route path="/fees"              element={<Fees />} />
                      <Route path="/exams"             element={<Exams />} />
                      <Route path="/announcements"     element={<Announcements />} />
                      <Route path="/analytics"         element={<Analytics />} />
                      <Route path="/settings"          element={<Settings />} />
                      <Route path="/batches"           element={<Batches />} />
                      <Route path="/batches/:id"       element={<BatchDetail />} />
                      <Route path="/coaching-profile"  element={<CoachingProfile />} />
                    </Route>

                    {/* TEACHER ROUTES */}
                    <Route element={<RequireAuth role="teacher"><TeacherLayout /></RequireAuth>}>
                      <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
                      <Route path="/teacher/batches"   element={<TeacherMyBatches />} />
                      <Route path="/teacher/students"  element={<TeacherStudents />} />
                      <Route path="/teacher/attendance" element={<TeacherAttendance />} />
                      <Route path="/teacher/exams"     element={<TeacherExams />} />
                      <Route path="/teacher/announcements" element={<TeacherAnnouncements />} />
                      <Route path="/teacher/settings"  element={<TeacherSettings />} />
                      <Route path="/teacher/profile"   element={<TeacherProfile />} />
                    </Route>
                    
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </BrowserRouter>
              </AnnouncementProvider>
            </ExamProvider>
          </AuthProvider>
        </UserProvider>
      </BatchProvider>
    </CoachingProvider>
  );
};

export default App;
