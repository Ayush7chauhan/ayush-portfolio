import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'slate';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  icon,
  variant = 'primary',
  className = ''
}) => {
  const variants = {
    primary: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200 border-transparent',
    secondary: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200 border-transparent',
    outline: 'bg-transparent text-text-main border-slate-300 dark:border-slate-700 border',
    slate: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-transparent font-semibold',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${variants[variant]} ${className}`}>
      {icon && <span className="mr-1.5">{icon}</span>}
      {children}
    </span>
  );
};
