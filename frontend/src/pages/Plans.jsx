import React from 'react';
import { ShieldCheck, Target, Zap, Info } from 'lucide-react';

const Plans = () => {
  const plans = [
    { id: 'BASIC', price: '₹20', payout: '₹200', color: '#10b981', icon: <Target size={32} color="#10b981" />, features: ['Heavy Rain Protection', 'Curfew/Lockdown Alerts'] },
    { id: 'STANDARD', price: '₹35', payout: '₹300', color: '#06b6d4', icon: <ShieldCheck size={32} color="#06b6d4" />, features: ['Heavy Rain Protection', 'AQI > 300 Payouts', 'Curfew/Lockdown Alerts'] },
    { id: 'PREMIUM', price: '₹50', payout: '₹500', color: '#8b5cf6', icon: <Zap size={32} color="#8b5cf6" />, features: ['All Weather Triggers', 'High AQI & Extreme Heat', 'Instant Bank Payouts'] },
  ];

  return (
    <div style={{ marginLeft: '300px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header>
        <h2 style={{ fontSize: '28px', marginBottom: '8px' }} className="text-gradient">Protection Plans</h2>
        <p style={{ color: 'var(--text-muted)' }}>Select a weekly plan to shield your earnings from disruptions.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {plans.map((plan, i) => (
          <div key={i} className="glass-card" style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '20px', 
            border: plan.id === 'STANDARD' ? `2px solid ${plan.color}` : '1px solid var(--glass-border)',
            position: 'relative'
          }}>
            {plan.id === 'STANDARD' && (
              <span style={{ 
                position: 'absolute', 
                top: '-12px', 
                left: '20px', 
                backgroundColor: plan.color, 
                color: 'white', 
                fontSize: '10px', 
                fontWeight: 700, 
                padding: '4px 12px', 
                borderRadius: '20px' 
              }}>MOST POPULAR</span>
            )}
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>{plan.icon}</div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Weekly Premium</p>
                <h3 style={{ fontSize: '32px', color: plan.color }}>{plan.price}</h3>
              </div>
            </div>

            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Daily Disruption Payout</p>
              <h4 style={{ fontSize: '24px' }}>{plan.payout}</h4>
            </div>

            <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
              {plan.features.map((feature, fIdx) => (
                <li key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>
                  <ShieldCheck size={16} color="var(--success)" />
                  {feature}
                </li>
              ))}
            </ul>

            <button className="btn-primary" style={{ backgroundColor: plan.color, width: '100%', padding: '14px', borderRadius: '12px', fontWeight: 700 }}>
              Select Week {plan.id}
            </button>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', background: 'rgba(79, 70, 229, 0.05)', border: '1px solid rgba(79, 70, 229, 0.1)' }}>
        <div style={{ padding: '12px', backgroundColor: 'var(--primary)', borderRadius: '12px' }}>
          <Info size={24} color="white" />
        </div>
        <div>
          <h3 style={{ marginBottom: '8px' }}>How AI Calculates Your Premium</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6', maxWidth: '800px' }}>
            Our ShieldWage AI analyzes historical weather data and risk density in **Delhi, NCR**. 
            Premium rates are dynamically adjusted: **Higher risk zones** (flood-prone or high-traffic) may have slightly higher premiums to ensure 
            sustainable payouts, while **safe areas** benefit from lower rates. This ensures the platform remains fair and available to all partners 
            regardless of environmental volatility.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Plans;
