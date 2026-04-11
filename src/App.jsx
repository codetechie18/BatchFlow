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
import Batches from "./pages/teacher/Batches";
import BatchDetail from "./pages/teacher/BatchDetail";
import NotFound from "./pages/teacher/NotFound";
import { BatchProvider } from "@/features/batches/BatchContext";

const App = () => {
  return (
    <BatchProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/students" element={<Students />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/fees" element={<Fees />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/batches" element={<Batches />} />
            <Route path="/batches/:id" element={<BatchDetail />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </BatchProvider>
  );
};

export default App;
