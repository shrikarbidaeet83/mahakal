import { motion } from 'framer-motion';
import { Star, Moon, Sun, ArrowRight, Zap, Heart, Shield, Compass, Eye, Map, BookOpen, Fingerprint } from 'lucide-react';

const Services = () => {
  const allServices = [
    {
      title: 'Vedic Astrology',
      price: '₹1,499',
      desc: 'Complete birth chart (Kundli) analysis with planetary predictions for the next 12 months.',
      icon: <Star color="var(--color-primary)" />,
    },
    {
      title: 'Numerology Report',
      price: '₹999',
      desc: 'Your destiny number analysis. Identifying lucky dates, colors, and name corrections.',
      icon: <Fingerprint color="var(--color-secondary)" />,
    },
    {
      title: 'Vastu Shastra Consult',
      price: '₹2,999',
      desc: 'Optimization of your home or office layout to attract positive energy and prosperity.',
      icon: <Map color="var(--color-primary)" />,
    },
    {
      title: 'Spiritual Healing',
      price: '₹4,999',
      desc: 'A 3-session clearing process focused on Kundalini awakening and aura cleansing.',
      icon: <Zap color="var(--color-secondary)" />,
    },
    {
      title: 'Past Life Regression',
      price: '₹5,999',
      desc: 'Uncover deep-seated patterns and traumas from previous incarnations through guided hypnosis.',
      icon: <Eye color="var(--color-primary)" />,
    },
    {
      title: 'Relationship Compatibility',
      price: '₹2,500',
      desc: 'Detailed Gun-Milan and compatibility analysis for couples. Detailed matching process.',
      icon: <Heart color="var(--color-secondary)" />,
    },
    {
      title: 'Career & Wealth Guidance',
      price: '₹1,499',
      desc: 'Strategic insights for business, investment, and job changes based on Saturn transits.',
      icon: <Compass color="var(--color-primary)" />,
    },
    {
      title: 'Rituals & Pooja',
      price: '₹5,100',
      desc: 'Authentic Graha Shanti, Abhishek, and sacred ceremonies conducted by experienced pundits from ₹5,100.',
      icon: <Shield color="var(--color-secondary)" />,
    },
  ];

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container"
    >
      <div style={{ padding: '80px 5%', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4rem)', marginBottom: '30px' }}>Our Sacred Services</h1>
        <p style={{ opacity: 0.6, maxWidth: '700px', margin: '0 auto 80px' }}>
          Explore our expansive offerings derived from ancient texts and refined for the modern world. Every consultation is private and transformative.
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '24px',
          maxWidth: '1200px',
          margin: '0 auto' 
        }}>
          {allServices.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="glass"
              style={{
                padding: '32px',
                borderRadius: '4px',
                background: 'var(--color-surface-container-low)',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%'
              }}
            >
              <div>
                <div style={{ marginBottom: '20px' }}>{service.icon}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '20px' }}>{service.title}</h3>
                  <span style={{ color: 'var(--color-primary)', fontWeight: '700' }}>{service.price}</span>
                </div>
                <p style={{ opacity: 0.6, fontSize: '14px', marginBottom: '32px' }}>{service.desc}</p>
              </div>
              <button 
                className="glass"
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '9999px',
                  fontSize: '13px',
                  fontWeight: '700',
                  color: 'var(--color-on-surface)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                Book Now <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.main>
  );
};

export default Services;
