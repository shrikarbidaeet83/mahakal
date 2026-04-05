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
      img: 'https://images.unsplash.com/photo-1532960401447-7ee057da1cba?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: '5 Ways to Enhance Your Vastu This Spring',
      date: 'April 10, 2026',
      author: 'Ms. Meera Kapadia',
      preview: 'As the seasons change, so does the energy within your living space. Follow these simple tips to invite new prosperity...',
      category: 'Vastu',
      img: 'https://images.unsplash.com/photo-1518191775783-da09f90d238d?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'The Great Saturn Conjunction: What to Expect',
      date: 'April 5, 2026',
      author: 'Pandit Rajesh Kumar',
      preview: 'Saturn is entering a new phase of conjunction that will affect current global trends for the next three months...',
      category: 'Events',
      img: 'https://images.unsplash.com/photo-1464802686167-b939a67e0b21?auto=format&fit=crop&w=800&q=80'
    },
  ];

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container"
    >
      <div style={{ padding: '80px 5%', maxWidth: '1400px', margin: '0 auto' }}>
        <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4rem)', marginBottom: '30px', textAlign: 'center' }}>Celestial Insights</h1>
        <p style={{ opacity: 0.6, maxWidth: '700px', margin: '0 auto 80px', textAlign: 'center' }}>
          Explore the daily shifts of the cosmos and their impact on your life through our expert-led blog and monthly horoscopes.
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '40px' 
        }}>
          {posts.map((post, idx) => (
            <motion.div 
               key={idx}
               whileHover={{ y: -10 }}
               className="glass"
               style={{ padding: '24px', borderRadius: '4px', background: 'var(--color-surface-container-low)' }}
            >
               <img src={post.img} alt={post.title} style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '2px', marginBottom: '24px' }} />
               <div style={{ display: 'flex', gap: '20px', marginBottom: '16px', opacity: 0.4, fontSize: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} /> {post.date}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><User size={14} /> {post.author}</div>
               </div>
               <h3 style={{ fontSize: '22px', marginBottom: '12px', lineHeight: '1.3' }}>{post.title}</h3>
               <p style={{ opacity: 0.6, fontSize: '14px', marginBottom: '24px' }}>{post.preview}</p>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(255, 140, 0, 0.2)', color: 'var(--color-primary)' }}>{post.category}</span>
                  <Link to="#" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '700', color: 'var(--color-on-surface)' }}>
                     READ MORE <ArrowRight size={14} />
                  </Link>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.main>
  );
};

export default Horoscope;
