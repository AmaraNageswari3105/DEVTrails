import React, { useState } from 'react';
import { User, Phone, MapPin, ShoppingBag, ShieldCheck, ChevronRight, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Delhi',
    platform: 'Zepto'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would call an API
    login(isLogin ? null : formData);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh', 
      width: '100vw', 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      zIndex: 200, 
      backgroundColor: 'var(--background)',
      backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(79, 70, 229, 0.25) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(6, 182, 212, 0.25) 0%, transparent 40%)'
    }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '40px' }}>
        <div style={{ width: '100%', maxWidth: '450px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
             <h1 className="text-gradient" style={{ fontSize: '48px', fontWeight: 800, letterSpacing: '-1px', marginBottom: '12px' }}>SHIELDWAGE</h1>
             <p style={{ fontSize: '18px', color: 'var(--text-muted)' }}>AI-Powered Income Protection for Delivery Partners</p>
          </div>

          <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
             <h3 style={{ fontSize: '24px', textAlign: 'center', marginBottom: '0px' }}>
               {isLogin ? 'Welcome Back' : 'Join the Shield'}
             </h3>
             <p style={{ fontSize: '14px', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '8px' }}>
               {isLogin ? 'Sign in to access your protection dashboard' : 'Protect your daily earnings from unexpected risks'}
             </p>
             
             {!isLogin && (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>FULL NAME</label>
                  <div style={{ position: 'relative' }}>
                    <User size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rajesh Kumar" 
                      required={!isLogin}
                      style={{ 
                        width: '100%', 
                        padding: '12px 12px 12px 40px', 
                        backgroundColor: 'rgba(255,255,255,0.03)', 
                        border: '1px solid var(--surface-border)', 
                        borderRadius: '12px', 
                        color: 'white',
                        fontSize: '14px'
                      }} 
                    />
                  </div>
               </div>
             )}

             <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>PHONE NUMBER</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 00000 00000" 
                    required
                    style={{ 
                      width: '100%', 
                      padding: '12px 12px 12px 40px', 
                      backgroundColor: 'rgba(255,255,255,0.03)', 
                      border: '1px solid var(--surface-border)', 
                      borderRadius: '12px', 
                      color: 'white',
                      fontSize: '14px'
                    }} 
                  />
                </div>
             </div>

             {isLogin ? (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>PASSWORD</label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      required
                      style={{ 
                        width: '100%', 
                        padding: '12px 12px 12px 40px', 
                        backgroundColor: 'rgba(255,255,255,0.03)', 
                        border: '1px solid var(--surface-border)', 
                        borderRadius: '12px', 
                        color: 'white',
                        fontSize: '14px'
                      }} 
                    />
                  </div>
               </div>
             ) : (
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                     <label style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>CITY</label>
                     <div style={{ position: 'relative' }}>
                      <MapPin size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
                      <select 
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        style={{ 
                          width: '100%', 
                          padding: '12px 12px 12px 40px', 
                          backgroundColor: 'rgba(255,255,255,0.03)', 
                          border: '1px solid var(--surface-border)', 
                          borderRadius: '12px', 
                          color: 'white',
                          fontSize: '14px',
                          appearance: 'none'
                        }}>
                         <option value="Delhi" style={{background: '#1a1f33'}}>Delhi</option>
                         <option value="Mumbai" style={{background: '#1a1f33'}}>Mumbai</option>
                         <option value="Bengaluru" style={{background: '#1a1f33'}}>Bengaluru</option>
                      </select>
                     </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                     <label style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>PLATFORM</label>
                     <div style={{ position: 'relative' }}>
                      <ShoppingBag size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
                      <select 
                        name="platform"
                        value={formData.platform}
                        onChange={handleChange}
                        style={{ 
                          width: '100%', 
                          padding: '12px 12px 12px 40px', 
                          backgroundColor: 'rgba(255,255,255,0.03)', 
                          border: '1px solid var(--surface-border)', 
                          borderRadius: '12px', 
                          color: 'white',
                          fontSize: '14px',
                          appearance: 'none'
                        }}>
                         <option value="Zepto" style={{background: '#1a1f33'}}>Zepto</option>
                         <option value="Blinkit" style={{background: '#1a1f33'}}>Blinkit</option>
                         <option value="Zomato" style={{background: '#1a1f33'}}>Zomato</option>
                         <option value="Swiggy" style={{background: '#1a1f33'}}>Swiggy</option>
                      </select>
                     </div>
                  </div>
               </div>
             )}

             <button type="submit" className="btn-primary" style={{ marginTop: '12px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                <span>{isLogin ? 'Sign In' : 'Secure My Earnings'}</span>
                <ChevronRight size={18} />
             </button>

             <div style={{ textAlign: 'center', marginTop: '8px' }}>
               <button 
                 type="button"
                 onClick={() => setIsLogin(!isLogin)}
                 style={{ background: 'none', border: 'none', color: 'var(--secondary)', fontSize: '14px', fontWeight: 600 }}
               >
                 {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
               </button>
             </div>

             <p style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '8px' }}>
                By continuing, you agree to our <span style={{ color: 'var(--text-main)', textDecoration: 'underline' }}>Parametric Insurance T&C</span> and <span style={{ color: 'var(--text-main)', textDecoration: 'underline' }}>Privacy Policy</span>.
             </p>
          </form>
        </div>
      </div>

      <div style={{ 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.2)', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        padding: '80px',
        borderLeft: '1px solid var(--surface-border)',
        backdropFilter: 'blur(20px)',
        display: window.innerWidth < 1000 ? 'none' : 'flex'
      }}>
         <h2 style={{ fontSize: '36px', marginBottom: '32px' }}>Why <span className="text-gradient">ShieldWage</span>?</h2>
         
         <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <div style={{ display: 'flex', gap: '24px' }}>
               <div style={{ backgroundColor: 'var(--primary)', padding: '12px', borderRadius: '16px', height: 'fit-content' }}>
                  <ShieldCheck size={32} color="white" />
               </div>
               <div>
                  <h4 style={{ fontSize: '20px', marginBottom: '8px' }}>No Manual Claims</h4>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>Our AI monitors weather, pollution, and curfews. If they stop you from working, your payout triggers automatically.</p>
               </div>
            </div>
            
            <div style={{ display: 'flex', gap: '24px' }}>
               <div style={{ backgroundColor: 'var(--secondary)', padding: '12px', borderRadius: '16px', height: 'fit-content' }}>
                  <ShieldCheck size={32} color="white" />
               </div>
               <div>
                  <h4 style={{ fontSize: '20px', marginBottom: '8px' }}>Instant UPI Payouts</h4>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>Funds are transferred to your registered UPI ID within seconds of the event being confirmed.</p>
               </div>
            </div>

            <div style={{ display: 'flex', gap: '24px' }}>
               <div style={{ backgroundColor: 'var(--accent)', padding: '12px', borderRadius: '16px', height: 'fit-content' }}>
                  <ShieldCheck size={32} color="white" />
               </div>
               <div>
                  <h4 style={{ fontSize: '20px', marginBottom: '8px' }}>Built for You</h4>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>Designed specifically for Indian Q-commerce partners working with Zepto, Blinkit, and more.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Login;
