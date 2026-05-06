import { createContext, useContext, useState, useCallback } from "react";
import API from "@/components/api/axios";

const AttendanceContext = createContext(null);

export function AttendanceProvider({ children }) {
  const [loading, setLoading] = useState(false);

  // 1. Get List of Students for a Batch
  const getBatchStudents = useCallback(async (batchId) => {
    try {
      setLoading(true);
      const res = await API.get(`/attendance/batch-students/${batchId}`);
      return res.data.data || res.data.students || [];
    } catch (err) {
      console.error("Failed to fetch batch students:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. Submit or Update Attendance
  const submitAttendance = async (batchId, date, attendanceRecords) => {
    try {
      setLoading(true);
      const res = await API.post("/attendance/submit", {
        batchId,
        date,
        attendanceRecords
      });
      return res.data.status === "success";
    } catch (err) {
      console.error("Failed to submit attendance:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 3. Get Student Specific Attendance
  const getStudentAttendance = useCallback(async (studentId) => {
    try {
      setLoading(true);
      const res = await API.get(`/attendance/student/${studentId}`);
      return res.data.data || [];
    } catch (err) {
      console.error("Failed to fetch student attendance:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // 4. Get Batch Attendance By Date
  const getBatchAttendanceByDate = useCallback(async (batchId, date) => {
    try {
      setLoading(true);
      const res = await API.get(`/attendance/batch-date/${batchId}/${date}`);
      return res.data.data || null;
    } catch (err) {
      console.error("Failed to fetch batch attendance by date:", err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <AttendanceContext.Provider
      value={{
        loading,
        getBatchStudents,
        submitAttendance,
        getStudentAttendance,
        getBatchAttendanceByDate,
      }}
    >
      {children}
    </AttendanceContext.Provider>
  );
}

export const useAttendance = () => useContext(AttendanceContext);
