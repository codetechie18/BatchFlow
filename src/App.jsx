import { BrowserRouter, Route, Routes } from "react-router-dom";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Index from "./pages/teacher/Index";
import Students from "./pages/teacher/Students";
import Attendance from "./pages/teacher/Attendance";
import Fees from "./pages/teacher/Fees";
import Exams from "./pages/teacher/Exams";
import Announcements from "./pages/teacher/Announcements";
import Analytics from "./pages/teacher/Analytics";
import Settings from "./pages/teacher/Settings";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Index />} />
          <Route path="/students" element={<Students />} />
          <Route path="/settings" element={<Settings />} />

          <Route path="/attendance" element={<FeatureGuard featureKey="enableAttendance"><Attendance /></FeatureGuard>} />
          <Route path="/fees" element={<FeatureGuard featureKey="enableFees"><Fees /></FeatureGuard>} />
          <Route path="/exams" element={<FeatureGuard featureKey="enableExams"><Exams /></FeatureGuard>} />
          <Route path="/announcements" element={<FeatureGuard featureKey="enableAnnouncements"><Announcements /></FeatureGuard>} />
          <Route path="/analytics" element={<FeatureGuard featureKey="enableAnalytics"><Analytics /></FeatureGuard>} />

          <Route path="/batches" element={<FeatureGuard featureKey="enableBatch"><Batches /></FeatureGuard>} />
          <Route path="/batches/:id" element={<FeatureGuard featureKey="enableBatch"><BatchDetail /></FeatureGuard>} />
        </Route>
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </BrowserRouter>


  );
};

export default App;
