import { createContext, useContext, useState, useCallback } from "react";
import API from "@/components/api/axios";

const FeeContext = createContext(null);

export function FeeProvider({ children }) {
  const [loading, setLoading] = useState(false);

  // 1. Admin/Teacher gets all fees
  const getAllFees = useCallback(async () => {
    try {
      setLoading(true);
      const res = await API.get("/fees/all");
      return res.data.data || [];
    } catch (err) {
      console.error("Failed to fetch all fees:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. Student gets their own fees
  const getStudentFees = useCallback(async () => {
    try {
      setLoading(true);
      const res = await API.get("/fees/my-status");
      return res.data.data || [];
    } catch (err) {
      console.error("Failed to fetch student fees:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // 3. Add fee record
  const addFeeRecord = async (studentId, amount, month) => {
    try {
      setLoading(true);
      const res = await API.post("/fees/add", { studentId, amount, month });
      return res.data.status === "success";
    } catch (err) {
      console.error("Failed to add fee:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 4. Mark as paid
  const markAsPaid = async (feeId) => {
    try {
      setLoading(true);
      const res = await API.patch(`/fees/mark-paid/${feeId}`);
      return res.data.status === "success";
    } catch (err) {
      console.error("Failed to mark fee as paid:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 5. Update amount
  const updateFeeAmount = async (feeId, payload) => {
    try {
      setLoading(true);
      const res = await API.patch(`/fees/update-fee/${feeId}`, payload);
      return res.data.status === "success";
    } catch (err) {
      console.error("Failed to update fee:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 6. Delete record
  const deleteFeeRecord = async (feeId) => {
    try {
      setLoading(true);
      const res = await API.delete(`/fees/delete-fee/${feeId}`);
      return res.data.status === "success" || res.status === 204;
    } catch (err) {
      console.error("Failed to delete fee:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeeContext.Provider
      value={{
        loading,
        getAllFees,
        getStudentFees,
        addFeeRecord,
        markAsPaid,
        updateFeeAmount,
        deleteFeeRecord,
      }}
    >
      {children}
    </FeeContext.Provider>
  );
}

export const useFees = () => useContext(FeeContext);
