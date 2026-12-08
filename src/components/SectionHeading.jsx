import { motion } from 'framer-motion';

const MotionDiv = motion.div;

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const centered = align === 'center';

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <p className="text-eyebrow mb-2" style={{ color: 'var(--accent)' }}>
          {eyebrow}
        </p>
      )}
      <h2 className="text-page-heading" style={{ color: 'var(--text-primary)' }}>
        {title}
      </h2>
      {description && (
        <p
          className="text-body mt-3 whitespace-pre-line"
          style={{ color: 'var(--text-secondary)' }}
        >
          {description}
        </p>
      )}
    </MotionDiv>
  );
}

export default SectionHeading;
