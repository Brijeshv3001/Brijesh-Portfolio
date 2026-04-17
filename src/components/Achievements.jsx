import { motion } from 'framer-motion';
import AnimatedText from './AnimatedText';

const Achievements = () => {
  const achievements = [
    { title: "Hitasoft Machine Learning Internship", type: "Experience", year: "2023" },
    { title: "Paper Presentation: GreenTask", description: "A Carbon-Aware Scheduling Algorithm for Enhancing Energy Efficiency in Edge-Fog Computing System", link: "https://www.ijsat.org/research-paper.php?id=6974", type: "Publication", year: "2024" },
    { title: "Built RFID & IoT-Based Autonomous Self-Driving Car with GPS Navigation", type: "Project", year: "2024" }
  ];

  return (
    <section id="achievements">
      <div className="container">
        <div className="title-container">
          <AnimatedText text="Milestones" cascade={true} className="section-title interactive" />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {achievements.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ x: 20, backgroundColor: 'rgba(255,255,255,0.02)' }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="interactive flex-mobile-col"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '3rem 2vw',
                borderBottom: '1px solid var(--text-muted)',
                alignItems: 'baseline',
                borderRadius: '8px'
              }}
            >
              <div style={{ flex: 1, paddingRight: '2rem' }}>
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 400, margin: 0, fontFamily: 'Syncopate, sans-serif', textTransform: 'uppercase' }}>
                      {item.title}
                    </h3>
                  </a>
                ) : (
                  <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 400, margin: 0, fontFamily: 'Syncopate, sans-serif', textTransform: 'uppercase' }}>
                    {item.title}
                  </h3>
                )}
                {item.description && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '1.2rem', lineHeight: 1.5 }}
                  >
                    {item.description}
                  </motion.p>
                )}
              </div>
              <div style={{ display: 'flex', gap: '2vw', color: 'var(--text-secondary)', alignItems: 'baseline' }}>
                <span style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}>{item.type}</span>
                <span style={{ fontFamily: 'Syncopate, sans-serif' }}>{item.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
