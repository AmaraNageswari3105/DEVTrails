import React, { useState, useEffect } from 'react';
import { Wind, CloudRain, ThermometerSun, MapPin, Activity, AlertCircle, ShieldAlert } from 'lucide-react';

const RiskMonitor = () => {
  const [currentAQI, setCurrentAQI] = useState(312);
  const [currentRain, setCurrentRain] = useState(42);
  const [currentTemp, setCurrentTemp] = useState(38);

  // Simple simulation of live updates
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAQI(prev => Math.max(280, prev + (Math.random() > 0.5 ? 2 : -2)));
      setCurrentRain(prev => Math.max(0, Math.min(60, prev + (Math.random() > 0.5 ? 1 : -1))));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const triggers = [
    { label: 'Rainfall Threshold', value: `${currentRain} mm`, target: '> 50 mm', payout: '₹300', status: currentRain > 50 ? 'Triggered' : 'Monitoring', icon: <CloudRain size={24} color="#06b6d4" /> },
    { label: 'AQI Threshold', value: currentAQI, target: '> 300 AQI', payout: '₹200', status: currentAQI > 300 ? 'Triggered' : 'Monitoring', icon: <Wind size={24} color="#ef4444" /> },
    { label: 'Heat Threshold', value: `${currentTemp}°C`, target: '> 42°C', payout: '₹250', status: currentTemp > 42 ? 'Triggered' : 'Monitoring', icon: <ThermometerSun size={24} color="#f59e0b" /> },
    { label: 'Curfew Status', value: 'None', target: 'TRUE', payout: '₹400', status: 'Safe', icon: <ShieldAlert size={24} color="#a855f7" /> },
  ];

  return (
    <div style={{ marginLeft: '300px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '28px', marginBottom: '8px' }} className="text-gradient">Risk Monitor</h2>
          <p style={{ color: 'var(--text-muted)' }}>Real-time environmental tracking for Delhi, NCR.</p>
        </div>
        <div style={{ padding: '8px 16px', border: '1px solid var(--surface-border)', borderRadius: '20px', fontSize: '12px', fontWeight: 600, color: 'var(--success)', backgroundColor: 'rgba(16, 185, 129, 0.05)' }}>
          System Online: Fully Protected
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {triggers.map((trigger, i) => (
            <div key={i} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ padding: '8px', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '10px' }}>{trigger.icon}</div>
                  <span style={{ fontWeight: 600 }}>{trigger.label}</span>
                </div>
                <span style={{ 
                  fontSize: '10px', 
                  padding: '4px 10px', 
                  borderRadius: '20px', 
                  backgroundColor: trigger.status === 'Triggered' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                  color: trigger.status === 'Triggered' ? 'var(--danger)' : 'var(--success)'
                }}>{trigger.status}</span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--surface-border)', paddingTop: '12px' }}>
                <div>
                   <p style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Current</p>
                   <p style={{ fontSize: '18px', fontWeight: 600 }}>{trigger.value}</p>
                </div>
                <div>
                   <p style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Trigger</p>
                   <p style={{ fontSize: '18px', fontWeight: 600 }}>{trigger.target}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                   <p style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Est. Payout</p>
                   <p style={{ fontSize: '18px', fontWeight: 600, color: 'var(--success)' }}>{trigger.payout}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '20px' }}>Interactive Zone Map</h3>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid var(--surface-border)', fontSize: '12px' }}>Rainfall</button>
                <button style={{ padding: '6px 12px', borderRadius: '8px', backgroundColor: 'var(--primary)', color: 'white', fontSize: '12px' }}>AQI Index</button>
              </div>
           </div>
           
           <div style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '20px', left: '20px', padding: '12px', backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: '12px', border: '1px solid var(--surface-border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MapPin size={24} color="#ef4444" />
                <div>
                   <p style={{ fontSize: '12px', fontWeight: 600 }}>Okhla Phase III</p>
                   <span style={{ fontSize: '10px', color: '#ef4444', fontWeight: 700 }}>UNSAFE ZONE (AQI 345)</span>
                </div>
              </div>
              
              <Activity size={48} color="rgba(255,255,255,0.05)" />
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '12px' }}>Map Layer: Real-time Risk Interpolation</p>
           </div>
           
           <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.05)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(239, 68, 68, 0.1)', display: 'flex', gap: '20px' }}>
              <AlertCircle size={32} color="#ef4444" />
              <div>
                <h4 style={{ color: '#ef4444', marginBottom: '8px' }}>Fraud Prevention Active</h4>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                  ShieldWage AI is cross-referencing your GPS data with environmental sensors. 
                  Automatic claims are only triggered if your delivery location matches the risk event zone.
                </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default RiskMonitor;
