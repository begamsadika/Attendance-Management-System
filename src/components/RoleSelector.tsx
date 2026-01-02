import { GraduationCap, Users, Shield, ArrowLeft } from 'lucide-react';

interface RoleSelectorProps {
  onSelectRole: (role: 'student' | 'lecturer' | 'admin') => void;
  onBack: () => void;
}

export function RoleSelector({ onSelectRole, onBack }: RoleSelectorProps) {
  const roles = [
    {
      type: 'student' as const,
      title: 'Student Dashboard',
      description: 'View your attendance, engagement scores, and course information',
      icon: GraduationCap,
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700',
    },
    {
      type: 'lecturer' as const,
      title: 'Lecturer Dashboard',
      description: 'Monitor class attendance and student engagement analytics',
      icon: Users,
      color: 'from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700',
    },
    {
      type: 'admin' as const,
      title: 'Admin Dashboard',
      description: 'Manage system-wide settings, users, and view comprehensive reports',
      icon: Shield,
      color: 'from-gray-700 to-gray-800',
      hoverColor: 'hover:from-gray-800 hover:to-gray-900',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-8">
      <button
        onClick={onBack}
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>
      <div className="max-w-6xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI-Powered Student Attendance & Engagement System
          </h1>
          <p className="text-lg text-gray-600">
            Select your role to access the dashboard
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <button
                key={role.type}
                onClick={() => onSelectRole(role.type)}
                className="group bg-white rounded-2xl shadow-lg p-8 border-2 border-transparent hover:border-blue-500 transition-all hover:shadow-xl transform hover:-translate-y-1"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${role.color} ${role.hoverColor} rounded-xl flex items-center justify-center mb-6 mx-auto transition-all group-hover:scale-110`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{role.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{role.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            Powered by Advanced AI Analytics for Enhanced Educational Insights
          </p>
        </div>
      </div>
    </div>
  );
}
