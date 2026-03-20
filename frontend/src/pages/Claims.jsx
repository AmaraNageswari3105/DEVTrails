import React from 'react';
import { History, CheckCircle, Clock, AlertCircle, Info, Download, Filter } from 'lucide-react';

const Claims = () => {
  const claims = [
    { id: 'SW-998271', date: 'March 19, 2026', time: '18:42:11', amount: '₹300', trigger: 'Heavy Rainfall (55mm)', status: 'Paid', method: 'Instant UPI Payout' },
    { id: 'SW-991102', date: 'March 15, 2026', time: '14:22:05', amount: '₹200', trigger: 'AQI Level > 310', status: 'Paid', method: 'Instant UPI Payout' },
    { id: 'SW-982710', date: 'March 10, 2026', time: '16:11:32', amount: '₹250', trigger: 'AQI Level > 300', status: 'Paid', method: 'Instant UPI Payout' },
    { id: 'SW-976211', date: 'March 02, 2026', time: '10:05:12', amount: '₹300', trigger: 'Rainfall Event (>50mm)', status: 'Paid', method: 'Instant UPI Payout' },
    { id: 'SW-971021', date: 'Feb 28, 2026', time: '12:00:00', amount: '₹400', trigger: 'Curfew Trigger (Urban Lockdown)', status: 'Paid', method: 'Instant UPI Payout' },
  ];

  return (
    <div style={{ marginLeft: '300px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '28px', marginBottom: '8px' }} className="text-gradient">Claims History</h2>
          <p style={{ color: 'var(--text-muted)' }}>Transparent, automated payouts for your peace of mind.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            padding: '10px 16px', 
            border: '1px solid var(--surface-border)', 
            borderRadius: '12px', 
            backgroundColor: 'var(--surface)', 
            color: 'var(--text-main)',
            fontSize: '14px'
          }}>
            <Filter size={16} />
            <span>Filter</span>
          </button>
          <button style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            padding: '10px 16px', 
            border: '1px solid var(--surface-border)', 
            borderRadius: '12px', 
            backgroundColor: 'var(--surface)', 
            color: 'var(--text-main)',
            fontSize: '14px'
          }}>
            <Download size={16} />
            <span>Report</span>
          </button>
        </div>
      </header>

      <div className="glass-card" style={{ padding: '0px', overflow: 'hidden' }}>
        <div style={{ padding: '24px', backgroundColor: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--surface-border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Info size={18} color="#06b6d4" />
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            <strong>Everything is automatic.</strong> No manual claims required. 
            ShieldWage monitors triggers and initiates payouts instantly to your registered UPI.
          </p>
        </div>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
           <thead>
             <tr style={{ borderBottom: '1px solid var(--surface-border)', backgroundColor: 'rgba(0,0,0,0.1)' }}>
               <th style={{ padding: '16px 24px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>CLAIM ID</th>
               <th style={{ padding: '16px 24px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>DATE & TIME</th>
               <th style={{ padding: '16px 24px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>TRIGGER EVENT</th>
               <th style={{ padding: '16px 24px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>AMOUNT</th>
               <th style={{ padding: '16px 24px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>STATUS</th>
             </tr>
           </thead>
           <tbody>
             {claims.map((claim, i) => (
               <tr key={i} style={{ borderBottom: i < claims.length - 1 ? '1px solid var(--surface-border)' : 'none', transition: '0.2s all' }} className="claim-row">
                 <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: 600 }}>{claim.id}</td>
                 <td style={{ padding: '16px 24px' }}>
                   <p style={{ fontSize: '14px' }}>{claim.date}</p>
                   <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{claim.time}</p>
                 </td>
                 <td style={{ padding: '16px 24px', fontSize: '14px' }}>{claim.trigger}</td>
                 <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: 700, color: 'var(--success)' }}>{claim.amount}</td>
                 <td style={{ padding: '16px 24px' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle size={14} color="var(--success)" />
                      <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--success)' }}>{claim.status}</span>
                   </div>
                   <p style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>{claim.method}</p>
                 </td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
         <div className="glass-card">
            <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Payout Stats</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
               <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Total Protected</span>
               <span style={{ fontSize: '14px', fontWeight: 600 }}>₹1,450</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
               <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Success Rate</span>
               <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--success)' }}>100%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
               <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Avg. Payout Time</span>
               <span style={{ fontSize: '14px', fontWeight: 600 }}>8 seconds</span>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Claims;
