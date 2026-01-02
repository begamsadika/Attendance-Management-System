import { useState } from 'react';
import { Bell, User, LogOut } from 'lucide-react';
import { User as UserType } from '../types';

interface TopBarProps {
  user: UserType;
  title: string;
  onLogout?: () => void;
}

export function TopBar({ user, title, onLogout }: TopBarProps) {
  const [showLogoutMenu, setShowLogoutMenu] = useState(false);

  const handleLogout = () => {
    const confirmed = window.confirm('Are you sure you want to logout?');
    if (confirmed && onLogout) {
      setShowLogoutMenu(false);
      onLogout();
    }
  };

  return (
    <div className="w-full bg-white border-b border-gray-200">
      {/* 🔽 Added horizontal padding here */}
      <div className="flex items-center justify-between pl-8 pr-10 py-4">
        
        {/* Left side */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <p className="text-sm text-gray-600 mt-1">
            Welcome back, {user.name}
          </p>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Notification */}
          <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setShowLogoutMenu(!showLogoutMenu)}
              className="flex items-center gap-3 px-3 py-2 border-l border-gray-200 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {user.name}
                </p>
                <p className="text-xs text-gray-600 capitalize">
                  {user.role}
                </p>
              </div>

              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </button>

            {/* Logout Dropdown */}
            {showLogoutMenu && onLogout && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-900 hover:bg-red-50 transition-colors rounded-lg"
                >
                  <LogOut className="w-4 h-4 text-red-600" />
                  <span className="text-sm font-medium">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
