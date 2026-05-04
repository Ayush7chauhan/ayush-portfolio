import React, { forwardRef } from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const defaultId = React.useId();
    const inputId = id || defaultId;

    return (
      <div className="w-full flex flex-col gap-1.5 mb-4">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-text-main">
            {label}
          </label>
        )}
        <textarea
          id={inputId}
          ref={ref}
          className={`w-full px-4 py-3 rounded-lg border bg-card/50 backdrop-blur-sm transition-all duration-200 outline-none focus:ring-2 focus:ring-primary/20 min-h-[120px] resize-y ${
            error 
              ? 'border-red-300 focus:border-red-500' 
              : 'border-border-subtle hover:border-slate-300 focus:border-primary'
          } ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
