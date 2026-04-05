import { motion } from 'framer-motion';
import { Star, Moon, Sun, ArrowRight, Zap, Heart, Shield, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const stats = [
    { label: 'HAPPY CLIENTS', value: '5000+' },
    { label: 'YEARS EXPERIENCE', value: '10+' },
    { label: 'SPIRITUAL SUPPORT', value: '24/7' },
    { label: 'ACCURACY RATE', value: '99%' },
  ];

  const offerings = [
    {
      title: 'Astrology & Numerology',
      desc: 'Expert analysis of birth charts and numeric vibrations for Education and Career growth paths.',
      icon: <Star size={24} color="var(--color-primary)" />,
      tags: ['Education', 'CareerPath']
    },
    {
      title: 'Vastu Solutions',
      desc: 'Harmonize your living space. Detailed Dosh Analysis and remediation for homes and offices.',
      icon: <Compass size={24} color="var(--color-secondary)" />,
      tags: ['Dwellings', 'Balance']
    },
    {
      title: 'Gemstone Guidance',
      desc: 'Empower your aura with the right cosmic crystals based on your planetary positions.',
      icon: <Zap size={24} color="var(--color-primary)" />,
      tags: ['Crystals', 'Aura']
    },
    {
      title: 'Spiritual & Energy Healing',
      desc: 'Kundalini analysis, Hypnotism, and energy clearing to restore your inner balance and focus.',
      icon: <Sun size={24} color="var(--color-secondary)" />,
      tags: ['Healing', 'Energy']
    },
    {
      title: 'Relationship & Family',
      desc: 'Resolve conflicts and find cosmic compatibility for lasting peace. Detailed matching for ₹2,500.',
      icon: <Heart size={24} color="var(--color-primary)" />,
      tags: ['Compatibility', '₹2,500']
    },
    {
      title: 'Rituals & Pooja',
      desc: 'Authentic Graha Shanti, Abhishek, and ceremonies conducted by experienced pundits. Starting at ₹5,100.',
      icon: <Shield size={24} color="var(--color-secondary)" />,
      tags: ['Pandits', '₹5,100']
    },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container"
      style={{ overflow: 'hidden' }}
    >
      {/* Hero Section */}
      <section style={{ 
        height: 'calc(100vh - 90px)', 
        position: 'relative', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 5%',
        marginTop: '90px'
      }}>
        {/* Layer -20: Background Image (Zodiac) */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 240, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: '120vh',
            height: '120vh',
            opacity: 0.5,
            zIndex: -20,
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img 
            src="/images/zodiac-wheel.png" 
            alt="Zodiac Wheel" 
            style={{ 
              width: '85%', 
              height: '85%', 
              objectFit: 'contain', 
              mixBlendMode: 'screen', // Removes black background
              filter: 'contrast(1.2) brightness(0.8)',
              WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 70%)',
              maskImage: 'radial-gradient(circle, black 40%, transparent 70%)'
            }} 
          />
        </motion.div>

        {/* Layer -10: HUGE Background Watermark */}
        <div style={{
          position: 'absolute',
          top: '45%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 'clamp(8rem, 25vw, 24rem)',
          fontWeight: '900',
          fontFamily: 'var(--font-serif)',
          color: 'rgba(255, 255, 255, 0.08)',
          whiteSpace: 'nowrap',
          zIndex: -10,
          pointerEvents: 'none',
          letterSpacing: '-0.02em',
          textTransform: 'uppercase'
        }}>
          MAHAKAL
        </div>

        {/* Layer 1: Foreground Content */}
        <div style={{ maxWidth: '1100px', zIndex: 1, position: 'relative' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            style={{ marginBottom: '24px' }}
          >
             <span style={{ 
                fontSize: '11px', 
                letterSpacing: '0.4em', 
                color: 'var(--color-primary)', 
                fontFamily: 'var(--font-sans)',
                fontWeight: '800',
                textTransform: 'uppercase',
                background: 'rgba(255, 140, 0, 0.1)',
                padding: '6px 16px',
                borderRadius: '4px'
              }}>
                Sacred Wisdom for Modern Life
              </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            style={{ 
              fontSize: 'clamp(2.5rem, 8vw, 5.2rem)', 
              marginBottom: '32px',
              lineHeight: '1.1',
              fontWeight: '700',
              textShadow: '0 20px 40px rgba(0,0,0,0.5)'
            }}
          >
            आपल्या जीवनातील <span style={{ color: 'var(--color-primary-container)' }}>सर्व समस्यांचे</span> ज्योतिषीय समाधान
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{ 
              fontSize: '19px', 
              opacity: 0.7, 
              maxWidth: '720px', 
              margin: '0 auto 48px',
              fontWeight: '400',
              lineHeight: '1.8'
            }}
          >
            Connect with the cosmic energies of the universe. Mahakal provides authentic Vedic wisdom starting at just ₹499 for career, health, and spiritual growth.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Link to="/booking" className="glass" style={{ 
              padding: '20px 52px', 
              background: 'var(--color-primary-container)', 
              borderRadius: '9999px',
              fontWeight: '900',
              color: '#000',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 15px 40px rgba(255, 140, 0, 0.4)',
              fontSize: '15px'
            }}>
              Book Consultation <ArrowRight size={18} />
            </Link>
            <Link to="/services" className="glass" style={{ 
              padding: '20px 52px', 
              borderRadius: '9999px',
              fontWeight: '900',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              background: 'rgba(255, 255, 255, 0.05)',
              fontSize: '15px'
            }}>
              View All Services
            </Link>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ 
            position: 'absolute', 
            bottom: '40px', 
            left: '0',
            right: '0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: 0.3, 
            fontSize: '10px', 
            letterSpacing: '0.2em', 
            fontWeight: '800',
            pointerEvents: 'none'
          }}
        >
          DISCOVER MORE
          <div style={{ width: '1.5px', height: '60px', backgroundColor: 'var(--color-primary)', marginTop: '20px' }} />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section style={{ 
        padding: '100px 5%', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '40px',
        background: 'rgba(5, 5, 5, 0.8)',
        textAlign: 'center',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            {...fadeInUp}
            transition={{ delay: idx * 0.1 }}
          >
            <h2 style={{ fontSize: '56px', color: 'var(--color-primary)', marginBottom: '8px', fontWeight: '900', letterSpacing: '-0.02em' }}>{stat.value}</h2>
            <p style={{ fontSize: '13px', letterSpacing: '0.2em', opacity: 0.5, fontWeight: '800' }}>{stat.label}</p>
          </motion.div>
        ))}
      </section>

      {/* Divine Offerings Grid */}
      <section style={{ padding: '140px 5%', position: 'relative' }}>
        <img 
          src="/images/sacred-pattern.png" 
          alt="Texture" 
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            opacity: 0.05, 
            objectFit: 'cover', 
            pointerEvents: 'none',
            mixBlendMode: 'screen'
          }} 
        />
        <div style={{ textAlign: 'center', marginBottom: '100px', position: 'relative' }}>
          <motion.h2 {...fadeInUp} style={{ fontSize: '56px', marginBottom: '24px', fontWeight: '700' }}>Divine Offerings</motion.h2>
          <motion.p {...fadeInUp} transition={{ delay: 0.1 }} style={{ opacity: 0.6, maxWidth: '680px', margin: '0 auto', fontSize: '19px', lineHeight: '1.6' }}>
            Unlock your destiny with our specialized spiritual and astrological services tailored for modern life challenges. Consultation from ₹999.
          </motion.p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '30px',
          maxWidth: '1280px',
          margin: '0 auto'
        }}>
          {offerings.map((offering, idx) => (
            <motion.div
              key={idx}
              {...fadeInUp}
              transition={{ delay: (idx % 3) * 0.1 }}
              whileHover={{ y: -10, backgroundColor: 'rgba(255, 255, 255, 0.04)' }}
              className="glass"
              style={{
                padding: '56px 48px',
                borderRadius: '8px',
                background: 'var(--color-surface-container-low)',
                position: 'relative',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.03)'
              }}
            >
              <div style={{ marginBottom: '32px', background: 'rgba(255, 140, 0, 0.1)', width: '64px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '14px' }}>
                {offering.icon}
              </div>
              <h3 style={{ fontSize: '28px', marginBottom: '20px', fontWeight: '700' }}>{offering.title}</h3>
              <p style={{ opacity: 0.6, fontSize: '16px', marginBottom: '36px', lineHeight: '1.7' }}>{offering.desc}</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                {offering.tags.map((tag, tIdx) => (
                  <span key={tIdx} style={{ 
                    fontSize: '11px', 
                    padding: '8px 16px', 
                    borderRadius: '20px', 
                    background: 'rgba(255, 255, 255, 0.06)',
                    color: tIdx === 1 ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.8)',
                    fontWeight: '800',
                    letterSpacing: '0.05em'
                  }}>{tag}</span>
                ))}
              </div>
              {/* Corner motif */}
              <div style={{ position: 'absolute', top: '20px', right: '20px', opacity: 0.02 }}>
                <Star size={100} color="var(--color-primary)" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '120px 5% 200px' }}>
        <motion.div 
          {...fadeInUp}
          className="glass"
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            padding: '120px 60px',
            borderRadius: '16px',
            background: 'var(--color-surface-container-high)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 60px 120px rgba(0, 0, 0, 0.6)'
          }}
        >
          <div style={{ position: 'absolute', top: '-150px', right: '-150px', opacity: 0.05 }}>
            <img src="/images/zodiac-wheel.png" alt="Zodiac Wheel" style={{ width: '600px', mixBlendMode: 'screen' }} />
          </div>
          
          <h2 style={{ fontSize: '56px', marginBottom: '28px', fontWeight: '700' }}>Unlock Your Celestial Map Today</h2>
          <p style={{ opacity: 0.6, maxWidth: '680px', margin: '0 auto 64px', fontSize: '19px', lineHeight: '1.7' }}>
            Our experts are ready to guide you through life's complexities with ancient wisdom and modern precision. Call back requests are free.
          </p>
          
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <input 
              type="text" 
              placeholder="Your Phone Number" 
              style={{
                background: 'rgba(0,0,0,0.6)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '22px 36px',
                borderRadius: '9999px',
                color: '#fff',
                width: '340px',
                fontSize: '17px',
                outline: 'none'
              }}
            />
            <button className="glass" style={{ 
              padding: '22px 56px', 
              background: 'var(--color-primary-container)', 
              borderRadius: '9999px',
              fontWeight: '900',
              color: '#000',
              fontSize: '17px',
              boxShadow: '0 15px 40px rgba(255, 140, 0, 0.3)'
            }}>
              Request Call Back
            </button>
          </div>
        </motion.div>
      </section>
    </motion.main>
  );
};

export default Home;
