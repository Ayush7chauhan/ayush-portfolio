import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ 
  title, 
  subtitle, 
  alignment = 'left',
  className = '' 
}) => {
  const alignClass = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col mb-12 ${alignClass[alignment]} ${className}`}>
      {subtitle && (
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent font-semibold tracking-wider uppercase text-sm mb-3 relative"
        >
          {alignment === 'center' ? (
            <span className="flex items-center justify-center gap-4">
              <span className="w-8 h-px bg-accent/30"></span>
              {subtitle}
              <span className="w-8 h-px bg-accent/30"></span>
            </span>
          ) : alignment === 'right' ? (
            <span className="flex items-center justify-end gap-4">
              {subtitle}
              <span className="w-12 h-px bg-accent/30"></span>
            </span>
          ) : (
            <span className="flex items-center gap-4">
              <span className="w-12 h-px bg-accent/30"></span>
              {subtitle}
            </span>
          )}
        </motion.span>
      )}
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-5xl font-bold text-text-main relative inline-block tracking-tight"
      >
        {title}
      </motion.h2>
    </div>
  );
};
