import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider as CustomThemeProvider } from './context/ThemeContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import ErrorBoundary from './components/ErrorBoundary';

// Lazy loaded pages for performance
const PatientDashboard = lazy(() => import('./pages/PatientDashboard'));
const PatientProfile = lazy(() => import('./pages/PatientProfile'));
const DoctorDashboard = lazy(() => import('./pages/DoctorDashboard'));
const DoctorQueue = lazy(() => import('./pages/DoctorQueue'));
const EmergencyTriage = lazy(() => import('./pages/EmergencyTriage'));
const PharmacyInventory = lazy(() => import('./pages/PharmacyInventory'));
const LabDiagnostics = lazy(() => import('./pages/LabDiagnostics'));
const BillingDashboard = lazy(() => import('./pages/BillingDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AdminAnalyticsDashboard = lazy(() => import('./pages/AdminAnalyticsDashboard'));
const Settings = lazy(() => import('./pages/Settings'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const TelemedicineRoom = lazy(() => import('./pages/TelemedicineRoom'));

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0076c8',
    },
    secondary: {
      main: '#00bfa5',
    },
    error: {
      main: '#ef4444',
    }
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  }
});

const FullPageLoader = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      <p className="text-gray-500 font-medium">Loading module...</p>
    </div>
  </div>
);

const App = () => {
  return (
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      <AuthProvider>
        <CustomThemeProvider>
          <ErrorBoundary>
            <Router>
              <Suspense fallback={<FullPageLoader />}>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* Protected / App Routes */}
                <Route path="/app/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
                <Route path="/app/patient" element={<DashboardLayout forceRole="PATIENT"><PatientDashboard /></DashboardLayout>} />
                <Route path="/app/patient/:id" element={<DashboardLayout forceRole="PATIENT"><PatientProfile /></DashboardLayout>} />
                
                <Route path="/app/doctor" element={<DashboardLayout forceRole="DOCTOR"><DoctorDashboard /></DashboardLayout>} />
                <Route path="/app/doctor/queue" element={<DashboardLayout forceRole="DOCTOR"><DoctorQueue /></DashboardLayout>} />
                <Route path="/app/labs" element={<DashboardLayout forceRole="DOCTOR"><LabDiagnostics /></DashboardLayout>} />
                
                <Route path="/app/admin" element={<DashboardLayout forceRole="ADMIN"><AdminDashboard /></DashboardLayout>} />
                <Route path="/app/admin/analytics" element={<DashboardLayout forceRole="ADMIN"><AdminAnalyticsDashboard /></DashboardLayout>} />
                <Route path="/app/billing" element={<DashboardLayout forceRole="ADMIN"><BillingDashboard /></DashboardLayout>} />
                <Route path="/app/pharmacy" element={<DashboardLayout forceRole="ADMIN"><PharmacyInventory /></DashboardLayout>} />
                <Route path="/app/emergency" element={<DashboardLayout forceRole="ADMIN"><EmergencyTriage /></DashboardLayout>} />
                
                <Route path="/app/telemedicine/:id" element={<TelemedicineRoom />} />
              </Routes>
            </Suspense>
          </Router>
        </ErrorBoundary>
        </CustomThemeProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
