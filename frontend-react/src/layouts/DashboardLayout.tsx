import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { NotificationBell } from '../components/ui/NotificationBell';
import { AIChatbot } from '../components/ui/AIChatbot';
import { GlobalSearch } from '../components/ui/GlobalSearch';

interface SidebarLink {
  label: string;
  path: string;
  colorClass: string;
}

const patientLinks: SidebarLink[] = [
  { label: 'Patient Dashboard', path: '/app/patient', colorClass: 'text-blue-600 hover:bg-blue-50' },
  { label: 'Patient Profile', path: '/app/patient/1', colorClass: 'text-blue-600 hover:bg-blue-50' },
];

const doctorLinks: SidebarLink[] = [
  { label: 'Doctor Dashboard', path: '/app/doctor', colorClass: 'text-blue-600 hover:bg-blue-50' },
  { label: 'My Queue (Doctor)', path: '/app/doctor/queue', colorClass: 'text-blue-600 hover:bg-blue-50' },
  { label: 'Lab Results', path: '/app/labs', colorClass: 'text-blue-600 hover:bg-blue-50' },
];

const adminLinks: SidebarLink[] = [
  { label: 'Admin Dashboard', path: '/app/admin', colorClass: 'text-purple-600 border-purple-200 hover:bg-purple-50' },
  { label: 'Admin Analytics', path: '/app/admin/analytics', colorClass: 'text-blue-600 hover:bg-blue-50' },
  { label: 'Billing & Claims', path: '/app/billing', colorClass: 'text-blue-600 hover:bg-blue-50' },
  { label: 'Pharmacy Inventory', path: '/app/pharmacy', colorClass: 'text-blue-600 hover:bg-blue-50' },
  { label: 'AI Triage', path: '/app/emergency', colorClass: 'text-red-600 hover:bg-red-50' },
];

export const DashboardLayout = ({ children, forceRole }: { children: React.ReactNode; forceRole?: 'PATIENT' | 'DOCTOR' | 'ADMIN' }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const role = forceRole || user?.role || 'PATIENT';
  
  let links = patientLinks;
  if (role === 'DOCTOR') links = doctorLinks;
  else if (role === 'ADMIN' || role === 'SUPER_ADMIN') links = adminLinks;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      <header className="glass-panel sticky top-0 z-50 flex flex-col md:flex-row md:items-center justify-between p-4 mb-6 bg-white/80 mx-4 mt-4 gap-4">
        <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
          <span className="text-3xl font-black">+</span> IntelliCare <span className="text-sm font-medium text-gray-500 ml-2">| {role} Portal</span>
        </h1>
        
        <GlobalSearch />
        
        {/* Top Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to={role === 'ADMIN' || role === 'SUPER_ADMIN' ? '/app/admin' : role === 'DOCTOR' ? '/app/doctor' : '/app/patient'} className="hover:text-blue-600 transition">Dashboard</Link>
          {(role === 'DOCTOR' || role === 'ADMIN' || role === 'SUPER_ADMIN') && (
            <>
              <Link to="/app/doctor/queue" className="hover:text-blue-600 transition">Queue</Link>
              <Link to="/app/labs" className="hover:text-blue-600 transition">Labs</Link>
            </>
          )}
          {(role === 'ADMIN' || role === 'SUPER_ADMIN') && (
            <>
              <Link to="/app/pharmacy" className="hover:text-blue-600 transition">Pharmacy</Link>
              <Link to="/app/billing" className="hover:text-blue-600 transition">Billing</Link>
              <Link to="/app/emergency" className="hover:text-red-600 transition">Emergency</Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition text-gray-600 dark:text-gray-300"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <span className="text-gray-600 font-medium">{user?.email || 'user@example.com'}</span>
          <NotificationBell />
          <Link to="/app/settings" className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
            Settings
          </Link>
          <button 
            onClick={handleLogout}
            className="border border-red-500 text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg transition font-medium">
            Logout
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Dedicated Sidebar */}
        <aside className="glass-panel p-6 col-span-1 hidden md:block self-start sticky top-28 bg-white/80">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">Menu</h2>
          <ul className="space-y-3">
            {links.map((link, idx) => (
              <Link to={link.path} key={idx}>
                <li className={`cursor-pointer p-2 rounded transition font-medium border border-transparent ${link.colorClass}`}>
                  {link.label}
                </li>
              </Link>
            ))}
          </ul>
        </aside>

        {/* Dashboard Content */}
        <section className="col-span-1 md:col-span-3 pb-8">
          {children}
        </section>
      </main>
      
      {/* AI Chatbot for Patients */}
      {role === 'PATIENT' && <AIChatbot />}
    </div>
  );
};
