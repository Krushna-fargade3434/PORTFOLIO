import { motion } from 'framer-motion';

const MotionSection = motion.section;

function AnimatedSection({ children, className = '', delay = 0 }) {
  return (
    <MotionSection
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay }}
      className={`w-full ${className}`}
    >
      {children}
    </MotionSection>
  );
}

export default AnimatedSection;
