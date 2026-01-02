import { LayoutDashboard, Calendar, BookOpen, Activity, TrendingUp, Settings } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { TopBar } from '../components/TopBar';
import { StatCard } from '../components/StatCard';
import { BarChart } from '../components/BarChart';
import { LineChart } from '../components/LineChart';
import { mockStudentUser, studentAttendanceRecords, studentCourses, weeklyAttendance, engagementData } from '../data/mockData';

interface StudentDashboardProps {
  onLogout: () => void;
}

export function StudentDashboard({ onLogout }: StudentDashboardProps) {
  const presentCount = studentAttendanceRecords.filter(r => r.status === 'present').length;
  const absentCount = studentAttendanceRecords.filter(r => r.status === 'absent').length;
  const lateCount = studentAttendanceRecords.filter(r => r.status === 'late').length;
  const totalRecords = studentAttendanceRecords.length;

  const presentPercentage = Math.round((presentCount / totalRecords) * 100);
  const absentPercentage = Math.round((absentCount / totalRecords) * 100);
  const latePercentage = Math.round((lateCount / totalRecords) * 100);

  const currentEngagement = engagementData[engagementData.length - 1].score;

  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, active: true },
    { label: 'Attendance', icon: Calendar },
    { label: 'Courses', icon: BookOpen },
    { label: 'Activities', icon: Activity },
    { label: 'Performance', icon: TrendingUp },
    { label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <pattern id="attendance-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              <circle cx="100" cy="50" r="40" fill="#3b82f6" />
              <circle cx="100" cy="150" r="40" fill="#3b82f6" />
              <path d="M 100 50 L 100 150" stroke="#3b82f6" strokeWidth="2" />
              <path d="M 60 80 Q 100 110 140 80" stroke="#3b82f6" strokeWidth="2" fill="none" />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill="url(#attendance-pattern)" />
        </svg>
      </div>
      <Sidebar items={menuItems} onLogout={onLogout} />

      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <TopBar user={mockStudentUser} title="Student Dashboard" onLogout={onLogout} />

        <div className="flex-1 overflow-y-auto p-8 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
              title="Present"
              value={`${presentPercentage}%`}
              icon={Calendar}
              trend="2% vs last week"
              trendUp={true}
              color="green"
            />
            <StatCard
              title="Absent"
              value={`${absentPercentage}%`}
              icon={Calendar}
              trend="1% vs last week"
              trendUp={false}
              color="red"
            />
            <StatCard
              title="Late"
              value={`${latePercentage}%`}
              icon={Calendar}
              color="orange"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Weekly Attendance</h3>
              <BarChart
                data={weeklyAttendance.map(d => ({
                  label: d.day,
                  value: d.present,
                  maxValue: 5
                }))}
                height={220}
                color="#10b981"
              />
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">AI Engagement Score</h3>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {currentEngagement}/100
                </span>
              </div>
              <LineChart
                data={engagementData.map(d => ({
                  label: new Date(d.date).getDate().toString(),
                  value: d.score
                }))}
                height={220}
                color="#3b82f6"
              />
              <p className="text-sm text-gray-600 mt-4">
                AI-powered analysis of your class participation, assignments, and interaction patterns.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Classes</h3>
              <div className="space-y-3">
                {studentCourses.slice(0, 4).map(course => (
                  <div key={course.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div>
                      <p className="font-medium text-gray-900">{course.name}</p>
                      <p className="text-sm text-gray-600">{course.schedule}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{course.code}</p>
                      <p className="text-xs text-gray-500">{course.instructor}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
              <div className="space-y-3">
                {studentAttendanceRecords.slice(0, 5).map(record => (
                  <div key={record.id} className="flex items-center justify-between p-3 border-l-4 border-gray-200 pl-4 hover:bg-gray-50 transition-colors"
                    style={{
                      borderLeftColor: record.status === 'present' ? '#10b981' : record.status === 'late' ? '#f59e0b' : '#ef4444'
                    }}
                  >
                    <div>
                      <p className="font-medium text-gray-900">{record.courseName}</p>
                      <p className="text-sm text-gray-600">{new Date(record.date).toLocaleDateString()}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      record.status === 'present' ? 'bg-green-100 text-green-700' :
                      record.status === 'late' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
