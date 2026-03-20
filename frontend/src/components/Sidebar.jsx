import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShieldCheck, Activity, History, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();
  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
    { icon: <ShieldCheck size={20} />, label: 'Active Coverage', path: '/plans' },
    { icon: <Activity size={20} />, label: 'Risk Monitor', path: '/monitor' },
    { icon: <History size={20} />, label: 'Claims History', path: '/claims' },
  ];

  return (
    <div className="glass-card" style={{
      width: '280px',
      height: 'calc(100vh - 40px)',
      margin: '20px',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      zIndex: 100
    }}>
      <div style={{ paddingBottom: '32px', textAlign: 'center' }}>
        <h1 className="text-gradient" style={{ fontSize: '24px', letterSpacing: '1px' }}>SHIELDWAGE</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '4px' }}>AI Income Protection</p>
      </div>

      <nav style={{ flex: 1 }}>
        <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink 
                to={item.path} 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                  backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                  transition: '0.2s all'
                })}
              >
                {item.icon}
                <span style={{ fontWeight: 600 }}>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div style={{ borderTop: '1px solid var(--surface-border)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px', 
          padding: '12px 16px', 
          background: 'none', 
          color: 'var(--text-muted)',
          width: '100%',
          textAlign: 'left'
        }}>
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button 
          onClick={logout}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            padding: '12px 16px', 
            background: 'rgba(239, 68, 68, 0.1)', 
            color: 'var(--danger)',
            width: '100%',
            textAlign: 'left',
            cursor: 'pointer'
          }}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
