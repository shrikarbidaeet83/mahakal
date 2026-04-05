import { motion } from 'framer-motion';

const CelestialBackground = () => {
  return (
    <div className="celestial-bg">
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -100, 50, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
        className="glow-orb"
        style={{ top: '10%', left: '20%' }}
      />
      <motion.div
        animate={{
          x: [0, -80, 40, 0],
          y: [0, 60, -40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="glow-orb"
        style={{ bottom: '15%', right: '15%', background: 'radial-gradient(circle, rgba(233, 195, 73, 0.03) 0%, transparent 70%)' }}
      />
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.05) 1px, transparent 0)',
          backgroundSize: '40px 40px',
          opacity: 0.5,
          pointerEvents: 'none'
        }}
      />
    </div>
  );
};

export default CelestialBackground;
