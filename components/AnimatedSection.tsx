import React from 'react';
import { motion, Variants } from 'framer-motion';
import { fadeInUp } from '../lib/animations';

interface AnimatedSectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  variant?: Variants;
}

export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  id,
  children,
  className = '',
  variant = fadeInUp
}) => {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={variant}
      className={className}
    >
      {children}
    </motion.section>
  );
};
