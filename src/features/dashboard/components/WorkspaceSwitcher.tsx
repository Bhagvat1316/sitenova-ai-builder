import { useState } from 'react';
import { useProjectStore } from '@/store/project';
import { useToastStore } from '@/store/toast';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Plus } from 'lucide-react';

interface WorkspaceSwitcherProps {
  isSidebarOpen: boolean;
}

export function WorkspaceSwitcher({ isSidebarOpen }: WorkspaceSwitcherProps) {
  const [wsDropdownOpen, setWsDropdownOpen] = useState(false);
  const workspaces = useProjectStore((s) => s.workspaces);
  const activeWorkspaceId = useProjectStore((s) => s.activeWorkspaceId);
  const switchWorkspace = useProjectStore((s) => s.switchWorkspace);
  const addWorkspace = useProjectStore((s) => s.addWorkspace);
  const addToast = useToastStore((s) => s.addToast);

  const activeWs = workspaces.find((w) => w.id === activeWorkspaceId) || workspaces[0];

  const handleCreateWorkspace = () => {
    const name = window.prompt('Enter new workspace name:');
    if (name?.trim()) {
      addWorkspace(name.trim());
      addToast(`Workspace "${name}" created!`, 'success');
    }
  };

  if (!isSidebarOpen) {
    return (
      <div className="h-9 w-9 rounded-lg bg-violet-600/20 flex items-center justify-center text-violet-400 mx-auto font-bold border border-violet-500/20 text-sm select-none">
        {activeWs.name[0]}
      </div>
    );
  }

  return (
    <div className="relative flex-1">
      <button
        onClick={() => setWsDropdownOpen(!wsDropdownOpen)}
        className="w-full flex items-center justify-between rounded-lg bg-white/5 border border-white/5 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/10 transition-colors cursor-pointer"
      >
        <span className="truncate">{activeWs.name}</span>
        <ChevronRight
          className={`h-3 w-3 text-slate-500 transition-transform ${
            wsDropdownOpen ? 'rotate-90' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {wsDropdownOpen && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute top-11 left-0 right-0 z-50 rounded-xl border border-white/10 bg-slate-900/95 p-1.5 shadow-2xl backdrop-blur-md space-y-0.5"
          >
            {workspaces.map((ws) => (
              <button
                key={ws.id}
                onClick={() => {
                  switchWorkspace(ws.id);
                  setWsDropdownOpen(false);
                  addToast(`Switched to ${ws.name}`, 'info');
                }}
                className={`w-full text-left rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-all hover:bg-white/5 cursor-pointer ${
                  ws.id === activeWorkspaceId ? 'text-violet-400 bg-white/5' : 'text-slate-300'
                }`}
              >
                {ws.name}
              </button>
            ))}
            <div className="border-t border-white/5 pt-1.5 mt-1">
              <button
                onClick={() => {
                  setWsDropdownOpen(false);
                  handleCreateWorkspace();
                }}
                className="w-full flex items-center gap-1.5 text-left rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-violet-400 hover:bg-violet-600/10 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Create Workspace
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
