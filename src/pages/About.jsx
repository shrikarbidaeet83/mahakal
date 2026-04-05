import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';

const About = () => {
  const team = [
    { name: 'Dr. Aditya Sharma', role: 'Vedic Astrologer (M.A. Astrology)', img: '/images/team/aditya.png' },
    { name: 'Ms. Meera Kapadia', role: 'Vastu Consultant & Aura Healer', img: '/images/team/meera.png' },
    { name: 'Pandit Rajesh Kumar', role: 'Chief Ritualist & Spiritual Guide', img: '/images/team/rajesh.png' },
  ];

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container"
    >
      {/* Hero */}
      <section style={{ 
        padding: '160px 5% 120px', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
        gap: '80px',
        maxWidth: '1400px',
        margin: '0 auto',
        alignItems: 'center'
      }}>
        <motion.div
           initial={{ x: -60, opacity: 0 }}
           whileInView={{ x: 0, opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1, ease: "easeOut" }}
           style={{ position: 'relative' }}
        >
          <div style={{ position: 'absolute', top: '-40px', left: '-40px', width: '200px', height: '200px', borderTop: '2px solid var(--color-primary)', borderLeft: '2px solid var(--color-primary)', opacity: 0.1 }} />
          <img src="/images/about-sage.png" alt="Spiritual Sage" style={{ width: '100%', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)', boxShadow: '0 40px 80px rgba(0,0,0,0.5)' }} />
          <div style={{ position: 'absolute', bottom: '-40px', right: '-40px', width: '200px', height: '200px', borderBottom: '2px solid var(--color-primary)', borderRight: '2px solid var(--color-primary)', opacity: 0.1 }} />
        </motion.div>
        
        <motion.div
           initial={{ x: 60, opacity: 0 }}
           whileInView={{ x: 0, opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1, ease: "easeOut" }}
        >
          <div style={{ marginBottom: '32px', display: 'inline-block', padding: '6px 16px', borderRadius: '4px', background: 'rgba(255, 140, 0, 0.1)', color: 'var(--color-primary)', fontSize: '11px', fontWeight: '800', letterSpacing: '0.3em', textTransform: 'uppercase' }}>OUR LEGACY</div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', marginBottom: '32px', lineHeight: '1.2', fontWeight: '700' }}>Bridging the <br /><span style={{ color: 'var(--color-primary-container)' }}>Celestial & Mundane</span></h1>
          <p style={{ opacity: 0.6, marginBottom: '24px', fontSize: '18px', lineHeight: '1.7' }}>
            Founded in 2012, Mahakal has evolved from a small Vedic study circle in the heart of Mumbai into a leading global hub for spiritual guidance and astrological solutions. 
          </p>
          <p style={{ opacity: 0.6, marginBottom: '48px', fontSize: '18px', lineHeight: '1.7' }}>
            Our mission is simple: to make ancient spiritual wisdom accessible, practical, and life-changing for the modern world. Every individual outcome is a unique cosmic thumbprint.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '40px' }}>
            <div>
              <h4 style={{ color: 'var(--color-primary)', marginBottom: '16px', fontSize: '16px', letterSpacing: '0.1em' }}>OUR PHILOSOPHY</h4>
              <p style={{ opacity: 0.6, fontSize: '14px', lineHeight: '1.6' }}>Authenticity over generic predictions. Precision over ambiguity in every chart reading.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--color-primary)', marginBottom: '16px', fontSize: '16px', letterSpacing: '0.1em' }}>OUR VISION</h4>
              <p style={{ opacity: 0.6, fontSize: '14px', lineHeight: '1.6' }}>To lead the digital transformation of ancient spiritual services for the global community.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Team */}
      <section style={{ padding: '160px 5% 200px', textAlign: 'center', background: 'rgba(0, 0, 0, 0.5)', position: 'relative', borderTop: '1px solid rgba(255, 255, 255, 0.03)' }}>
        <div style={{ marginBottom: '100px' }}>
          <h2 style={{ fontSize: '48px', marginBottom: '20px' }}>Our Guiding Lights</h2>
          <div style={{ width: '60px', height: '2px', background: 'var(--color-primary)', margin: '0 auto' }} />
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '40px',
          maxWidth: '1240px',
          margin: '0 auto'
        }}>
          {team.map((member, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.15 }}
               whileHover={{ y: -12 }}
               className="glass"
               style={{ 
                padding: '60px 40px', 
                borderRadius: '8px', 
                background: 'var(--color-surface-container-low)',
                border: '1px solid rgba(255, 255, 255, 0.03)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
               }}
             >
                <div style={{ position: 'relative', width: '160px', height: '160px', margin: '0 auto 40px' }}>
                  <div style={{ position: 'absolute', top: '-10px', left: '-10px', right: '-10px', bottom: '-10px', border: '1px solid var(--color-primary)', borderRadius: '50%', opacity: 0.2 }} />
                  <img src={member.img} alt={member.name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '3px solid rgba(0,0,0,0.5)' }} />
                </div>
                <h3 style={{ fontSize: '24px', marginBottom: '12px', fontWeight: '700' }}>{member.name}</h3>
                <p style={{ fontSize: '15px', color: 'var(--color-primary-container)', marginBottom: '32px', fontWeight: '700', letterSpacing: '0.05em' }}>{member.role}</p>
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', opacity: 0.3 }}>
                   <motion.div whileHover={{ scale: 1.2, opacity: 1, color: 'var(--color-primary)' }}><Linkedin size={20} /></motion.div>
                </div>
             </motion.div>
          ))}
        </div>
      </section>
    </motion.main>
  );
};

export default About;
