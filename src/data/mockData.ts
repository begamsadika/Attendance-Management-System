import { User, AttendanceRecord, Course, EngagementMetric, StudentEngagement, ClassSession, SystemStats } from '../types';

export const mockStudentUser: User = {
  id: '1',
  name: 'Emma Wilson',
  email: 'emma.wilson@university.edu',
  role: 'student',
  department: 'Computer Science'
};

export const mockLecturerUser: User = {
  id: '2',
  name: 'Dr. James Anderson',
  email: 'j.anderson@university.edu',
  role: 'lecturer',
  department: 'Computer Science'
};

export const mockAdminUser: User = {
  id: '3',
  name: 'Sarah Mitchell',
  email: 's.mitchell@university.edu',
  role: 'admin'
};

export const studentAttendanceRecords: AttendanceRecord[] = [
  { id: '1', date: '2025-12-29', status: 'present', courseName: 'Data Structures', courseCode: 'CS201' },
  { id: '2', date: '2025-12-28', status: 'present', courseName: 'Algorithms', courseCode: 'CS301' },
  { id: '3', date: '2025-12-27', status: 'late', courseName: 'Database Systems', courseCode: 'CS202' },
  { id: '4', date: '2025-12-26', status: 'present', courseName: 'Web Development', courseCode: 'CS305' },
  { id: '5', date: '2025-12-25', status: 'absent', courseName: 'AI Fundamentals', courseCode: 'CS401' },
];

export const studentCourses: Course[] = [
  { id: '1', name: 'Data Structures', code: 'CS201', schedule: 'Mon, Wed 9:00 AM', instructor: 'Dr. Anderson', attendanceRate: 92 },
  { id: '2', name: 'Algorithms', code: 'CS301', schedule: 'Tue, Thu 10:30 AM', instructor: 'Dr. Smith', attendanceRate: 88 },
  { id: '3', name: 'Database Systems', code: 'CS202', schedule: 'Mon, Wed 2:00 PM', instructor: 'Prof. Johnson', attendanceRate: 85 },
  { id: '4', name: 'Web Development', code: 'CS305', schedule: 'Fri 1:00 PM', instructor: 'Dr. Brown', attendanceRate: 95 },
  { id: '5', name: 'AI Fundamentals', code: 'CS401', schedule: 'Tue, Thu 3:30 PM', instructor: 'Prof. Davis', attendanceRate: 78 },
];

export const weeklyAttendance = [
  { day: 'Mon', present: 4, absent: 0 },
  { day: 'Tue', present: 3, absent: 1 },
  { day: 'Wed', present: 4, absent: 0 },
  { day: 'Thu', present: 3, absent: 1 },
  { day: 'Fri', present: 2, absent: 0 },
];

export const engagementData: EngagementMetric[] = [
  { date: '2025-12-23', score: 78 },
  { date: '2025-12-24', score: 82 },
  { date: '2025-12-25', score: 75 },
  { date: '2025-12-26', score: 88 },
  { date: '2025-12-27', score: 85 },
  { date: '2025-12-28', score: 90 },
  { date: '2025-12-29', score: 87 },
];

export const studentsEngagement: StudentEngagement[] = [
  { studentId: '101', studentName: 'John Smith', engagementScore: 45, attendanceRate: 62, participationLevel: 'low', atRisk: true },
  { studentId: '102', studentName: 'Sarah Johnson', engagementScore: 92, attendanceRate: 96, participationLevel: 'high', atRisk: false },
  { studentId: '103', studentName: 'Michael Brown', engagementScore: 88, attendanceRate: 90, participationLevel: 'high', atRisk: false },
  { studentId: '104', studentName: 'Emily Davis', engagementScore: 58, attendanceRate: 70, participationLevel: 'low', atRisk: true },
  { studentId: '105', studentName: 'David Wilson', engagementScore: 75, attendanceRate: 82, participationLevel: 'medium', atRisk: false },
];

export const classSessions: ClassSession[] = [
  { id: '1', courseName: 'Data Structures', courseCode: 'CS201', date: '2025-12-29', time: '9:00 AM', attendanceRate: 92 },
  { id: '2', courseName: 'Algorithms', courseCode: 'CS301', date: '2025-12-29', time: '10:30 AM', attendanceRate: 88 },
  { id: '3', courseName: 'Database Systems', courseCode: 'CS202', date: '2025-12-28', time: '2:00 PM', attendanceRate: 85 },
  { id: '4', courseName: 'Web Development', courseCode: 'CS305', date: '2025-12-27', time: '1:00 PM', attendanceRate: 95 },
];

export const systemStats: SystemStats = {
  totalStudents: 1247,
  totalLecturers: 89,
  totalCourses: 156,
  averageAttendance: 87.5,
  averageEngagement: 82.3,
};

export const departmentAttendance = [
  { department: 'Computer Science', attendance: 89 },
  { department: 'Engineering', attendance: 85 },
  { department: 'Business', attendance: 91 },
  { department: 'Arts', attendance: 83 },
  { department: 'Sciences', attendance: 88 },
];
