import { motion } from 'framer-motion';
import AnimatedText from './AnimatedText';

const About = () => {
  return (
    <section id="about">
      <div className="container responsive-grid grid-md-2" style={{ alignItems: 'start' }}>
        <div>
          <div className="title-container" style={{ marginBottom: 0 }}>
            <AnimatedText text="Profile" className="section-title interactive" />
          </div>
          <div className="about-visual" style={{ width: '50px', height: '4px', backgroundColor: 'var(--accent-primary)', marginTop: '2rem' }}></div>
        </div>
        
        <div style={{ fontSize: 'clamp(1.5rem, 2vw, 2.5rem)', lineHeight: 1.4, fontWeight: 300 }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
            style={{ marginBottom: '2rem' }}
          >
            I am an aspiring AI/ML Engineer obsessed with the intersection of data and design. My expertise spans across designing intuitive web interfaces to developing intricate, scalable backend systems.
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ color: 'var(--text-secondary)' }}
          >
            I thrive on building intelligent systems that understand the world better. I'm constantly eager to craft solutions that merge elegance with extreme efficiency.
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
