import axios from 'axios'

// Mock API instance
const api = axios.create({
  baseURL: 'https://api.classmate.local/v1',
  timeout: 10000,
})

// Mock data for students
export const mockStudents = [
  { id: '1', name: 'John Doe', email: 'john@example.com', course: 'Mathematics', attendance: 92, fees: 'Paid', documents: 3 },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', course: 'Physics', attendance: 85, fees: 'Pending', documents: 2 },
  { id: '3', name: 'Bob Wilson', email: 'bob@example.com', course: 'Chemistry', attendance: 78, fees: 'Paid', documents: 4 },
  { id: '4', name: 'Alice Brown', email: 'alice@example.com', course: 'Biology', attendance: 95, fees: 'Paid', documents: 5 },
  { id: '5', name: 'Charlie Davis', email: 'charlie@example.com', course: 'English', attendance: 88, fees: 'Partial', documents: 3 },
]

// Mock attendance data
export const mockAttendance = [
  { id: '1', date: '2024-01-15', present: 24, absent: 6, total: 30 },
  { id: '2', date: '2024-01-16', present: 27, absent: 3, total: 30 },
  { id: '3', date: '2024-01-17', present: 25, absent: 5, total: 30 },
  { id: '4', date: '2024-01-18', present: 28, absent: 2, total: 30 },
  { id: '5', date: '2024-01-19', present: 26, absent: 4, total: 30 },
]

// Mock fees data
export const mockFees = [
  { id: '1', studentName: 'John Doe', amount: 5000, status: 'Paid', dueDate: '2024-01-31', paidDate: '2024-01-20' },
  { id: '2', studentName: 'Jane Smith', amount: 5000, status: 'Pending', dueDate: '2024-01-31', paidDate: null },
  { id: '3', studentName: 'Bob Wilson', amount: 5000, status: 'Paid', dueDate: '2024-01-31', paidDate: '2024-01-15' },
  { id: '4', studentName: 'Alice Brown', amount: 5000, status: 'Paid', dueDate: '2024-01-31', paidDate: '2024-01-10' },
  { id: '5', studentName: 'Charlie Davis', amount: 5000, status: 'Partial', dueDate: '2024-01-31', paidDate: '2024-01-25' },
]

// Mock announcements
export const mockAnnouncements = [
  { id: '1', title: 'Mid-term Exams', content: 'Mid-term exams will be held from Feb 1st to Feb 10th', date: '2024-01-15', author: 'Admin' },
  { id: '2', title: 'Holiday Notice', content: 'School will be closed for Republic Day', date: '2024-01-20', author: 'Admin' },
  { id: '3', title: 'Sports Day', content: 'Annual sports day on March 15th', date: '2024-01-18', author: 'Sports Dept' },
]

// Mock exams data
export const mockExams = [
  { id: '1', subject: 'Mathematics', date: '2024-02-01', totalMarks: 100, duration: '3 hours' },
  { id: '2', subject: 'Physics', date: '2024-02-03', totalMarks: 100, duration: '3 hours' },
  { id: '3', subject: 'Chemistry', date: '2024-02-05', totalMarks: 100, duration: '3 hours' },
  { id: '4', subject: 'Biology', date: '2024-02-07', totalMarks: 100, duration: '3 hours' },
]

// Mock results data
export const mockResults = [
  { id: '1', subject: 'Mathematics', marks: 92, totalMarks: 100, grade: 'A+' },
  { id: '2', subject: 'Physics', marks: 85, totalMarks: 100, grade: 'A' },
  { id: '3', subject: 'Chemistry', marks: 78, totalMarks: 100, grade: 'B+' },
  { id: '4', subject: 'Biology', marks: 88, totalMarks: 100, grade: 'A' },
]

// Mock documents data
export const mockDocuments = [
  { id: '1', name: 'Admission Form', uploadDate: '2023-12-01', type: 'PDF' },
  { id: '2', name: 'Student ID', uploadDate: '2023-12-05', type: 'JPG' },
  { id: '3', name: 'Parent Details', uploadDate: '2023-12-10', type: 'PDF' },
]

// API Methods (Mock)
export const getStudents = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockStudents), 500)
  })
}

export const getAttendance = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockAttendance), 500)
  })
}

export const getFees = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockFees), 500)
  })
}

export const getAnnouncements = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockAnnouncements), 500)
  })
}

export const getExams = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockExams), 500)
  })
}

export const getResults = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockResults), 500)
  })
}

export const getDocuments = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockDocuments), 500)
  })
}

export const updateStudent = async (id, data) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id, ...data }), 300)
  })
}

export const deleteStudent = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 300)
  })
}

export const markAttendance = async (studentId, status) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ studentId, status, timestamp: new Date() }), 300)
  })
}

export default api
