import { BrowserRouter, Route, Routes } from "react-router-dom";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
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
import { BatchProvider } from "@/features/batches/BatchContext";
import { CoachingProvider } from "@/context/CoachingContext";
import { ExamProvider } from "@/features/exams/ExamContext";
import { AnnouncementProvider } from "@/features/announcements/AnnouncementContext";
import { UserProvider } from "@/features/users/UserContext";
import StudentPortal from "./pages/student/StudentPortal";
import Users from "./pages/admin/Users";

const App = () => {
  return (
    <CoachingProvider>
      <BatchProvider>
        <UserProvider>
          <ExamProvider>
            <AnnouncementProvider>
              <BrowserRouter>
                <Routes>
                  <Route element={<DashboardLayout />}>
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
                  <Route path="/student-portal" element={<StudentPortal />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </BrowserRouter>
            </AnnouncementProvider>
          </ExamProvider>
        </UserProvider>
      </BatchProvider>
    </CoachingProvider>
  );
};

export default App;
