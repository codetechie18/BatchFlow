import { createContext, useContext, useState, useEffect } from "react";
import { useBatches } from "@/features/batches/BatchContext"; // Import BatchContext for Students

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // Delegate Student operations strictly to BatchContext to preserve the app's structural integrity.
  // Note: addStudentToBatch generates an ID & returns the password natively.
  const { allStudents, addStudentToBatch, removeStudent, updateStudent } = useBatches();

  // Handle Teachers Locally via localStorage
  const [teachers, setTeachers] = useState(() => {
    const saved = localStorage.getItem("classmate_teachers");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "TCH001",
        name: "Arjun Verma",
        email: "arjun@classmate.com",
        phone: "9876543210",
        batchId: "B1",
        role: "teacher",
        subject: "Physics",
        password: "teach@123",
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("classmate_teachers", JSON.stringify(teachers));
  }, [teachers]);

  const addTeacher = (teacherPayload) => {
    // Generate an ID like TCH001
    const generatedId = `TCH${String(teachers.length + 1).padStart(3, "0")}`;
    const defaultPassword = "teach@123";

    const newTeacher = {
      ...teacherPayload,
      id: generatedId,
      role: "teacher",
      password: defaultPassword,
    };

    setTeachers((prev) => [newTeacher, ...prev]);
    return { generatedId, password: defaultPassword };
  };

  const updateTeacher = (id, teacherPayload) => {
    setTeachers((prev) => prev.map((t) => (t.id === id ? { ...t, ...teacherPayload } : t)));
  };

  const deleteTeacher = (id) => {
    setTeachers((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <UserContext.Provider
      value={{
        teachers,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        
        // Proxy Student Methods mapping to ensure the new Users panel acts natively
        students: allStudents,
        addStudent: addStudentToBatch,
        updateStudent,
        deleteStudent: removeStudent,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUsers must be used within a UserProvider");
  }
  return context;
};
