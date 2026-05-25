import { useTransition } from 'react';
import { motion } from 'framer-motion';
import { useProjectStore } from '@/store/project';
import { useProjectsQuery, useDeleteProjectMutation } from '@/hooks/useProjects';
import { useToastStore } from '@/store/toast';
import { Card, Button } from '@/components/ui';
import { EmptyState } from '@/components/ui/EmptyState';
import { Trash2, ExternalLink, Sparkles, Clock, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProjectsListProps {
  isLoading?: boolean;
}

export function ProjectsList({ isLoading = false }: ProjectsListProps) {
  const activeWorkspaceId = useProjectStore((s) => s.activeWorkspaceId);
  const { data: workspaceProjects = [], isLoading: isLoadingQuery } = useProjectsQuery(activeWorkspaceId);
  const deleteMutation = useDeleteProjectMutation();
  
  const addToast = useToastStore((s) => s.addToast);
  const navigate = useNavigate();

  const [isPending, startTransition] = useTransition();

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      startTransition(() => {
        deleteMutation.mutate(id);
      });
      addToast(`Project "${name}" deleted.`, 'success');
    }
  };

  // Skeleton Loader component
  if (isLoading || isPending || isLoadingQuery) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((idx) => (
          <div key={idx} className="rounded-2xl border border-white/5 bg-slate-900/10 p-6 space-y-6 animate-pulse">
            <div className="flex justify-between items-center">
              <div className="h-4.5 w-16 bg-white/5 rounded-full" />
              <div className="h-3.5 w-16 bg-white/5 rounded-xs" />
            </div>
            <div className="space-y-2 pt-2">
              <div className="h-4 w-3/4 bg-white/5 rounded-xs" />
              <div className="h-3 w-1/2 bg-white/5 rounded-xs" />
            </div>
            <div className="flex justify-between items-center border-t border-white/5 pt-4 mt-6">
              <div className="h-8 w-24 bg-white/5 rounded-lg" />
              <div className="h-8 w-8 bg-white/5 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Empty State
  if (workspaceProjects.length === 0) {
    return (
      <EmptyState
        icon={<Globe className="h-6 w-6" />}
        title="No projects found"
        description="This workspace directory is empty. Generate a visual draft using the AI generator to get started."
        primaryAction={{
          label: 'Generate Layout',
          onClick: () => navigate('/ai-generator'),
          icon: <Sparkles className="h-4 w-4" />
        }}
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {workspaceProjects.map((proj) => (
        <motion.div
          key={proj.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col"
        >
          <Card
            glow
            glowColor={proj.status === 'published' ? 'violet' : 'cyan'}
            className="p-6 bg-slate-900/20 flex flex-col justify-between h-full group"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border ${
                    proj.status === 'published'
                      ? 'bg-violet-600/10 border-violet-500/25 text-violet-400'
                      : 'bg-slate-800/50 border-white/5 text-slate-400'
                  }`}
                >
                  {proj.status}
                </span>
                <span className="text-[10px] text-slate-500 font-medium flex items-center gap-1.5">
                  <Clock className="h-3 w-3" />
                  {proj.updatedAt}
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white group-hover:text-violet-400 transition-colors">
                  {proj.name}
                </h4>
                <p className="text-[10px] text-slate-500 font-medium">{proj.pagesCount} layouts mapped</p>
              </div>

              {proj.url && (
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] text-violet-400 hover:text-white transition-colors"
                >
                  {proj.url.replace('https://', '')}
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            <div className="flex justify-between items-center border-t border-white/5 pt-4 mt-6">
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate(`/builder?id=${proj.id}`)}
              >
                Open Builder
              </Button>
              <button
                onClick={() => handleDelete(proj.id, proj.name)}
                className="rounded-lg p-1.5 border border-white/5 hover:border-red-500/20 hover:text-red-400 bg-white/5 transition-all cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
