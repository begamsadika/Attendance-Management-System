import { BarChart3, TrendingUp, Zap, Moon, Sun, GraduationCap, Users, Shield } from 'lucide-react';
import { useState } from 'react';
import attendanceImg from '../Assets/images3.png';

interface LandingPageProps {
  onGetStarted: (role?: 'student' | 'lecturer' | 'admin') => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const [isDark, setIsDark] = useState(false);
  // const features = [
  //   {
  //     icon: BarChart3,
  //     title: 'Smart Analytics',
  //     description: 'Real-time attendance and engagement tracking with AI-powered insights',
  //   },
  //   {
  //     icon: TrendingUp,
  //     title: 'Performance Tracking',
  //     description: 'Monitor student progress and identify at-risk learners early',
  //   },
  //   {
  //     icon: Zap,
  //     title: 'Instant Reports',
  //     description: 'Generate comprehensive analytics and performance reports instantly',
  //   },
  // ];

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-300 ${isDark ? 'bg-gray-950' : 'bg-white'}`}>
      {/* Navigation Bar */}
      <nav className={`${isDark ? 'bg-gray-400' : 'bg-white'} w-full relative z-10 transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
          <div className="flex justify-between items-center py-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">A</span>
              </div>
              <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>AcademiAI</span>
            </div>
            <div className="flex items-center gap-8">
              <button
                onClick={() => setIsDark(!isDark)}
                className={`p-2 rounded-lg transition-all ${isDark ? 'bg-gray-800 text-yellow-400' : 'bg-gray-100 text-gray-700'}`}
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={onGetStarted}
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-2 md:px-4 py-20 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-start justify-between gap-8">
          <div className="w-full lg:w-1/2 max-w-2xl ml-2 md:ml-6">
          {/* Left Content */}
          <div className="space-y-8 text-left">
            <div>
              <h1 className={`text-3xl lg:text-5xl font-bold leading-tight mb-6 mt-12 lg:mt-20 ${isDark ? 'text-white' : 'text-gray-900'} whitespace-nowrap`}>
                AI-Powered Student Attendance & Engagement System
              </h1>
              <p className={`text-xl leading-relaxed text-justify ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Transform your educational institution with intelligent attendance tracking, 
                real-time engagement analytics, and data-driven insights to enhance student 
                success and institutional excellence.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Smart Attendance Tracking</h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Automated attendance management with real-time monitoring</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Engagement Analytics</h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Analyze student engagement patterns and participation levels</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Advanced Reporting</h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Generate comprehensive reports and insights in seconds</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={onGetStarted}
                className="px-8 py-3.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Get Started
              </button>
              <button className={`px-8 py-3.5 font-semibold rounded-lg border-2 transition-all ${isDark ? 'bg-gray-800 border-gray-700 text-white hover:bg-gray-700' : 'bg-white border-blue-200 text-blue-600 hover:bg-gray-50'}`}>
                Learn More
              </button>
            </div>
          </div>

          </div>

          {/* Right image - shows attendance/management screenshot on larger screens */}
          <div className={`hidden lg:flex lg:w-1/2 justify-center items-center px-4 ${isDark ? 'bg-gray-800/10 rounded-xl' : ''}`}>
            <img src={attendanceImg} alt="Attendance management screenshot" className="rounded-2xl shadow-2xl max-h-[420px] w-full object-cover transform translate-y-6 lg:translate-y-44" />
          </div>
        </div>
      </div>

        {/* Role Cards Section */}
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900">Explore by Role</h2>
            <p className="text-sm text-gray-600 mt-2">Choose a dashboard to view role-specific features and analytics.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all cursor-pointer" onClick={() => onGetStarted('student')}>
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <GraduationCap className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Student Dashboard</h3>
              <p className="text-gray-600">View your attendance, engagement scores, and course information</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all cursor-pointer" onClick={() => onGetStarted('lecturer')}>
              <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Lecturer Dashboard</h3>
              <p className="text-gray-600">Monitor class attendance and student engagement analytics</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all cursor-pointer" onClick={() => onGetStarted('admin')}>
              <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-gray-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Admin Dashboard</h3>
              <p className="text-gray-600">Manage system-wide settings, users, and view comprehensive reports</p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">Powered by Advanced AI Analytics for Enhanced Educational Insights</p>
          </div>
        </div>

        {/* Features Section */}
      <div className={`backdrop-blur-sm py-20 mt-20 transition-colors duration-300 ${isDark ? 'bg-gray-900/50' : 'bg-white/50'}`}>
        <div className="max-w-7xl mx-auto px-8">
          {/* <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-lg text-gray-600">Everything you need to manage student success</p>
          </div> */}

          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:translate-y-[-4px]"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div> */}
        </div>
      </div>

      {/* CTA Section */}
      {/* <div className="max-w-4xl mx-auto px-8 py-20 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Transform Education?</h2>
        <p className="text-lg text-gray-600 mb-8">
          Join institutions worldwide using AcademiAI to improve student outcomes
        </p>
        <button
          onClick={onGetStarted}
          className="px-10 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold text-lg rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Get Started Today
        </button>
      </div> */}

      {/* Footer */}
      <footer className={`py-8 mt-12 transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-900 text-white'}`}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">A</span>
              </div>
              <span className="text-xl font-bold">AcademiAI</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2025 AcademiAI. Powering educational excellence through AI innovation.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
