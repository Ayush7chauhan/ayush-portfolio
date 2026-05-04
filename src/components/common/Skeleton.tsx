import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface SkeletonProps extends HTMLMotionProps<"div"> {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`bg-surface animate-pulse rounded-md ${className}`}
      {...props}
    />
  );
};
