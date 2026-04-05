import { motion } from 'framer-motion';
import { Calendar, User, Search, ArrowRight, Tag, Clock, Phone, Mail } from 'lucide-react';

const Booking = () => {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container"
    >
      <div style={{ padding: '80px 5%', maxWidth: '1400px', margin: '0 auto' }}>
        <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4rem)', marginBottom: '30px', textAlign: 'center' }}>Secure Your <span style={{ color: 'var(--color-primary-container)' }}>Consultation</span></h1>
        <p style={{ opacity: 0.6, maxWidth: '750px', margin: '0 auto 80px', textAlign: 'center' }}>
          Begin your journey towards cosmic alignment. Choose a time that works for you, and our experts will reach out for a personalized deep-dive.
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
          gap: '80px',
          background: 'var(--color-surface-container-low)',
          padding: '40px',
          borderRadius: '4px'
        }}>
          {/* Booking Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <h3 style={{ fontSize: '24px', marginBottom: '20px' }}>Your Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '12px', opacity: 0.6, fontWeight: '700' }}>FULL NAME</label>
                  <input className="glass" style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', borderRadius: '4px' }} placeholder="Dr. John Doe" />
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '12px', opacity: 0.6, fontWeight: '700' }}>BIRTH DATE</label>
                  <input type="date" className="glass" style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', borderRadius: '4px' }} />
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '12px', opacity: 0.6, fontWeight: '700' }}>CONTACT NUMBER</label>
                  <input className="glass" style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', borderRadius: '4px' }} placeholder="+91 00000 00000" />
               </div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                   <label style={{ fontSize: '12px', opacity: 0.6, fontWeight: '700' }}>BIRTH TIME (OPTIONAL)</label>
                   <input type="time" className="glass" style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', borderRadius: '4px' }} />
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '12px', opacity: 0.6, fontWeight: '700' }}>SELECT SERVICE</label>
              <select className="glass" style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', borderRadius: '4px' }}>
                 <option>Vedic Astrology (Kundli)</option>
                 <option>Vastu Shastra Consult</option>
                 <option>Past Life Regression</option>
                 <option>Relationship Compatibility</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
               <label style={{ fontSize: '12px', opacity: 0.6, fontWeight: '700' }}>ANY SPECIFIC QUESTIONS?</label>
               <textarea className="glass" style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', borderRadius: '4px', height: '120px' }} placeholder="E.g. Career growth, Marriage, etc."></textarea>
            </div>

            <button style={{ padding: '20px', background: 'var(--color-primary-container)', color: '#000', fontWeight: '800', borderRadius: '9999px', fontSize: '16px' }}>CONFIRM BOOKING</button>
          </div>

          {/* Info Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
             <div className="glass" style={{ padding: '40px', borderRadius: '4px', background: 'var(--color-surface-container-highest)' }}>
                <h4 style={{ fontSize: '20px', color: 'var(--color-primary)', marginBottom: '24px' }}>Expert Availability</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', opacity: 0.8, fontSize: '14px' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Monday - Friday</span>
                      <span>10:00 AM - 08:00 PM</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Saturday</span>
                      <span>11:00 AM - 06:00 PM</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Sunday</span>
                      <span style={{ color: 'var(--color-primary)' }}>CLOSED</span>
                   </div>
                </div>
             </div>

             <div className="glass" style={{ padding: '40px', borderRadius: '4px', background: 'var(--color-surface-container-highest)' }}>
                <h4 style={{ fontSize: '20px', color: 'var(--color-secondary)', marginBottom: '24px' }}>Our Office Location</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', opacity: 0.8, fontSize: '14px' }}>
                   <div style={{ display: 'flex', gap: '16px' }}>
                      <Phone size={20} color="var(--color-primary)" />
                      <span>+91 98765 43210</span>
                   </div>
                   <div style={{ display: 'flex', gap: '16px' }}>
                      <Mail size={20} color="var(--color-primary)" />
                      <span>contact@mahakal.com</span>
                   </div>
                   <p>Samrat Chambers, Plot No. 12, 4th Floor, Spiritual Block, Western Express Highway, Mumbai, MH - 400063</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
};

export default Booking;
