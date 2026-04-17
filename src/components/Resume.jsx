import { motion } from 'framer-motion';
import AnimatedText from './AnimatedText';

const Resume = () => {
  return (
    <section id="resume">
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
          style={{ padding: '8vw 0', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="title-container" style={{ marginBottom: '2rem' }}>
              <AnimatedText text="Curriculum Vitae" cascade={false} className="display-text interactive" />
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2vw' }}>
            <a href="https://drive.google.com/file/d/1ZC7qtwL6rZJj2pYql3uPxc6_vKmO886Y/view?usp=drive_link" target="_blank" rel="noreferrer" className="btn-primary interactive">
              View Profile
            </a>
            <a href="https://drive.google.com/file/d/1ZC7qtwL6rZJj2pYql3uPxc6_vKmO886Y/view?usp=drive_link" target="_blank" rel="noreferrer" className="btn-secondary interactive">
              Download PDF
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
