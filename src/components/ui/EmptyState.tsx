import React from 'react';
import { motion } from 'framer-motion';
import { fadeUpVariant, getAccessibleSpring } from '@/lib/animations';
import { useReducedMotion } from 'framer-motion';
import { Button } from './Button';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  primaryAction,
  secondaryAction,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const spring = getAccessibleSpring(shouldReduceMotion);

  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      animate="visible"
      transition={spring}
      className="flex flex-col items-center justify-center p-12 text-center w-full min-h-[40vh] border border-dashed border-white/10 rounded-3xl bg-slate-900/10"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-600/10 text-violet-400 mb-6 shadow-[0_0_40px_-10px_rgba(139,92,246,0.3)]">
        {icon}
      </div>
      
      <h3 className="text-xl font-extrabold text-white tracking-tight mb-2">
        {title}
      </h3>
      
      <p className="text-sm font-medium text-slate-400 max-w-[400px] leading-relaxed mb-8">
        {description}
      </p>

      {(primaryAction || secondaryAction) && (
        <div className="flex items-center gap-3">
          {secondaryAction && (
            <Button variant="outline" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          )}
          {primaryAction && (
            <Button variant="premium" leftIcon={primaryAction.icon} onClick={primaryAction.onClick}>
              {primaryAction.label}
            </Button>
          )}
        </div>
      )}
    </motion.div>
  );
};
