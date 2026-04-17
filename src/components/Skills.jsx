import { motion } from 'framer-motion';
import AnimatedText from './AnimatedText';

const Skills = () => {
  const skills = [
    "Machine Learning", "Quantum ML", "React & Vite", "Framer Motion", "WebGL & Three.js", "Python & PyTorch", "Node.js", "Docker"
  ];

  return (
    <section id="skills" style={{ overflow: 'hidden' }}>
      <div className="container">
        <div className="title-container">
          <AnimatedText text="Capabilities" className="section-title interactive" />
        </div>
        
        <div className="responsive-grid grid-sm-2 grid-lg-3">
          {skills.map((skill, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, backgroundColor: 'var(--text-primary)', color: 'var(--bg-primary)' }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="interactive hover-slide"
              style={{
                padding: '1rem 2rem', 
                border: '1px solid var(--text-secondary)',
                borderRadius: '100px',
                fontSize: '1.25rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                cursor: 'none'
              }}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
