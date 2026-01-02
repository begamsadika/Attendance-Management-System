import { LayoutDashboard, Users, TrendingUp, FileText, AlertTriangle, Settings } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { TopBar } from '../components/TopBar';
import { StatCard } from '../components/StatCard';
import { BarChart } from '../components/BarChart';
import { HeatMap } from '../components/HeatMap';
import { mockLecturerUser, studentsEngagement, classSessions } from '../data/mockData';

interface LecturerDashboardProps {
  onLogout: () => void;
}

export function LecturerDashboard({ onLogout }: LecturerDashboardProps) {
  const totalStudents = studentsEngagement.length;
  const atRiskStudents = studentsEngagement.filter(s => s.atRisk).length;
  const averageEngagement = Math.round(
    studentsEngagement.reduce((sum, s) => sum + s.engagementScore, 0) / totalStudents
  );
  const averageAttendance = Math.round(
    studentsEngagement.reduce((sum, s) => sum + s.attendanceRate, 0) / totalStudents
  );

  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, active: true },
    { label: 'Class Attendance', icon: Users },
    { label: 'Student Engagement', icon: TrendingUp },
    { label: 'Reports', icon: FileText },
    { label: 'Alerts', icon: AlertTriangle },
    { label: 'Settings', icon: Settings },
  ];

  const participationData = [
    { label: 'CS201', value: 92 },
    { label: 'CS301', value: 88 },
    { label: 'CS202', value: 85 },
    { label: 'CS305', value: 95 },
    { label: 'CS401', value: 78 },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-green-50 via-white to-green-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <pattern id="class-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              <rect x="40" y="40" width="120" height="120" fill="#10b981" />
              <circle cx="60" cy="60" r="8" fill="#10b981" />
              <circle cx="140" cy="60" r="8" fill="#10b981" />
              <circle cx="60" cy="140" r="8" fill="#10b981" />
              <circle cx="140" cy="140" r="8" fill="#10b981" />
              <path d="M 70 100 L 130 100" stroke="#10b981" strokeWidth="2" />
              <path d="M 100 70 L 100 130" stroke="#10b981" strokeWidth="2" />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill="url(#class-pattern)" />
        </svg>
      </div>
      <Sidebar items={menuItems} onLogout={onLogout} />

      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <TopBar user={mockLecturerUser} title="Lecturer Dashboard" />

        <div className="flex-1 overflow-y-auto p-8 bg-gradient-to-b from-transparent via-green-50/30 to-transparent">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Students"
              value={totalStudents}
              icon={Users}
              color="blue"
            />
            <StatCard
              title="Avg Attendance"
              value={`${averageAttendance}%`}
              icon={TrendingUp}
              trend="3% vs last month"
              trendUp={true}
              color="green"
            />
            <StatCard
              title="Avg Engagement"
              value={`${averageEngagement}%`}
              icon={TrendingUp}
              color="blue"
            />
            <StatCard
              title="At-Risk Students"
              value={atRiskStudents}
              icon={AlertTriangle}
              color="red"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Class-wise Attendance</h3>
              <BarChart
                data={classSessions.map(session => ({
                  label: session.courseCode,
                  value: session.attendanceRate
                }))}
                height={220}
                color="#3b82f6"
              />
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Student Participation Heatmap</h3>
              <HeatMap data={participationData} />
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-600">Low</span>
                <div className="flex gap-1">
                  <div className="w-6 h-3 bg-red-400 rounded"></div>
                  <div className="w-6 h-3 bg-orange-400 rounded"></div>
                  <div className="w-6 h-3 bg-yellow-400 rounded"></div>
                  <div className="w-6 h-3 bg-green-400 rounded"></div>
                  <div className="w-6 h-3 bg-green-500 rounded"></div>
                </div>
                <span className="text-xs text-gray-600">High</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">At-Risk Students</h3>
                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                  {atRiskStudents} Students
                </span>
              </div>
              <div className="space-y-3">
                {studentsEngagement.filter(s => s.atRisk).map(student => (
                  <div key={student.studentId} className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{student.studentName}</p>
                      <p className="text-sm text-gray-600">ID: {student.studentId}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-red-600">
                        {student.engagementScore}% Engagement
                      </p>
                      <p className="text-xs text-gray-600">
                        {student.attendanceRate}% Attendance
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Engagement Analytics</h3>
              <div className="space-y-4">
                {studentsEngagement.map(student => (
                  <div key={student.studentId} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">{student.studentName}</span>
                      <span className="text-sm text-gray-600">{student.engagementScore}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          student.engagementScore >= 80 ? 'bg-green-500' :
                          student.engagementScore >= 60 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${student.engagementScore}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Sessions</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Course</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Time</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Attendance</th>
                  </tr>
                </thead>
                <tbody>
                  {classSessions.map(session => (
                    <tr key={session.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-900">{session.courseName}</p>
                          <p className="text-sm text-gray-600">{session.courseCode}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(session.date).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{session.time}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                            <div
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${session.attendanceRate}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900">
                            {session.attendanceRate}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
