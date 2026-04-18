import { createContext, useContext, useEffect, useState, useCallback } from "react";
import API from "../../components/api/axios";

const BatchContext = createContext(null);

export function BatchProvider({ children }) {
  const [batches, setBatches] = useState([]);
  const [allStudents, setAllStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBatches = useCallback(async () => {
    try {
      setLoading(true);
      const res = await API.get("/batches/all");
      if (res.data.status === "success" && Array.isArray(res.data.data)) {
        const mappedBatches = res.data.data.map(b => ({
          ...b,
          id: b._id,
          name: b.batchName,
          course: b.subject,
          timing: b.timing ? `${b.timing.startTime} - ${b.timing.endTime}` : "N/A",
          teacher: b.teacherId
        }));
        setBatches(mappedBatches);

        const flatStudents = [];
        res.data.data.forEach(b => {
          if (b.students) {
            b.students.forEach(s => {
              if (!flatStudents.find(existing => existing._id === s._id)) {
                flatStudents.push({ ...s, batchId: b._id });
              }
            });
          }
        });
        setAllStudents(flatStudents);
      }
    } catch (err) {
      console.error("Failed to fetch batches:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBatches(); }, [fetchBatches]);

  const createBatch = async (batchPayload) => {
    try {
      const [startTime, endTime] = (batchPayload.timing || "09:00 AM - 10:00 AM").split("-").map(s => s.trim());
      
      const payload = {
        batchName: batchPayload.name,
        subject: batchPayload.course,
        startTime,
        endTime,
        days: batchPayload.days || ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        teacherId: batchPayload.teacherId 
      };

      const res = await API.post("/batches/create", payload);
      if (res.data.status === "success") {
        const b = res.data.data;
        const newBatch = {
          ...b,
          id: b._id,
          name: b.batchName,
          course: b.subject,
          timing: b.timing ? `${b.timing.startTime} - ${b.timing.endTime}` : "N/A",
          teacher: b.teacherId
        };
        setBatches((prev) => [newBatch, ...prev]);
        return newBatch;
      }
    } catch (err) {
      throw err;
    }
  };

  const updateBatch = async (batchId, batchPayload) => {
    try {
      let startTime, endTime;
      if (batchPayload.timing && batchPayload.timing.includes("-")) {
        [startTime, endTime] = batchPayload.timing.split("-").map(s => s.trim());
      } else if (batchPayload.timing) {
        [startTime, endTime] = ["09:00 AM", "10:00 AM"];
      }
      
      const payload = {
        batchName: batchPayload.name,
        subject: batchPayload.course,
        startTime,
        endTime,
        days: batchPayload.days || ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        teacherId: batchPayload.teacherId 
      };

      const res = await API.patch(`/batches/update/${batchId}`, payload);
      if (res.data.status === "success") {
        const b = res.data.data;
        const updated = {
          ...b,
          id: b._id,
          name: b.batchName,
          course: b.subject,
          timing: b.timing ? `${b.timing.startTime} - ${b.timing.endTime}` : "N/A"
        };
        setBatches(prev => prev.map(batch => batch.id === batchId ? updated : batch));
        return updated;
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const deleteBatch = async (batchId) => {
    try {
      const res = await API.delete(`/batches/delete/${batchId}`);
      if (res.data.status === "success") {
        setBatches(prev => prev.filter(b => b.id !== batchId));
        return true;
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const addStudentToBatch = async (batchId, studentData) => {
    try {
      const res = await API.post("/batches/enroll", { batchId, studentId: studentData.studentId });
      if (res.data.status === "success") {
        fetchBatches();
        return res.data.data;
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const removeStudent = async (batchId, studentId) => {
    try {
      const res = await API.delete(`/batches/remove-student/${batchId}/${studentId}`);
      if (res.data.status === "success") {
        fetchBatches();
        return true;
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  return (
    <BatchContext.Provider value={{ batches, allStudents, loading, fetchBatches, createBatch, updateBatch, deleteBatch, addStudentToBatch, removeStudent }}>
      {children}
    </BatchContext.Provider>
  );
}

export const useBatches = () => useContext(BatchContext);