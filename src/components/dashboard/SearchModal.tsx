import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, X, FolderOpen, LayoutTemplate, Settings, Wand2 } from 'lucide-react';
import { useUIStore } from '@/store/ui';
import { useProjectStore } from '@/store/project';
import { useProjectsQuery } from '@/hooks/useProjects';
import { useNavigate } from 'react-router-dom';

export const SearchModal: React.FC = () => {
  const { activeModal, closeModal, openModal } = useUIStore((s) => ({ activeModal: s.activeModal, closeModal: s.closeModal, openModal: s.openModal }));
  const activeWorkspaceId = useProjectStore(s => s.activeWorkspaceId);
  const { data: projects = [] } = useProjectsQuery(activeWorkspaceId);
  
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (activeModal === 'search') {
          closeModal();
        } else {
          openModal('search');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, openModal, closeModal]);

  if (activeModal !== 'search') return null;

  const actions = [
    { name: 'Generate with AI', icon: Wand2, action: () => { closeModal(); openModal('ai-generate'); } },
    { name: 'Go to Settings', icon: Settings, action: () => { closeModal(); navigate('/settings'); } },
    { name: 'Browse Templates', icon: LayoutTemplate, action: () => { closeModal(); navigate('/templates'); } },
  ];

  const filteredProjects = projects.filter((p: any) => p.name.toLowerCase().includes(query.toLowerCase()));
  const filteredActions = actions.filter((a: any) => a.name.toLowerCase().includes(query.toLowerCase()));

  const handleSelectProject = (projectId: string) => {
    closeModal();
    // Redirect user to the workspace builder with project details
    navigate(`/builder?id=${projectId}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[15vh]">
      {/* Backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeModal}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
      />

      {/* Dialog container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: -5 }}
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-slate-900/90 shadow-2xl backdrop-blur-xl"
      >
        {/* Search header input */}
        <div className="flex h-14 items-center gap-3 px-4 border-b border-white/5 bg-slate-950/40">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            autoFocus
            type="text"
            placeholder="Search projects, actions, settings... (Ctrl+K)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-hidden"
          />
          {query && (
            <button onClick={() => setQuery('')} className="rounded p-1 text-slate-500 hover:text-white transition-colors cursor-pointer">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Content list */}
        <div className="p-2 max-h-[350px] overflow-y-auto">
          {/* Actions Section */}
          {filteredActions.length > 0 && (
            <div className="mb-4">
              <span className="text-[10px] px-3 font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Commands & Navigation
              </span>
              <div className="space-y-0.5">
                {filteredActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={action.action}
                    className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-300 hover:bg-white/5 hover:text-white transition-all cursor-pointer"
                  >
                    <action.icon className="h-4 w-4 text-violet-400" />
                    {action.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Projects Section */}
          <div>
            <span className="text-[10px] px-3 font-bold uppercase tracking-wider text-slate-500 block mb-1">
              Projects
            </span>
            {filteredProjects.length > 0 ? (
              <div className="space-y-0.5">
                {filteredProjects.map((proj: any) => (
                  <button
                    key={proj.id}
                    onClick={() => handleSelectProject(proj.id)}
                    className="w-full flex items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-300 hover:bg-white/5 hover:text-white transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <FolderOpen className="h-4 w-4 text-cyan-400" />
                      <span>{proj.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono capitalize">
                      {proj.status}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <span className="text-xs text-slate-500">No projects match your query</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
