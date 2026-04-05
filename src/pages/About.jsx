import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';

const About = () => {
  const team = [
    { name: 'Dr. Aditya Sharma', role: 'Vedic Astrologer (M.A. Astrology)', img: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
    { name: 'Ms. Meera Kapadia', role: 'Vastu Consultant & Aura Healer', img: 'https://i.pravatar.cc/150?u=a042581f4e29026704e' },
    { name: 'Pandit Rajesh Kumar', role: 'Chief Ritualist & Spiritual Guide', img: 'https://i.pravatar.cc/150?u=a042581f4e29026704f' },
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
        padding: '120px 5% 80px', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
        gap: '80px',
        maxWidth: '1400px',
        margin: '0 auto',
        alignItems: 'center'
      }}>
        <motion.div
           initial={{ x: -50, opacity: 0 }}
           animate={{ x: 0, opacity: 1 }}
           transition={{ duration: 0.8 }}
        >
          <img src="/images/about-sage.png" alt="Spiritual Sage" style={{ width: '100%', borderRadius: '4px', filter: 'brightness(0.7)' }} />
        </motion.div>
        
        <motion.div
           initial={{ x: 50, opacity: 0 }}
           animate={{ x: 0, opacity: 1 }}
           transition={{ duration: 0.8 }}
        >
          <h1 style={{ fontSize: '48px', marginBottom: '30px' }}>Bridging the <br /><span style={{ color: 'var(--color-primary-container)' }}>Celestial & Mundane</span></h1>
          <p style={{ opacity: 0.6, marginBottom: '24px', fontSize: '18px' }}>
            Founded in 2012, Mahakal has evolved from a small Vedic study circle into a leading global hub for spiritual guidance and astrological solutions.
          </p>
          <p style={{ opacity: 0.6, marginBottom: '40px' }}>
            Our mission is simple: to make ancient spiritual wisdom accessible, practical, and life-changing for the modern world. We believe that everyone has a cosmic fingerprint, and by understanding it, we can navigate life's challenges with grace and foresight.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            <div>
              <h4 style={{ color: 'var(--color-secondary)' }}>Our Philosophy</h4>
              <p style={{ opacity: 0.6, fontSize: '14px' }}>Authenticity over generic predictions. Precision over ambiguity.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--color-secondary)' }}>Our Vision</h4>
              <p style={{ opacity: 0.6, fontSize: '14px' }}>To lead the digital transformation of spiritual services globally.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Team */}
      <section style={{ padding: '120px 5%', textAlign: 'center', background: 'rgba(255, 255, 255, 0.02)' }}>
        <h2 style={{ fontSize: '36px', marginBottom: '60px' }}>Our Guiding Lights</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '40px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {team.map((member, idx) => (
             <motion.div 
               key={idx}
               whileHover={{ y: -10 }}
               className="glass"
               style={{ padding: '40px', borderRadius: '4px', background: 'var(--color-surface-container-low)' }}
             >
                <img src={member.img} alt={member.name} style={{ width: '120px', height: '120px', borderRadius: '50%', marginBottom: '24px', border: '2px solid var(--color-primary)' }} />
                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>{member.name}</h3>
                <p style={{ fontSize: '14px', color: 'var(--color-primary-container)', marginBottom: '20px' }}>{member.role}</p>
                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', opacity: 0.5 }}>
                   <Linkedin size={18} />
                   <Twitter size={18} />
                </div>
             </motion.div>
          ))}
        </div>
      </section>
    </motion.main>
  );
};

export default About;
