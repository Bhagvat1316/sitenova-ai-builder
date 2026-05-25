import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollLock } from '@/hooks/useScrollLock';
import { useFocusTrap } from '@/hooks/useFocusTrap';

interface OverlayProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  zIndex?: number;
  preventCloseOnOutsideClick?: boolean;
}

export const Overlay: React.FC<OverlayProps> = ({ 
  isOpen, 
  onClose, 
  children, 
  zIndex = 100,
  preventCloseOnOutsideClick = false 
}) => {
  const [mounted, setMounted] = useState(false);
  const containerRef = useFocusTrap(isOpen);
  useScrollLock(isOpen);

  useEffect(() => {
    setMounted(true);
    
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 flex items-center justify-center p-4 sm:p-6" 
          style={{ zIndex }}
        >
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
            onClick={() => !preventCloseOnOutsideClick && onClose()}
          />
          
          {/* Content Wrapper for Focus Trap */}
          <div ref={containerRef} className="relative z-10 w-full outline-none" tabIndex={-1}>
            {children}
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
