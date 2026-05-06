import { createContext, useContext, useState, useCallback } from "react";
import API from "@/components/api/axios";

const AnnouncementContext = createContext(null);

export const AnnouncementProvider = ({ children }) => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. Fetch announcements
  const fetchAnnouncements = useCallback(async (batchId = null) => {
    try {
      setLoading(true);
      const url = batchId ? `/notices/my-notices?batchId=${batchId}` : `/notices/my-notices`;
      const res = await API.get(url);
      if (res.data.status === 'success') {
        const mapped = res.data.data.map(a => ({
          ...a,
          id: a._id,
          createdAt: new Date(a.createdAt).toISOString().split('T')[0],
          priority: "Normal" // You can enhance schema to support priority
        }));
        setAnnouncements(mapped);
      }
    } catch (err) {
      console.error("Failed to fetch announcements:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. Create Announcement
  const addAnnouncement = async (announcementPayload) => {
    try {
      setLoading(true);
      const res = await API.post("/notices/create", {
        title: announcementPayload.title,
        content: announcementPayload.message,
        targetBatch: announcementPayload.batchId || null
      });
      if (res.data.status === 'success') {
        fetchAnnouncements();
        return res.data.data;
      }
    } catch (err) {
      console.error("Failed to create announcement:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 3. Update Announcement
  const updateAnnouncement = async (id, updatedData) => {
    try {
      setLoading(true);
      const res = await API.patch(`/notices/update/${id}`, updatedData);
      if (res.data.status === 'success') {
        fetchAnnouncements();
      }
    } catch (err) {
      console.error("Failed to update announcement:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // 4. Delete Announcement
  const deleteAnnouncement = async (id) => {
    try {
      setLoading(true);
      const res = await API.delete(`/notices/delete/${id}`);
      if (res.data.status === 'success' || res.status === 204) {
        setAnnouncements(prev => prev.filter(a => a.id !== id));
      }
    } catch (err) {
      console.error("Failed to delete announcement:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnnouncementContext.Provider
      value={{
        announcements,
        loading,
        fetchAnnouncements,
        addAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
      }}
    >
      {children}
    </AnnouncementContext.Provider>
  );
};

export const useAnnouncements = () => {
  const context = useContext(AnnouncementContext);
  if (!context) {
    throw new Error("useAnnouncements must be used within an AnnouncementProvider");
  }
  return context;
};
