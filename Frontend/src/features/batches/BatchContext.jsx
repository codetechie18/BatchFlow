import { createContext, useContext, useEffect, useState } from "react";
import { initialBatches, initialStudents } from "./mockData";

const STORAGE_KEY = "classmate-batch-data-v2";

const BatchContext = createContext(null);

export function BatchProvider({ children }) {
  const [data, setData] = useState(() => {
    if (typeof window === "undefined") return { batches: initialBatches, students: initialStudents };
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { batches: initialBatches, students: initialStudents };
    try {
      return JSON.parse(saved);
    } catch {
      return { batches: initialBatches, students: initialStudents };
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  // Batch Methods
  const createBatch = (batchPayload) => {
    const newBatch = {
      ...batchPayload,
      id: `B-${Date.now()}`,
    };
    setData((prev) => ({ ...prev, batches: [newBatch, ...prev.batches] }));
  };

  const updateBatch = (batchId, batchPayload) => {
    setData((prev) => ({
      ...prev,
      batches: prev.batches.map((b) => (b.id === batchId ? { ...b, ...batchPayload } : b)),
    }));
  };

  const deleteBatch = (batchId) => {
    setData((prev) => ({
      ...prev,
      batches: prev.batches.filter((b) => b.id !== batchId),
      // Optional: Delete students associated with the batch
      students: prev.students.filter((s) => s.batchId !== batchId),
    }));
  };

  const getBatchById = (batchId) => {
    return data.batches.find((b) => b.id === batchId);
  };

  // Student Methods
  const addStudentToBatch = (batchId, studentPayload) => {
    // Generate an ID like 2526JEE11A001
    const year = "2526";
    const course = studentPayload.course.toUpperCase();
    const classLevel = studentPayload.classLevel;
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const generatedId = `${year}${course}${classLevel}A${randomSuffix}`;

    const newStudent = {
      ...studentPayload,
      batchId,
      id: generatedId,
      studentId: generatedId, // alias for consistency
      role: "student", // explicitly add role
      attendance: 100, // Dummy initial data
      feesStatus: "Pending", // Dummy initial data
      password: "stu@123", // Set default password
    };

    setData((prev) => ({ ...prev, students: [newStudent, ...prev.students] }));
    
    return { generatedId, password: "stu@123" };
  };

  const removeStudent = (studentId) => {
    setData((prev) => ({
      ...prev,
      students: prev.students.filter((s) => s.id !== studentId),
    }));
  };

  const getStudentsByBatch = (batchId) => {
    return data.students.filter((s) => s.batchId === batchId);
  };

  const updateStudent = (studentId, studentPayload) => {
    setData((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === studentId ? { ...s, ...studentPayload } : s
      ),
    }));
  };

  return (
    <BatchContext.Provider
      value={{
        batches: data.batches,
        allStudents: data.students,
        createBatch,
        updateBatch,
        deleteBatch,
        getBatchById,
        addStudentToBatch,
        removeStudent,
        getStudentsByBatch,
        updateStudent,
      }}
    >
      {children}
    </BatchContext.Provider>
  );
}

export function useBatches() {
  const context = useContext(BatchContext);
  if (!context) {
    throw new Error("useBatches must be used within a BatchProvider");
  }
  return context;
}
