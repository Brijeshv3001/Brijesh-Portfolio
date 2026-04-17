import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const AnimatedText = ({ text, className, el: Wrapper = 'h2', cascade = false }) => {
  const ref = useRef(null);
  // Using amount 0.1 instead of margin prevents issues where elements never enter the viewing margin on varied screen sizes
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  if (!cascade) {
    return (
      <motion.div 
        ref={ref} 
        initial={{ overflow: 'hidden' }}
        animate={isInView ? { overflow: 'visible' } : { overflow: 'hidden' }}
        transition={{ delay: 0.8 }}
        style={{ width: 'fit-content' }}
      >
        <motion.div
          initial={{ y: "100%" }}
          animate={isInView ? { y: 0 } : { y: "100%" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.05, textShadow: "0px 0px 12px rgb(255,255,255)" }}
          style={{ transformOrigin: 'left center' }}
        >
          <Wrapper className={className}>{text}</Wrapper>
        </motion.div>
      </motion.div>
    );
  }

  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0, overflow: "hidden" },
    visible: (i = 1) => ({
      opacity: 1,
      transitionEnd: { overflow: "visible" },
      transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
        ease: [0.16, 1, 0.3, 1]
      },
    },
    hidden: {
      opacity: 0,
      y: "150%",
    },
  };

  return (
    <motion.div
      ref={ref}
      style={{ display: "flex", flexWrap: "wrap", margin: 0, width: "fit-content", transformOrigin: "left center" }}
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{ scale: 1.05, textShadow: "0px 0px 12px rgb(255,255,255)" }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          style={{ marginRight: "0.4em" }}
          key={index}
          className={className}
        >
          <Wrapper style={{ margin: 0, padding: 0 }}>{word}</Wrapper>
        </motion.span>
      ))}
    </motion.div>
  );
};

export default AnimatedText;
