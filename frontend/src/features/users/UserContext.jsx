import { createContext, useContext, useState, useEffect, useCallback } from "react";
import API from "@/components/api/axios";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      let userRole = null;
      try {
        const userStr = localStorage.getItem("user");
        if (userStr) userRole = JSON.parse(userStr).role?.toLowerCase();
      } catch (e) {}

      if (!token || userRole === "student") {
        setLoading(false);
        return;
      }
      const res = await API.get("/users/all");
      if (res.data.status === "success") {
        const users = res.data.data;
        setTeachers(users.filter((u) => u.role === "teacher" || u.role === "TEACHER"));
        setStudents(users.filter((u) => u.role === "student" || u.role === "STUDENT"));
      }
    } catch (err) {
      console.error("Failed to fetch users", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const addTeacher = async (teacherPayload) => {
    try {
      // Setup payload matching backend userSchema
      const payload = {
        ...teacherPayload,
        role: "teacher"
      };

      const res = await API.post("/users/add-member", payload);
      if (res.data.status === "success") {
        const newTeacher = res.data.data;
        
        // Assign to batch if selected
        if (teacherPayload.batchId) {
          try {
            await API.patch(`/batches/update/${teacherPayload.batchId}`, { teacherId: newTeacher._id });
          } catch(e) { console.error("Could not assign teacher to batch", e) }
        }

        setTeachers((prev) => [newTeacher, ...prev]);
        return { generatedId: newTeacher.email, password: payload.password };
      }
    } catch (err) {
      console.error("Add teacher failed:", err);
      throw err;
    }
  };

  const updateTeacher = async (id, teacherPayload) => {
    try {
      const res = await API.patch(`/users/admin-update/${id}`, teacherPayload);
      if (res.data.status === "success") {
        if (teacherPayload.batchId) {
            await API.patch(`/batches/update/${teacherPayload.batchId}`, { teacherId: id });
        }
        setTeachers((prev) => prev.map((t) => (t._id === id ? { ...t, ...res.data.data } : t)));
      }
    } catch (err) {
      console.error("Update teacher failed:", err);
    }
  };

  const deleteTeacher = async (id) => {
    try {
      await API.delete(`/users/delete-user/${id}`);
      setTeachers((prev) => prev.filter((t) => (t._id || t.id) !== id));
    } catch (err) {
      console.error("Delete teacher failed:", err);
    }
  };

  // --- STUDENT PROXIES ---
  const addStudent = async (batchId, studentPayload) => {
    try {
      // The old form had classLevel, course. New backend just takes basic details
      // If we enroll to batch, we must hit batch API later, but first create user:
      const payload = {
        ...studentPayload,
        role: "student"
      };

      const res = await API.post("/users/add-member", payload);
      if (res.data.status === "success") {
        const newStudent = res.data.data;
        setStudents((prev) => [newStudent, ...prev]);

        // Automatically enroll into batch if batchId provided
        if (batchId) {
          await API.post("/batches/enroll", { batchId, studentId: newStudent._id });
        }

        return { generatedId: newStudent.email, password: payload.password };
      }
    } catch (err) {
      console.error("Add student failed:", err);
      throw err;
    }
  };

  const updateStudent = async (id, studentPayload) => {
    try {
      const res = await API.patch(`/users/admin-update/${id}`, studentPayload);
      if (res.data.status === "success") {
        setStudents((prev) => prev.map((s) => (s._id === id ? { ...s, ...res.data.data } : s)));
      }
    } catch (err) {
      console.error("Update student failed:", err);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await API.delete(`/users/delete-user/${id}`);
      setStudents((prev) => prev.filter((s) => (s._id || s.id) !== id));
    } catch (err) {
      console.error("Delete student failed:", err);
    }
  };

  return (
    <UserContext.Provider
      value={{
        teachers,
        students,
        loading,
        fetchUsers,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        addStudent,
        updateStudent,
        deleteStudent,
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
