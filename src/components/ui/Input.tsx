import React, { useId } from 'react';
import { AlertCircle } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  className = '',
  error,
  label,
  leftIcon,
  rightIcon,
  ...props
}, ref) => {
  const generatedId = useId();
  const inputId = props.id || generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="w-full relative space-y-1.5 text-left">
      {label && (
        <label htmlFor={inputId} className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {leftIcon}
          </div>
        )}
      <input
        ref={ref}
        className={`w-full h-10 px-3 rounded-lg border outline-none transition-all duration-200 text-sm
          ${leftIcon ? 'pl-9' : ''} ${rightIcon ? 'pr-9' : ''} ${error && rightIcon ? 'pr-16' : ''}
          ${error 
            ? 'border-red-500 bg-red-50/50 dark:bg-red-500/10 focus-visible:ring-2 focus-visible:ring-red-500' 
            : 'border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 focus-visible:ring-2 focus-visible:ring-violet-500'
          }
          disabled:opacity-50 disabled:cursor-not-allowed
          placeholder:text-slate-400 dark:text-white
          ${className}`}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {rightIcon && (
        <div className={`absolute ${error ? 'right-9' : 'right-3'} top-1/2 -translate-y-1/2 text-slate-400 z-10`}>
          {rightIcon}
        </div>
      )}
      {error && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 pointer-events-none z-10">
          <AlertCircle className="h-4 w-4" />
        </div>
      )}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 text-[11px] font-medium text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
