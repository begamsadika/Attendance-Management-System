import { LayoutDashboard, Users, GraduationCap, BookOpen, FileText, Settings, Bell, Activity } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { TopBar } from '../components/TopBar';
import { StatCard } from '../components/StatCard';
import { BarChart } from '../components/BarChart';
import { LineChart } from '../components/LineChart';
import { PieChart } from '../components/PieChart';
import { mockAdminUser, systemStats, departmentAttendance, engagementData } from '../data/mockData';

interface AdminDashboardProps {
  onLogout: () => void;
}

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, active: true },
    { label: 'Users', icon: Users },
    { label: 'Students', icon: GraduationCap },
    { label: 'Lecturers', icon: Users },
    { label: 'Attendance Records', icon: FileText },
    { label: 'AI Reports', icon: Activity },
    { label: 'System Settings', icon: Settings },
  ];

  const alerts = [
    { type: 'warning', message: 'Low attendance detected in CS401 - AI Fundamentals', time: '10 min ago' },
    { type: 'danger', message: '15 students flagged as at-risk across all departments', time: '1 hour ago' },
    { type: 'info', message: 'New engagement analytics report generated', time: '2 hours ago' },
  ];

  const departmentData = [
    { label: 'Computer Science', value: 450, color: '#3b82f6' },
    { label: 'Engineering', value: 320, color: '#10b981' },
    { label: 'Business', value: 280, color: '#f59e0b' },
    { label: 'Sciences', value: 197, color: '#ef4444' },
  ];

  const recentActivity = [
    { user: 'Dr. James Anderson', action: 'Updated attendance for CS201', time: '5 min ago' },
    { user: 'Prof. Sarah Johnson', action: 'Generated student report', time: '15 min ago' },
    { user: 'System', action: 'AI analysis completed for all courses', time: '30 min ago' },
    { user: 'Emma Wilson', action: 'Viewed engagement metrics', time: '45 min ago' },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <pattern id="admin-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              <polygon points="100,20 180,80 180,140 100,180 20,140 20,80" fill="#6b7280" />
              <circle cx="100" cy="100" r="15" fill="#6b7280" />
              <path d="M 100 85 L 100 115" stroke="#6b7280" strokeWidth="2" />
              <path d="M 85 100 L 115 100" stroke="#6b7280" strokeWidth="2" />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill="url(#admin-pattern)" />
        </svg>
      </div>
      <Sidebar items={menuItems} onLogout={onLogout} />

      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <TopBar user={mockAdminUser} title="Admin Dashboard" />

        <div className="flex-1 overflow-y-auto p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Students"
              value={systemStats.totalStudents.toLocaleString()}
              icon={GraduationCap}
              trend="12% vs last semester"
              trendUp={true}
              color="blue"
            />
            <StatCard
              title="Total Lecturers"
              value={systemStats.totalLecturers}
              icon={Users}
              trend="5% vs last semester"
              trendUp={true}
              color="green"
            />
            <StatCard
              title="Total Courses"
              value={systemStats.totalCourses}
              icon={BookOpen}
              color="orange"
            />
            <StatCard
              title="Avg Attendance"
              value={`${systemStats.averageAttendance}%`}
              icon={Activity}
              trend="2% vs last month"
              trendUp={true}
              color="blue"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">System-wide Attendance Trends</h3>
              <LineChart
                data={engagementData.map(d => ({
                  label: new Date(d.date).getDate().toString(),
                  value: d.score
                }))}
                height={240}
                color="#3b82f6"
              />
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Students by Department</h3>
              <PieChart data={departmentData} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Department-wise Attendance</h3>
              <BarChart
                data={departmentAttendance.map(d => ({
                  label: d.department.split(' ')[0],
                  value: d.attendance
                }))}
                height={220}
                color="#10b981"
              />
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">AI Alerts</h3>
                <Bell className="w-5 h-5 text-gray-600" />
              </div>
              <div className="space-y-3">
                {alerts.map((alert, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-l-4 ${
                      alert.type === 'danger' ? 'bg-red-50 border-red-500' :
                      alert.type === 'warning' ? 'bg-orange-50 border-orange-500' :
                      'bg-blue-50 border-blue-500'
                    }`}
                  >
                    <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                    <p className="text-xs text-gray-600 mt-1">{alert.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Engagement Performance</h3>
              <div className="space-y-4">
                {departmentAttendance.map((dept, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">{dept.department}</span>
                      <span className="text-sm text-gray-600">{dept.attendance}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          dept.attendance >= 90 ? 'bg-green-500' :
                          dept.attendance >= 85 ? 'bg-blue-500' :
                          'bg-orange-500'
                        }`}
                        style={{ width: `${dept.attendance}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity Logs</h3>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                      <p className="text-sm text-gray-600">{activity.action}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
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
