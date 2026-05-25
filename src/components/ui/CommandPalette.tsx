import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, LayoutDashboard, Settings, FileText, Plus, LogOut, ArrowRight, Clock } from 'lucide-react';
import { scaleInVariant, getAccessibleSpring } from '@/lib/animations';
import { Overlay } from '@/components/ui/OverlayProvider';
import { useReducedMotion } from 'framer-motion';
import { useVirtualizer } from '@tanstack/react-virtual';

interface CommandAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  group: 'Navigation' | 'Actions' | 'Recent';
  onAction: () => void;
}

export const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const shouldReduceMotion = useReducedMotion();
  const spring = getAccessibleSpring(shouldReduceMotion);

  const actions: CommandAction[] = [
    { id: 'dashboard', label: 'Go to Dashboard', group: 'Navigation', icon: <LayoutDashboard className="h-4 w-4" />, onAction: () => navigate('/dashboard') },
    { id: 'settings', label: 'Go to Settings', group: 'Navigation', icon: <Settings className="h-4 w-4" />, onAction: () => navigate('/settings') },
    { id: 'templates', label: 'Browse Templates', group: 'Navigation', icon: <FileText className="h-4 w-4" />, onAction: () => navigate('/templates') },
    { id: 'new-project', label: 'Generate AI Website', group: 'Actions', icon: <Plus className="h-4 w-4" />, onAction: () => navigate('/ai-generator') },
    { id: 'logout', label: 'Log out', group: 'Actions', icon: <LogOut className="h-4 w-4" />, onAction: () => navigate('/auth/login') },
    { id: 'recent-1', label: 'TechNova Startup Template', group: 'Recent', icon: <Clock className="h-4 w-4" />, onAction: () => navigate('/builder/p-1') },
    { id: 'recent-2', label: 'Creative Portfolio', group: 'Recent', icon: <Clock className="h-4 w-4" />, onAction: () => navigate('/builder/p-2') },
  ];

  const filteredActions = actions.filter(a => a.label.toLowerCase().includes(search.toLowerCase()));

  const groupedActions = filteredActions.reduce((acc, action) => {
    if (!acc[action.group]) acc[action.group] = [];
    acc[action.group].push(action);
    return acc;
  }, {} as Record<string, CommandAction[]>);

  const flatGroupedActions = Object.values(groupedActions).flat();

  type ListItem = 
    | { type: 'header'; label: string }
    | { type: 'action'; globalIndex: number; action: CommandAction };

  const virtualizedItems: ListItem[] = [];
  let currentIndex = 0;
  Object.entries(groupedActions).forEach(([groupName, groupActions]) => {
    virtualizedItems.push({ type: 'header', label: groupName });
    groupActions.forEach((action) => {
      virtualizedItems.push({ type: 'action', globalIndex: currentIndex, action });
      currentIndex++;
    });
  });

  const virtualizer = useVirtualizer({
    count: virtualizedItems.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 44,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % flatGroupedActions.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + flatGroupedActions.length) % flatGroupedActions.length);
      } else if (e.key === 'Enter' && flatGroupedActions.length > 0) {
        e.preventDefault();
        flatGroupedActions[selectedIndex].onAction();
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredActions, selectedIndex]);

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  return (
    <Overlay isOpen={isOpen} onClose={() => setIsOpen(false)} zIndex={110}>
      <motion.div
        variants={scaleInVariant}
        initial="hidden"
        animate="visible"
        exit="exit"
        transition={spring}
        className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-premium border border-slate-200 dark:bg-slate-900 dark:border-white/10"
      >
          <div className="flex items-center border-b border-slate-200 dark:border-white/10 px-4 py-3">
            <Search className="h-5 w-5 text-slate-400 mr-3" />
            <input
              ref={inputRef}
              type="text"
              className="flex-1 bg-transparent text-slate-900 dark:text-white outline-none placeholder:text-slate-400"
              placeholder="Type a command or search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="flex gap-1 ml-3">
              <kbd className="hidden sm:inline-flex items-center gap-1 rounded border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-800 px-1.5 font-mono text-[10px] font-medium text-slate-500 dark:text-slate-400">
                ESC
              </kbd>
            </div>
          </div>

          <div className="p-2 h-[350px]">
          {flatGroupedActions.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              No results found for "{search}"
            </div>
          ) : (
            <div ref={scrollRef} className="h-full w-full overflow-auto scroll-smooth">
              <div
                style={{
                  height: `${virtualizer.getTotalSize()}px`,
                  width: '100%',
                  position: 'relative',
                }}
              >
                {virtualizer.getVirtualItems().map((virtualRow: any) => {
                  const item = virtualizedItems[virtualRow.index];
                  
                  if (item.type === 'header') {
                    return (
                      <div
                        key={virtualRow.index}
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: `${virtualRow.size}px`,
                          transform: `translateY(${virtualRow.start}px)`,
                        }}
                        className="px-3 flex items-end pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500"
                      >
                        {item.label}
                      </div>
                    );
                  }

                  const { action, globalIndex } = item;
                  const isSelected = globalIndex === selectedIndex;

                  return (
                    <div
                      key={virtualRow.index}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: `${virtualRow.size}px`,
                        transform: `translateY(${virtualRow.start}px)`,
                      }}
                      className="px-1"
                    >
                      <button
                        className={`w-full h-[40px] flex items-center justify-between px-3 rounded-lg text-sm text-left transition-colors ${
                          isSelected 
                            ? 'bg-violet-600 text-white dark:bg-violet-500/20 dark:text-violet-300' 
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                        }`}
                        onClick={() => {
                          action.onAction();
                          setIsOpen(false);
                        }}
                        onMouseEnter={() => setSelectedIndex(globalIndex)}
                      >
                        <div className="flex items-center gap-3">
                          <span className={isSelected ? 'text-violet-200 dark:text-violet-400' : 'text-slate-400'}>
                            {action.icon}
                          </span>
                          <span className="font-medium">{action.label}</span>
                        </div>
                        {isSelected && <ArrowRight className="h-4 w-4 opacity-50" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </Overlay>
  );
};
