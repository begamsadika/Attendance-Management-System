import { useEffect, useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { RoleSelector } from './components/RoleSelector';
import { StudentDashboard } from './dashboards/StudentDashboard';
import { LecturerDashboard } from './dashboards/LecturerDashboard';
import { AdminDashboard } from './dashboards/AdminDashboard';

type AppState = 'landing' | 'login' | 'roleSelect' | 'dashboard';

function App() {
    const [appState, setAppState] = useState<AppState>(() => {
    const savedAppState = localStorage.getItem('appState');
    const initialAppState = savedAppState ? (savedAppState as AppState) : 'landing';
    console.log('Initial appState:', initialAppState);
    return initialAppState;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const savedIsLoggedIn = localStorage.getItem('isLoggedIn');
    const initialIsLoggedIn = savedIsLoggedIn ? JSON.parse(savedIsLoggedIn) : false;
    console.log('Initial isLoggedIn:', initialIsLoggedIn);
    return initialIsLoggedIn;
  });
  const [selectedRole, setSelectedRole] = useState<'student' | 'lecturer' | 'admin' | null>(() => {
    const savedSelectedRole = localStorage.getItem('selectedRole');
    let initialSelectedRole: 'student' | 'lecturer' | 'admin' | null = null;
    if (savedSelectedRole === 'student' || savedSelectedRole === 'lecturer' || savedSelectedRole === 'admin') {
      initialSelectedRole = savedSelectedRole;
    }
    console.log('Initial selectedRole:', initialSelectedRole);
    return initialSelectedRole;
  });

  const [loginInitialRole, setLoginInitialRole] = useState<'student' | 'lecturer' | 'admin' | null>(null);

  useEffect(() => {
    console.log('appState changed:', appState);
    localStorage.setItem('appState', appState);
  }, [appState]);

  useEffect(() => {
    console.log('isLoggedIn changed:', isLoggedIn);
    localStorage.setItem('isLoggedIn', JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    console.log('selectedRole changed:', selectedRole);
    if (selectedRole) {
      localStorage.setItem('selectedRole', selectedRole);
    } else {
      localStorage.removeItem('selectedRole');
    }
  }, [selectedRole]);

  const handleGetStarted = (role?: 'student' | 'lecturer' | 'admin') => {
    setLoginInitialRole(role ?? null);
    setAppState('login');
  };

  const handleBackFromLogin = () => {
    setAppState('landing');
    setLoginInitialRole(null);
  };

  const handleLogin = (role: 'student' | 'lecturer' | 'admin') => {
    console.log('handleLogin called with role:', role);
    setIsLoggedIn(true);
    setSelectedRole(role);
    setAppState('dashboard');
  };

  const handleBackFromRoleSelect = () => {
    setAppState('login');
  };

  const handleSelectRole = (role: 'student' | 'lecturer' | 'admin') => {
    setSelectedRole(role);
    setAppState('dashboard');
  };

  const handleLogout = () => {
    setAppState('landing');
    setIsLoggedIn(false);
    setSelectedRole(null);
  };

  if (appState === 'landing') {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  if (appState === 'login') {
    return <LoginPage onLogin={handleLogin} onBack={handleBackFromLogin} initialRole={loginInitialRole ?? undefined} />;
  }

  if (appState === 'roleSelect') {
    return <RoleSelector onSelectRole={handleSelectRole} onBack={handleBackFromRoleSelect} />;
  }

  console.log('Rendering app. Current state:', { appState, isLoggedIn, selectedRole });

  return (
    <>
      {selectedRole === 'student' && <StudentDashboard onLogout={handleLogout} />}
      {selectedRole === 'lecturer' && <LecturerDashboard onLogout={handleLogout} />}
      {selectedRole === 'admin' && <AdminDashboard onLogout={handleLogout} />}
    </>
  );
}

export default App;
