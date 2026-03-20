import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Plans from './pages/Plans';
import RiskMonitor from './pages/RiskMonitor';
import Claims from './pages/Claims';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectionProvider } from './context/ProtectionContext';

const AppContent = () => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  return (
    <div className="app-container" style={{ display: 'flex', minHeight: '100vh', width: '100vw' }}>
      <Sidebar />
      <div className="main-content" style={{ flex: 1, padding: '20px', marginLeft: 'auto' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/monitor" element={<RiskMonitor />} />
          <Route path="/claims" element={<Claims />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <ProtectionProvider>
          <AppContent />
        </ProtectionProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
