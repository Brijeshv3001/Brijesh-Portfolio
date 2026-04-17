import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { FiGithub, FiStar } from 'react-icons/fi';
import AnimatedText from './AnimatedText';

const Projects = () => {
  const { repos, loading } = useGitHubRepos();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yObj = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="projects" ref={containerRef}>
      <div className="container">
        <div className="title-container">
          <AnimatedText text="Key Projects" cascade={true} className="section-title interactive" />
        </div>

        {loading ? (
          <div>Loading projects...</div>
        ) : (
          <div className="responsive-grid grid-md-2 grid-xl-3">
            {repos.map((repo, i) => (
              <motion.div 
                key={repo.id} 
                style={{ y: i % 2 === 0 ? yObj : 0 }}
                className="interactive"
                whileHover="hover"
              >
                <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1, paddingRight: '1rem' }}>
                    <motion.a 
                      href={repo.html_url}
                      target="_blank" 
                      rel="noreferrer"
                      style={{ textDecoration: 'none', color: 'inherit' }}
                      variants={{
                        hover: { x: 20 }
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="interactive hover-slide"
                      style={{ display: 'block' }}
                    >
                      <h3 style={{ fontSize: 'clamp(1.2rem, 2vw, 2rem)', fontFamily: 'Syncopate, sans-serif', textTransform: 'uppercase', marginBottom: '1rem', lineHeight: 1.2, wordBreak: 'break-word' }}>
                        {repo.name.replace(/-/g, ' ')}
                      </h3>
                    </motion.a>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', marginBottom: '2rem' }}>
                      {repo.description || "Experimental engineering."}
                    </p>
                    <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-muted)' }}>
                      <span style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem' }}>{repo.language || 'Code'}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}><FiStar /> {repo.stargazers_count}</span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '1rem', paddingTop: '1rem' }}>
                    <a href={repo.html_url} target="_blank" rel="noreferrer" className="btn-secondary projects-github-btn" style={{ padding: '1rem', borderRadius: '50%' }}>
                      <FiGithub size={24} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
