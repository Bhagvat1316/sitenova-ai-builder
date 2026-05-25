import { useProjectStore } from '@/store/project';
import { useProjectsQuery } from '@/hooks/useProjects';
import { Card, Button } from '@/components/ui';
import { Globe, ExternalLink, Activity, Users, Settings } from 'lucide-react';

export function DeploymentsList() {
  const activeWorkspaceId = useProjectStore((s) => s.activeWorkspaceId);
  const { data: projects = [] } = useProjectsQuery(activeWorkspaceId);

  // Filter only published projects for this workspace
  const publishedProjects = projects.filter(
    (p: any) => p.workspaceId === activeWorkspaceId && p.status === 'published'
  );

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div className="border-b border-white/5 pb-6">
        <h1 className="text-2xl font-black text-white">Active Deployments</h1>
        <p className="text-xs text-slate-400 mt-1">
          Manage custom edge cloud staging endpoints, hosting configs, and visit stats.
        </p>
      </div>

      {publishedProjects.length > 0 ? (
        <div className="space-y-6">
          {publishedProjects.map((proj: any) => (
            <Card key={proj.id} hoverEffect={false} className="p-6 bg-slate-900/10 space-y-6">
              {/* Site Details Title */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-violet-600/20 p-2.5 text-violet-400 border border-violet-500/15">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white leading-none">{proj.name}</h3>
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] text-violet-400 hover:text-white transition-colors mt-2"
                    >
                      {proj.url?.replace('https://', '')}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-green-500/10 border border-green-500/20 px-2.5 py-0.5 text-[9px] font-bold text-green-400 flex items-center gap-1.5 uppercase tracking-wider">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-ping" />
                    Active Edge
                  </span>
                </div>
              </div>

              {/* Simulated Stats metrics */}
              <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 border-t border-white/5 pt-6 mt-6">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-cyan-400" />
                    Total Visitors
                  </span>
                  <p className="text-lg font-extrabold text-white">1,429 visits</p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Activity className="h-3.5 w-3.5 text-green-400" />
                    Server Uptime
                  </span>
                  <p className="text-lg font-extrabold text-white">99.98% uptime</p>
                </div>

                <div className="col-span-2 sm:col-span-1 flex items-center justify-end">
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={<Settings className="h-4 w-4 text-violet-400" />}
                    iconPosition="left"
                  >
                    Configure Domain
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* Empty State */
        <Card
          hoverEffect={false}
          className="py-12 border-dashed border-white/10 flex flex-col items-center justify-center text-center space-y-4"
        >
          <div className="h-10 w-10 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-slate-500">
            <Globe className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-white">No active deployments</h4>
            <p className="text-[10px] text-slate-500 max-w-xs leading-relaxed">
              None of your projects in this workspace directory are currently published. Launch the builder to compile templates.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
