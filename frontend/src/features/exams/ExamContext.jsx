import { createContext, useContext, useState, useCallback } from "react";
import API from "@/components/api/axios";

const ExamContext = createContext(null);

export const ExamProvider = ({ children }) => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. Fetch all exams (for Admin/Teacher or even Student dashboard)
  const fetchExams = useCallback(async (batchId = null) => {
    try {
      setLoading(true);
      const url = batchId ? `/marks?batchId=${batchId}` : `/marks`;
      const res = await API.get(url);
      if (res.data.status === 'success') {
        const fetchedExams = res.data.data.map(e => ({
          ...e,
          id: e._id,
          date: new Date(e.testDate).toISOString().split('T')[0],
        }));
        setExams(fetchedExams);
      }
    } catch (err) {
      console.error("Failed to fetch exams:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. Schedule Exam / Add Exam
  const addExam = async (examPayload) => {
    try {
      setLoading(true);
      const res = await API.post("/marks/upload", {
        batchId: examPayload.batchId,
        testName: examPayload.examName,
        subject: examPayload.subject,
        totalMarks: examPayload.totalMarks,
        testDate: examPayload.date,
        results: [] // Empty initially
      });
      if (res.data.status === 'success') {
        fetchExams();
        return res.data.data;
      }
    } catch (err) {
      console.error("Failed to add exam:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 3. Update Exam / Upload Marks
  const updateExam = async (id, updatedData) => {
    try {
      setLoading(true);
      const res = await API.patch(`/marks/update/${id}`, updatedData);
      if (res.data.status === 'success') {
        fetchExams();
      }
    } catch (err) {
      console.error("Failed to update exam:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 4. Delete Exam
  const deleteExam = async (id) => {
    try {
      setLoading(true);
      const res = await API.delete(`/marks/delete/${id}`);
      if (res.data.status === 'success' || res.status === 204) {
        setExams(prev => prev.filter(e => e.id !== id));
      }
    } catch (err) {
      console.error("Failed to delete exam:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 5. Get Student Performance (Results)
  const getStudentPerformance = useCallback(async (studentId) => {
    try {
      setLoading(true);
      const res = await API.get(`/marks/student-report/${studentId}`);
      return res.data.data || [];
    } catch (err) {
      console.error("Failed to fetch student performance:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Helper selectors
  const upcomingExams = exams
    .filter((e) => new Date(e.date) >= new Date(new Date().setHours(0,0,0,0)))
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const pastExams = exams
    .filter((e) => new Date(e.date) < new Date(new Date().setHours(0,0,0,0)))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <ExamContext.Provider
      value={{
        exams,
        loading,
        fetchExams,
        addExam,
        updateExam,
        deleteExam,
        getStudentPerformance,
        upcomingExams,
        pastExams,
      }}
    >
      {children}
    </ExamContext.Provider>
  );
};

export const useExams = () => {
  const context = useContext(ExamContext);
  if (!context) {
    throw new Error("useExams must be used within an ExamProvider");
  }
  return context;
};
