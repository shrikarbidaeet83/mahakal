import { motion } from 'framer-motion';
import { Calendar, User, Search, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Horoscope = () => {
  const posts = [
    {
      title: 'Monthly Scorpio Forecast: Transformation Calls',
      date: 'April 14, 2026',
      author: 'Dr. Aditya Sharma',
      preview: 'This month, Pluto is moving through your eighth house, signaling a deep period of inner reflection and release...',
      category: 'Horoscopes',
      img: '/images/blog/scorpio.png'
    },
    {
      title: '5 Ways to Enhance Your Vastu This Spring',
      date: 'April 10, 2026',
      author: 'Ms. Meera Kapadia',
      preview: 'As the seasons change, so does the energy within your living space. Follow these simple tips to invite new prosperity...',
      category: 'Vastu',
      img: '/images/blog/vastu.png'
    },
    {
      title: 'The Great Saturn Conjunction: What to Expect',
      date: 'April 5, 2026',
      author: 'Pandit Rajesh Kumar',
      preview: 'Saturn is entering a new phase of conjunction that will affect current global trends for the next three months...',
      category: 'Events',
      img: '/images/blog/saturn.png'
    },
  ];

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container"
    >
      <div style={{ padding: '120px 5% 180px', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '100px' }}>
          <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ fontSize: 'clamp(3rem, 6vw, 4.8rem)', marginBottom: '32px' }}>Celestial Insights</motion.h1>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} style={{ opacity: 0.6, maxWidth: '720px', margin: '0 auto', fontSize: '19px', lineHeight: '1.7' }}>
            Explore the daily shifts of the cosmos and their impact on your life through our expert-led blog and monthly horoscopes.
          </motion.p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', 
          gap: '48px' 
        }}>
          {posts.map((post, idx) => (
            <motion.div 
               key={idx}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1 }}
               whileHover={{ y: -12 }}
               className="glass"
               style={{ 
                padding: '0', 
                borderRadius: '12px', 
                background: 'var(--color-surface-container-low)',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.05)'
               }}
            >
               <div style={{ height: '280px', overflow: 'hidden' }}>
                  <img src={post.img} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s' }} />
               </div>
               <div style={{ padding: '40px' }}>
                  <div style={{ display: 'flex', gap: '20px', marginBottom: '24px', opacity: 0.5, fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={14} color="var(--color-primary)" /> {post.date}</div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><User size={14} color="var(--color-primary)" /> {post.author}</div>
                  </div>
                  <h3 style={{ fontSize: '26px', marginBottom: '20px', lineHeight: '1.3', fontWeight: '700' }}>{post.title}</h3>
                  <p style={{ opacity: 0.6, fontSize: '15px', marginBottom: '40px', lineHeight: '1.7' }}>{post.preview}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <span style={{ fontSize: '11px', padding: '6px 14px', borderRadius: '4px', background: 'rgba(255, 140, 0, 0.1)', color: 'var(--color-primary)', fontWeight: '900', letterSpacing: '0.05em' }}>{post.category}</span>
                     <Link to="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '900', color: '#fff', letterSpacing: '0.05em' }}>
                        READ INSIGHT <ArrowRight size={16} />
                     </Link>
                  </div>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.main>
  );
};

export default Horoscope;
