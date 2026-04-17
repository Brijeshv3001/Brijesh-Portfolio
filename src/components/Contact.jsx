import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import AnimatedText from './AnimatedText';

const Contact = () => {
  return (
    <section id="contact" style={{ backgroundColor: 'transparent', padding: '10vw 4vw 4vw 4vw' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="title-container contact-title" style={{ marginBottom: '2rem' }}>
              <AnimatedText text="LET'S TALK." cascade={false} className="display-text interactive" />
            </div>
          </div>
          
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.5rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
            Looking for new opportunities to craft intelligent experiences.
          </p>

          <a href="mailto:brijeshsudharsan@gmail.com" className="btn-primary contact-btn interactive" style={{ fontSize: '1.2rem', padding: '1.5rem 2rem' }}>
            Send an Email
          </a>

          <div className="social-icons-container" style={{ justifyContent: 'center', gap: '2rem', margin: '4rem 0 2rem 0' }}>
            <motion.a whileHover={{ y: -10, scale: 1.1 }} href="https://github.com/Brijeshv3001" target="_blank" rel="noreferrer" className="interactive" style={{ color: 'white', fontSize: '2.5rem' }}>
              <FiGithub />
            </motion.a>
            <motion.a whileHover={{ y: -10, scale: 1.1 }} href="https://www.linkedin.com/in/brijesh-sudharsan-v-029911289/" target="_blank" rel="noreferrer" className="interactive" style={{ color: 'white', fontSize: '2.5rem' }}>
              <FiLinkedin />
            </motion.a>
            <motion.a whileHover={{ y: -10, scale: 1.1 }} href="mailto:brijeshsudharsan@gmail.com" className="interactive" style={{ color: 'white', fontSize: '2.5rem' }}>
              <FiMail />
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem', marginTop: '6rem', display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem', fontFamily: 'Syncopate, sans-serif' }}>
        <span>© {new Date().getFullYear()} Brijesh Sudharsan V</span>
        <span>Made with Vite & Lenis</span>
      </div>
    </section>
  );
};

export default Contact;
