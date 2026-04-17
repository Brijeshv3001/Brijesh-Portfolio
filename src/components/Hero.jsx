import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedText from './AnimatedText';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const prefersReducedMotion = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
  const durationValue = prefersReducedMotion ? 0 : 1;

  return (
    <section id="hero" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div 
        className="container"
        style={{ y: prefersReducedMotion ? 0 : y1, opacity: prefersReducedMotion ? 1 : opacity, zIndex: 10 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durationValue, ease: [0.16, 1, 0.3, 1], delay: prefersReducedMotion ? 0 : 0.2 }}
        >
          <h2 className="hero-name">
            Brijesh Sudharsan V
          </h2>
        </motion.div>
        
        <AnimatedText 
          text="AI/ML" 
          cascade={false} 
          el="h1" 
          className="display-text interactive" 
        />
        
        <AnimatedText 
          text="ENGINEER" 
          cascade={false} 
          el="h1" 
          className="display-text interactive" 
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: durationValue, delay: prefersReducedMotion ? 0 : 1 }}
          style={{ marginTop: '3rem', maxWidth: '600px' }}
        >
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 300 }}>
            I build scalable artificial intelligence models and seamless full-stack applications. Passionate about machine learning, augmented reality, and driving meaningful technological impact.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: durationValue, delay: prefersReducedMotion ? 0 : 1.2 }}
          style={{ marginTop: '3rem' }}
          className="flex-mobile-col"
        >
          <a href="#projects" className="btn-primary hero-btn interactive">View Projects</a>
          <a href="#contact" className="btn-secondary hero-btn interactive">Contact Me</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: durationValue, delay: prefersReducedMotion ? 0 : 1.4 }}
          style={{ marginTop: '2rem' }}
          className="social-icons-container"
        >
          <a href="https://github.com/Brijeshv3001" target="_blank" rel="noreferrer" className="interactive" aria-label="GitHub">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </a>
          <a href="https://www.linkedin.com/in/brijesh-sudharsan-v-029911289/" target="_blank" rel="noreferrer" className="interactive" aria-label="LinkedIn">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="24" width="24" xmlns="http://www.w3.org/2000/svg"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
