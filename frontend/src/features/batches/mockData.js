export const CLASS_OPTIONS = ["11", "12"];
export const COURSE_OPTIONS = ["JEE", "NEET"];
export const FEE_STATUS_OPTIONS = ["Paid", "Pending"];
export const ATTENDANCE_OPTIONS = [
  { value: "all", label: "All Attendance" },
  { value: "<75", label: "< 75%" },
  { value: ">75", label: "> 75%" },
];

export const initialBatches = [
  {
    id: "B-2526JEE12M01",
    name: "Morning Star",
    classLevel: "12",
    course: "JEE",
    timing: "08:00 AM - 10:00 AM",
    description: "Intensive morning batch for class 12 JEE aspirants.",
  },
  {
    id: "B-2526NEET11E01",
    name: "Evening Bloom",
    classLevel: "11",
    course: "NEET",
    timing: "04:30 PM - 06:30 PM",
    description: "Evening batch focused on biology fundamentals.",
  },
  {
    id: "B-2526JEE11W01",
    name: "Weekend Ignite",
    classLevel: "11",
    course: "JEE",
    timing: "09:00 AM - 01:00 PM",
    description: "Weekend only batch covering the entire syllabus.",
  },
];

export const initialStudents = [
  {
    id: "2526JEE12A001",
    name: "Aisha Sharma",
    batchId: "B-2526JEE12M01",
    classLevel: "12",
    course: "JEE",
    role: "student",
    attendance: 88,
    feesStatus: "Paid",
    password: "stu@123",
    email: "aisha@classmate.com",
  },
  {
    id: "2526JEE12A002",
    name: "Rohan Gupta",
    batchId: "B-2526JEE12M01",
    classLevel: "12",
    course: "JEE",
    role: "student",
    attendance: 65,
    feesStatus: "Pending",
    password: "stu@123",
    email: "rohan@classmate.com",
  },
  {
    id: "2526JEE12A003",
    name: "Priya Desai",
    batchId: "B-2526JEE12M01",
    classLevel: "12",
    course: "JEE",
    role: "student",
    attendance: 92,
    feesStatus: "Paid",
    password: "stu@123",
    email: "priya@classmate.com",
  },
  {
    id: "2526NEET11A001",
    name: "Dev Verma",
    batchId: "B-2526NEET11E01",
    classLevel: "11",
    course: "NEET",
    role: "student",
    attendance: 95,
    feesStatus: "Paid",
    password: "stu@123",
    email: "dev@classmate.com",
  },
  {
    id: "2526NEET11A002",
    name: "Neha Singh",
    batchId: "B-2526NEET11E01",
    classLevel: "11",
    course: "NEET",
    role: "student",
    attendance: 70,
    feesStatus: "Pending",
    password: "stu@123",
    email: "neha@classmate.com",
  },
];
