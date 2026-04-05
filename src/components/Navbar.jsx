import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/horoscope' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="glass"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '90px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 6%',
        zIndex: 2000,
        background: 'rgba(19, 19, 19, 0.8)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(20px)'
      }}
    >
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{
          width: '42px',
          height: '42px',
          background: 'var(--color-primary-container)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 20px rgba(255, 140, 0, 0.3)'
        }}>
           <div style={{ width: '24px', height: '24px', border: '2px solid #000', borderRadius: '50%', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '50%', left: '50%', width: '12px', height: '2px', background: '#000', transformOrigin: 'left center', transform: 'translate(0, -50%) rotate(45deg)' }} />
           </div>
        </div>
        <span style={{ 
          fontFamily: 'var(--font-serif)', 
          fontSize: '28px', 
          fontWeight: '900', 
          letterSpacing: '-0.04em',
          color: '#fff'
        }}>MAHAKAL</span>
      </Link>

      <ul style={{ display: 'flex', gap: '48px', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
        {navLinks.map((link) => (
          <li key={link.path}>
            <Link 
              to={link.path}
              style={{
                fontSize: '14px',
                fontWeight: '600',
                color: location.pathname === link.path ? 'var(--color-primary)' : 'var(--color-on-surface)',
                opacity: location.pathname === link.path ? 1 : 0.6,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                position: 'relative',
                transition: 'var(--transition-smooth)'
              }}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="nav-underline"
                  style={{
                    position: 'absolute',
                    bottom: '-8px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-primary)'
                  }}
                />
              )}
            </Link>
          </li>
        ))}
      </ul>

      <Link 
        to="/booking"
        style={{
          padding: '14px 36px',
          borderRadius: '9999px',
          background: 'var(--color-primary-container)',
          color: '#000',
          fontWeight: '900',
          fontSize: '13px',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          boxShadow: '0 10px 25px rgba(255, 140, 0, 0.4)',
          transition: 'var(--transition-smooth)'
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        Consultation
      </Link>
    </motion.nav>
  );
};

export default Navbar;
