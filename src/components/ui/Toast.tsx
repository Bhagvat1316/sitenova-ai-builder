import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useToastStore } from '@/store/toast';
import { getAccessibleSpring, fadeUpVariant } from '@/lib/animations';

export const ToastProvider: React.FC = () => {
  const { toasts, removeToast } = useToastStore();

  const icons = {
    success: <CheckCircle className="h-4.5 w-4.5 text-green-400" />,
    error: <AlertCircle className="h-4.5 w-4.5 text-red-400" />,
    info: <Info className="h-4.5 w-4.5 text-blue-400" />,
  };

  const colors = {
    success: 'border-green-500/20 bg-slate-950/80 text-green-200',
    error: 'border-red-500/20 bg-slate-950/80 text-red-200',
    info: 'border-blue-500/20 bg-slate-950/80 text-blue-200',
  };

  const shouldReduceMotion = useReducedMotion();
  const spring = getAccessibleSpring(shouldReduceMotion);

  return (
    <div className="fixed bottom-6 right-6 z-[120] flex flex-col gap-2.5 max-w-sm w-full">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={spring}
            className={`flex items-center justify-between border rounded-xl p-4 shadow-2xl backdrop-blur-md ${colors[toast.type]}`}
          >
            <div className="flex items-center gap-3">
              {icons[toast.type]}
              <span className="text-xs font-semibold">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="rounded-lg p-1 hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
