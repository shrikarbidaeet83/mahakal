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
    >
      {/* Hero Section */}
      <section style={{ 
        minHeight: '92vh', 
        position: 'relative', 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center', 
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 5%',
        overflow: 'hidden'
      }}>
        {/* Layer -20: Background Image (Zodiac) - CRITICAL: FIXED CENTERING */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: -20,
          pointerEvents: 'none'
        }}>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 240, repeat: Infinity, ease: 'linear' }}
            style={{
              width: 'max(110vh, 800px)',
              height: 'max(110vh, 800px)',
              opacity: 0.25,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <img 
              src="/images/zodiac-wheel.png" 
              alt="Zodiac Wheel" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'contain', 
                mixBlendMode: 'screen',
                filter: 'contrast(1.1) brightness(0.9)',
                WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 75%)',
                maskImage: 'radial-gradient(circle, black 40%, transparent 75%)'
              }} 
            />
          </motion.div>
        </div>

        {/* Foreground Content */}
        <div style={{ maxWidth: '1100px', zIndex: 1, position: 'relative', marginTop: '100px' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            style={{ marginBottom: '32px' }}
          >
             <span style={{ 
                fontSize: '12px', 
                letterSpacing: '0.4em', 
                color: 'var(--color-primary)', 
                fontFamily: 'var(--font-sans)',
                fontWeight: '900',
                textTransform: 'uppercase',
                background: 'rgba(255, 140, 0, 0.1)',
                padding: '8px 20px',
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
              fontSize: 'clamp(2.8rem, 8.5vw, 5.5rem)', 
              marginBottom: '32px',
              lineHeight: '1.05',
              fontWeight: '700',
              textShadow: '0 20px 50px rgba(0,0,0,0.8)'
            }}
          >
            आपल्या जीवनातील <span style={{ color: 'var(--color-primary-container)' }}>सर्व समस्यांचे</span> ज्योतिषीय समाधान
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{ 
              fontSize: '20px', 
              opacity: 0.7, 
              maxWidth: '750px', 
              margin: '0 auto 56px',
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
            style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Link to="/booking" className="glass" style={{ 
              padding: '24px 60px', 
              background: 'var(--color-primary-container)', 
              borderRadius: '9999px',
              fontWeight: '900',
              color: '#000',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 20px 50px rgba(255, 140, 0, 0.4)',
              fontSize: '17px'
            }}>
              Book Consultation <ArrowRight size={20} />
            </Link>
            <Link to="/services" className="glass" style={{ 
              padding: '24px 60px', 
              borderRadius: '9999px',
              fontWeight: '900',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              background: 'rgba(255, 255, 255, 0.05)',
              fontSize: '17px'
            }}>
              View All Services
            </Link>
          </motion.div>
        </div>

        {/* Discover More - Placed with enough margin to prevent overlap */}
        <motion.div 
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ 
            marginTop: '120px',
            marginBottom: '60px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: 0.2, 
            fontSize: '11px', 
            letterSpacing: '0.3em', 
            fontWeight: '900',
            pointerEvents: 'none',
            textTransform: 'uppercase'
          }}
        >
          DISCOVER MORE
          <div style={{ width: '2px', height: '60px', backgroundColor: 'var(--color-primary)', marginTop: '20px', opacity: 0.5 }} />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section style={{ 
        padding: '100px 5%', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '40px',
        background: 'rgba(5, 5, 5, 1)',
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
      <section style={{ padding: '160px 5% 100px', position: 'relative' }}>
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', 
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
                padding: '60px 48px',
                borderRadius: '12px',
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
            borderRadius: '20px',
            background: 'var(--color-surface-container-high)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 60px 120px rgba(0, 0, 0, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.04)'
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
