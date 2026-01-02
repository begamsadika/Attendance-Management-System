export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'lecturer' | 'admin';
  avatar?: string;
  department?: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  courseName: string;
  courseCode: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  schedule: string;
  instructor?: string;
  attendanceRate?: number;
}

export interface EngagementMetric {
  date: string;
  score: number;
}

export interface StudentEngagement {
  studentId: string;
  studentName: string;
  engagementScore: number;
  attendanceRate: number;
  participationLevel: 'high' | 'medium' | 'low';
  atRisk: boolean;
}

export interface ClassSession {
  id: string;
  courseName: string;
  courseCode: string;
  date: string;
  time: string;
  attendanceRate: number;
}

export interface SystemStats {
  totalStudents: number;
  totalLecturers: number;
  totalCourses: number;
  averageAttendance: number;
  averageEngagement: number;
}
