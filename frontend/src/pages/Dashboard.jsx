import React from 'react';
import { Shield, TrendingUp, AlertCircle, CheckCircle, Wind, CloudRain, ThermometerSun } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Weekly Premium', value: '₹35', icon: <Shield size={24} color="#06b6d4" />, sub: 'Active' },
    { label: 'Earnings Protected', value: '₹1450', icon: <TrendingUp size={24} color="#10b981" />, sub: '+₹300 last week' },
    { label: 'Current Risk', value: 'Moderate', icon: <AlertCircle size={24} color="#f59e0b" />, sub: 'Heavy Rain Predicted' },
  ];

  const recentClaims = [
    { id: 'CL882', date: 'Yesterday, 6:42 PM', amount: '₹300', status: 'Paid', trigger: 'Heavy Rainfall (55mm)' },
    { id: 'CL791', date: 'Mar 15, 2026', amount: '₹200', status: 'Paid', trigger: 'AQI > 300' },
  ];

  return (
    <div style={{ marginLeft: '300px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header>
        <h2 style={{ fontSize: '28px', marginBottom: '8px' }} className="text-gradient">Welcome back, Rajesh</h2>
        <p style={{ color: 'var(--text-muted)' }}>You have <span style={{ color: 'var(--success)', fontWeight: 600 }}>100% Protection</span> for today's deliveries.</p>
      </header>

      <div className="dashboard-grid">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '16px', borderRadius: '16px', border: '1px solid var(--surface-border)' }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '4px' }}>{stat.label}</p>
              <h3 style={{ fontSize: '24px' }}>{stat.value}</h3>
              <p style={{ fontSize: '12px', marginTop: '4px', color: stat.sub === 'Active' ? 'var(--success)' : 'var(--text-muted)' }}>{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Risk Monitor Preview */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '20px' }}>Live Risk Monitor</h3>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Updated 2 mins ago</span>
          </div>
          
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <CloudRain size={20} color="#06b6d4" />
                  <span>Rainfall</span>
                </div>
                <span style={{ fontWeight: 600 }}>42 mm / 50</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <ThermometerSun size={20} color="#f59e0b" />
                  <span>Temperature</span>
                </div>
                <span style={{ fontWeight: 600 }}>38°C / 42</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Wind size={20} color="#ef4444" />
                  <span>AQI Index</span>
                </div>
                <span style={{ fontWeight: 600, color: '#ef4444' }}>312 / 300</span>
              </div>
            </div>
            <div style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '16px', minHeight: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Real-time Map Integration (TBD)</span>
            </div>
          </div>
        </div>

        {/* Auto Claims */}
        <div className="glass-card">
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '20px' }}>Auto-Claims</h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Last 7 days</p>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {recentClaims.map((claim, i) => (
              <div key={i} style={{ borderBottom: i < recentClaims.length - 1 ? '1px solid var(--surface-border)' : 'none', paddingBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>{claim.amount}</span>
                  <span style={{ fontSize: '12px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '2px 8px', borderRadius: '8px' }}>{claim.status}</span>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>{claim.trigger}</p>
                <p style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{claim.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
