import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Activity, Users, Home, LogOut, Briefcase } from 'lucide-react';
import PatientTracker from './pages/patient/PatientTracker';
import StaffDashboard from './pages/staff/StaffDashboard';
import InsuranceDashboard from './pages/insurance/InsuranceDashboard';
import LoginPage from './pages/auth/LoginPage';

// A simple navigation bar
const Navigation = ({ onLogout, userRole }) => {

  return (
    <nav className="glass-panel animate-fade-in" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem',
      padding: '1rem 2rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          background: 'var(--gradient-primary)',
          width: '40px', height: '40px',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <Activity size={24} color="white" />
        </div>
        <h2 style={{ margin: 0, fontWeight: 800, letterSpacing: '-0.5px' }}>DischargeIQ</h2>
      </div>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>

        {/* Only Patients can see the Patient View Link */}
        {userRole === 'patient' && (
          <div className="btn-primary" style={{
            background: 'var(--gradient-primary)',
            color: 'white',
            padding: '0.5rem 1rem',
            cursor: 'default'
          }}>
            <Home size={18} />
            Patient View
          </div>
        )}

        {/* Only Staff can see the Staff Dashboard Link */}
        {userRole === 'staff' && (
          <div className="btn-primary" style={{
            background: 'var(--gradient-primary)',
            color: 'white',
            padding: '0.5rem 1rem',
            cursor: 'default'
          }}>
            <Users size={18} />
            Staff Dashboard
          </div>
        )}

        {/* Only Insurance can see the Insurance View Link */}
        {userRole === 'insurance' && (
          <div className="btn-primary" style={{
            background: 'var(--gradient-primary)',
            color: 'white',
            padding: '0.5rem 1rem',
            cursor: 'default'
          }}>
            <Briefcase size={18} />
            Payer Portal
          </div>
        )}

        <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)', margin: '0 0.5rem' }} />

        <button onClick={onLogout} className="btn-primary" style={{
          background: 'rgba(239, 68, 68, 0.1)',
          color: 'var(--danger)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          padding: '0.5rem 1rem'
        }}>
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);

  const handleLogin = (role) => {
    setUserRole(role);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="app-container" style={{ padding: 0 }}>
        <LoginPage onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <Router>
      <div className="app-container">
        <Navigation onLogout={handleLogout} userRole={userRole} />
        <Routes>
          {userRole === 'staff' ? (
            <Route path="*" element={<StaffDashboard />} />
          ) : userRole === 'insurance' ? (
            <Route path="*" element={<InsuranceDashboard />} />
          ) : (
            <Route path="*" element={<PatientTracker />} />
          )}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
