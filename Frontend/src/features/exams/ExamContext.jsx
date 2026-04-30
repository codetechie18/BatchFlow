import { createContext, useContext, useState, useEffect } from "react";

const ExamContext = createContext();

export const ExamProvider = ({ children }) => {
  const [exams, setExams] = useState(() => {
    const saved = localStorage.getItem("classmate_exams");
    if (saved) return JSON.parse(saved);
    
    // Initial dummy data to populate the UI if empty
    return [
      {
        id: "EXM-001",
        examName: "Mathematics Final",
        subject: "Math",
        class: "12",
        course: "JEE",
        batchId: "B1",
        date: "2025-12-15",
        time: "09:00",
        duration: "3 hrs",
        totalMarks: "100",
        description: "Covers entire calculus syllabus.",
      },
      {
        id: "EXM-002",
        examName: "Physics Midterm",
        subject: "Physics",
        class: "11",
        course: "NEET",
        batchId: "B2",
        date: "2025-12-18",
        time: "10:00",
        duration: "2 hrs",
        totalMarks: "80",
        description: "Mechanics and thermodynamics.",
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("classmate_exams", JSON.stringify(exams));
  }, [exams]);

  const addExam = (exam) => {
    const newExam = {
      ...exam,
      id: `EXM-${Date.now().toString().slice(-6)}`,
    };
    setExams((prev) => [...prev, newExam]);
    return newExam;
  };

  const updateExam = (id, updatedData) => {
    setExams((prev) =>
      prev.map((exam) => (exam.id === id ? { ...exam, ...updatedData } : exam))
    );
  };

  const deleteExam = (id) => {
    setExams((prev) => prev.filter((exam) => exam.id !== id));
  };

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
        addExam,
        updateExam,
        deleteExam,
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
