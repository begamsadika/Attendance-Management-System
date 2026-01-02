import { GraduationCap } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-200">
      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
        <GraduationCap className="w-8 h-8 text-white" />
      </div>
      <div>
        <h2 className="text-sm font-bold text-gray-900">AI Attendance</h2>
        <p className="text-xs text-gray-600">System</p>
      </div>
    </div>
  );
}
