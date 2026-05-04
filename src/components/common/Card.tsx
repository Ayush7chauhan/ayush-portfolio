import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface CardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hoverable = false,
  glass = false,
  ...props 
}) => {
  const baseStyle = "rounded-2xl border border-border-subtle overflow-hidden";
  const hoverStyle = hoverable ? "transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.1)] hover:-translate-y-1 hover:border-primary/50 group" : "";
  const bgStyle = glass 
    ? "bg-card/70 backdrop-blur-xl" 
    : "bg-surface";

  return (
    <motion.div 
      className={`${baseStyle} ${bgStyle} ${hoverStyle} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
