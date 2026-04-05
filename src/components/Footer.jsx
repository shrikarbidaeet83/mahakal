import { motion } from 'framer-motion';
import { Mail, MapPin, Instagram, Facebook, Youtube, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ 
      background: '#040404', 
      padding: '120px 5% 60px',
      borderTop: '1px solid rgba(255, 140, 0, 0.1)',
      position: 'relative'
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '80px',
        maxWidth: '1300px',
        margin: '0 auto 100px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ background: 'var(--color-primary-container)', borderRadius: '50%', width: '32px', height: '32px' }} />
            <h3 style={{ color: '#fff', fontSize: '32px', fontWeight: '900', letterSpacing: '-0.04em' }}>MAHAKAL</h3>
          </div>
          <p style={{ opacity: 0.5, fontSize: '15px', maxWidth: '340px', lineHeight: '1.8' }}>
            Ancient spiritual wisdom for the modern era. Empowering lives through Vedic astrology and traditional healing practices since 2012.
          </p>
          <div style={{ display: 'flex', gap: '24px', marginTop: '40px' }}>
            <motion.a whileHover={{ scale: 1.1, color: 'var(--color-primary)' }} href="#"><Facebook size={24} opacity={0.6} /></motion.a>
            <motion.a whileHover={{ scale: 1.1, color: 'var(--color-primary)' }} href="#"><Instagram size={24} opacity={0.6} /></motion.a>
            <motion.a whileHover={{ scale: 1.1, color: 'var(--color-primary)' }} href="#"><Youtube size={24} opacity={0.6} /></motion.a>
          </div>
        </div>

        <div>
          <h4 style={{ fontSize: '16px', color: 'var(--color-primary)', marginBottom: '32px', fontWeight: '800', letterSpacing: '0.1em' }}>EXPLORE SERVICES</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <li><Link to="/services" style={{ opacity: 0.5, fontSize: '14px', '&:hover': { opacity: 1 } }}>Astrology & Numerology</Link></li>
            <li><Link to="/services" style={{ opacity: 0.5, fontSize: '14px' }}>Vastu Dosh Analysis</Link></li>
            <li><Link to="/services" style={{ opacity: 0.5, fontSize: '14px' }}>Spiritual Healing</Link></li>
            <li><Link to="/services" style={{ opacity: 0.5, fontSize: '14px' }}>Gemstone Guidance</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: '16px', color: 'var(--color-primary)', marginBottom: '32px', fontWeight: '800', letterSpacing: '0.1em' }}>GET IN TOUCH</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', opacity: 0.5, fontSize: '14px' }}>
              <Mail size={18} color="var(--color-primary-container)" />
              <span>support@mahakal.com</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', opacity: 0.5, fontSize: '14px' }}>
              <MapPin size={18} color="var(--color-primary-container)" />
              <span>Sacred Chambers, Spiritual Block, Mumbai</span>
            </div>
          </div>
        </div>
      </div>
      
      <div style={{ 
        paddingTop: '40px', 
        borderTop: '1px solid rgba(255, 255, 255, 0.03)', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        opacity: 0.3,
        fontSize: '12px',
        maxWidth: '1300px',
        margin: '0 auto'
      }}>
        <p>&copy; 2026 Mahakal Celestial Sanctuary. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '40px' }}>
          <Link to="#">Privacy Policy</Link>
          <Link to="#">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
