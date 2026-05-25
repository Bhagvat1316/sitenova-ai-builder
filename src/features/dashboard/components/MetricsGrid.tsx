import { useMemo } from 'react';
import { useProjectStore } from '@/store/project';
import { useProjectsQuery } from '@/hooks/useProjects';
import { Card } from '@/components/ui';
import { Folder, Globe, Code2 } from 'lucide-react';

export function MetricsGrid() {
  // Use state selectors to prevent unnecessary renders
  const activeWorkspaceId = useProjectStore((s) => s.activeWorkspaceId);
  const { data: projects = [] } = useProjectsQuery(activeWorkspaceId);

  const stats = useMemo(() => {
    const wsProjects = projects;
    const totalProjects = wsProjects.length;
    const liveSites = wsProjects.filter((p: any) => p.status === 'published').length;
    const totalPages = wsProjects.reduce((sum: number, p: any) => sum + (p.pagesCount || 1), 0);

    return { totalProjects, liveSites, totalPages };
  }, [projects, activeWorkspaceId]);

  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {/* Total Projects */}
      <Card hoverEffect={false} className="p-6 bg-slate-900/10">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Projects</span>
          <Folder className="h-4.5 w-4.5 text-violet-400" />
        </div>
        <p className="text-3xl font-extrabold text-white mt-4">{stats.totalProjects}</p>
        <p className="text-[10px] text-slate-500 mt-1.5 font-medium">Active directories in this space</p>
      </Card>

      {/* Live Sites */}
      <Card hoverEffect={false} className="p-6 bg-slate-900/10">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Live Sites</span>
          <Globe className="h-4.5 w-4.5 text-cyan-400" />
        </div>
        <p className="text-3xl font-extrabold text-white mt-4">{stats.liveSites}</p>
        <p className="text-[10px] text-slate-500 mt-1.5 font-medium">Published cloud edge staging links</p>
      </Card>

      {/* Hydrated Nodes */}
      <Card hoverEffect={false} className="p-6 bg-slate-900/10">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hydrated Nodes</span>
          <Code2 className="h-4.5 w-4.5 text-fuchsia-400" />
        </div>
        <p className="text-3xl font-extrabold text-white mt-4">{stats.totalPages}</p>
        <p className="text-[10px] text-slate-500 mt-1.5 font-medium">Pre-rendered layout blocks mapped</p>
      </Card>
    </div>
  );
}
