import React from 'react';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
}

export const Loader: React.FC<LoaderProps> = ({ size = 'md', fullScreen = false }) => {
  const sizes = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4',
  };

  const loader = (
    <div className={`relative inline-flex ${sizes[size]}`}>
      <div className={`absolute w-full h-full rounded-full border-border-subtle ${sizes[size]}`}></div>
      <div className={`absolute w-full h-full rounded-full border-primary border-t-transparent animate-spin ${sizes[size]}`}></div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface/80 backdrop-blur-sm">
        {loader}
      </div>
    );
  }

  return loader;
};
