import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Lazy load pages
const Onboarding = lazy(() => import('./pages/Onboarding'));
const Landing = lazy(() => import('./pages/Landing'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const HomeWorker = lazy(() => import('./pages/HomeWorker'));
const HomeEmployer = lazy(() => import('./pages/HomeEmployer'));
const EmployerStats = lazy(() => import('./pages/EmployerStats'));
const JobDetailEmployer = lazy(() => import('./pages/JobDetailEmployer'));
const JobApplicants = lazy(() => import('./pages/JobApplicants'));
const Contracts = lazy(() => import('./pages/Contracts'));
const ContractDetailWorker = lazy(() => import('./pages/ContractDetailWorker'));
const Jobs = lazy(() => import('./pages/Jobs'));
const Profile = lazy(() => import('./pages/Profile'));
const Wallet = lazy(() => import('./pages/Wallet'));
const Location = lazy(() => import('./pages/Location'));
const ChatList = lazy(() => import('./pages/ChatList'));
const ChatRoom = lazy(() => import('./pages/ChatRoom'));
const Notifications = lazy(() => import('./pages/Notifications'));
const KycWaitingRoom = lazy(() => import('./pages/KycWaitingRoom'));

// Premium Loading Component
const LoadingScreen = () => (
  <div style={{
    position: 'fixed',
    inset: 0,
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--gradient-primary-vibrant)',
    color: 'white'
  }}>
    <div style={{
      padding: '40px',
      borderRadius: '32px',
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '20px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      animation: 'bounce-subtle 2s ease-in-out infinite'
    }}>
      <div style={{ position: 'relative', width: '80px', height: '80px' }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          border: '4px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '50%'
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          border: '4px solid white',
          borderTopColor: 'transparent',
          borderRadius: '50%',
          animation: 'spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite'
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{ fontSize: '32px', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}>💼</span>
        </div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{
          margin: 0,
          fontSize: '20px',
          fontWeight: '800',
          letterSpacing: '0.025em',
          textShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>JobCo</h2>
        <p style={{
          margin: '4px 0 0 0',
          fontSize: '14px',
          fontWeight: '500',
          opacity: 0.8
        }} className="animate-pulse">Menghubungkan Peluang...</p>
      </div>
    </div>
    <style>{`
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes bounce-subtle {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
    `}</style>
  </div>
);

// Protected Route Component (Requires KYC Verified)
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) return <LoadingScreen />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (user?.kycStatus !== 'verified') {
    return <Navigate to="/waiting-room" replace />;
  }

  return children;
};

// Auth-only Route (No KYC required)
const ProtectedRouteNoKyc = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

// Role-based Home Wrapper
const HomeWrapper = () => {
  const { user } = useAuth();
  if (user?.role === 'employer') {
    return <EmployerStats />;
  }
  return <HomeWorker />;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route element={<Layout />}>
              {/* Public Routes */}
              <Route path="/" element={<Onboarding />} />
              <Route path="/landing" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Waiting Room - Needs Auth but not KYC */}
              <Route path="/waiting-room" element={<ProtectedRouteNoKyc><KycWaitingRoom /></ProtectedRouteNoKyc>} />

              {/* Protected Routes */}
              <Route path="/home" element={<ProtectedRoute><HomeWrapper /></ProtectedRoute>} />

              {/* Employer Routes */}
              <Route path="/my-jobs" element={<ProtectedRoute><HomeEmployer /></ProtectedRoute>} />
              <Route path="/jobs/:id/detail" element={<ProtectedRoute><JobDetailEmployer /></ProtectedRoute>} />

              {/* Shared / Worker Routes */}
              <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
              <Route path="/jobs/:id/applicants" element={<ProtectedRoute><JobApplicants /></ProtectedRoute>} />
              <Route path="/contracts" element={<ProtectedRoute><Contracts /></ProtectedRoute>} />
              <Route path="/contracts/:id" element={<ProtectedRoute><ContractDetailWorker /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
              <Route path="/location" element={<ProtectedRoute><Location /></ProtectedRoute>} />
              <Route path="/chat" element={<ProtectedRoute><ChatList /></ProtectedRoute>} />
              <Route path="/chat/:id" element={<ProtectedRoute><ChatRoom /></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
