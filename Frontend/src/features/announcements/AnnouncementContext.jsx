import { createContext, useContext, useState, useEffect } from "react";

const AnnouncementContext = createContext();

export const AnnouncementProvider = ({ children }) => {
  const [announcements, setAnnouncements] = useState(() => {
    const saved = localStorage.getItem("classmate_announcements");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "ANN-001",
        title: "Winter Break Schedule",
        message: "Classes will be suspended from December 22 to January 5. All students are expected to complete pending assignments before the break.",
        class: "",
        course: "",
        batchId: "",
        createdAt: "2025-12-10",
        priority: "Urgent",
      },
      {
        id: "ANN-002",
        title: "Annual Sports Day",
        message: "Registration for the annual sports day is open. Please register within the deadline.",
        class: "",
        course: "",
        batchId: "",
        createdAt: "2025-12-08",
        priority: "Normal",
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("classmate_announcements", JSON.stringify(announcements));
  }, [announcements]);

  const addAnnouncement = (announcement) => {
    const newAnnouncement = {
      ...announcement,
      id: `ANN-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    // Pretend the newest are at the top
    setAnnouncements((prev) => [newAnnouncement, ...prev]);
  };

  const updateAnnouncement = (id, updatedData) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updatedData } : a))
    );
  };

  const deleteAnnouncement = (id) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <AnnouncementContext.Provider
      value={{
        announcements,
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
