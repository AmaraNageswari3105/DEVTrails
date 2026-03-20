import React from 'react';
import { User, Bell, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user } = useAuth();
  const currentDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 24px',
      marginBottom: '20px',
      marginLeft: '300px', // Adjusted for fixed sidebar
      backgroundColor: 'var(--glass)',
      borderRadius: '20px',
      backdropFilter: 'var(--glass-blur)',
      border: '1px solid var(--glass-border)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
          <MapPin size={18} />
          <span style={{ fontSize: '14px', fontWeight: 500 }}>{user?.city || 'Delhi, NCR'}</span>
        </div>
        <div style={{ height: '24px', borderLeft: '1px solid var(--surface-border)' }}></div>
        <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-muted)' }}>
          {currentDate}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button style={{ 
          backgroundColor: 'var(--surface)', 
          padding: '10px', 
          borderRadius: '12px', 
          color: 'var(--text-main)', 
          border: '1px solid var(--surface-border)',
          cursor: 'pointer'
        }}>
          <Bell size={18} />
        </button>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px', 
          backgroundColor: 'var(--surface)', 
          padding: '6px 12px 6px 6px', 
          borderRadius: '16px', 
          border: '1px solid var(--surface-border)' 
        }}>
          <div style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--primary)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}>
            <User size={18} color="white" />
          </div>
          <span style={{ fontSize: '14px', fontWeight: 600 }}>{user?.name || 'User'}</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
