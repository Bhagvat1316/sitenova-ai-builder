import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProjectQuery } from '@/hooks/useProjects';
import { LivePreviewFrame } from '@/features/preview/LivePreviewFrame';
import { ArrowLeft, Monitor, Tablet, Smartphone } from 'lucide-react';

export default function PreviewPage() {
  const { siteId } = useParams<{ siteId: string }>();
  const { data: getProject, isLoading } = useProjectQuery(siteId);
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  if (isLoading) {
    return <div className="flex h-screen w-screen items-center justify-center bg-slate-950 text-white">Loading...</div>;
  }

  if (!getProject) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-slate-950 text-white flex-col gap-4">
        <h1 className="text-xl font-bold">Project Not Found</h1>
        <Link to="/dashboard" className="text-violet-400 hover:text-violet-300 text-sm">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen flex-col bg-slate-950 overflow-hidden">
      {/* Top Bar Navigation exclusively for preview inspection */}
      <header className="h-12 border-b border-white/5 bg-slate-950 flex items-center justify-between px-4 shrink-0 z-50">
        <div className="flex items-center gap-3">
          <Link to={`/builder/${siteId}`} className="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Editor
          </Link>
          <div className="h-4 w-px bg-white/10 mx-1" />
          <span className="text-xs font-extrabold text-white">{getProject.name} (Preview)</span>
        </div>

        <div className="flex items-center gap-1 bg-slate-900 border border-white/5 rounded-xl p-1">
          <button
            onClick={() => setDeviceMode('desktop')}
            className={`p-1.5 rounded-lg transition-colors ${deviceMode === 'desktop' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            <Monitor className="h-4 w-4" />
          </button>
          <button
            onClick={() => setDeviceMode('tablet')}
            className={`p-1.5 rounded-lg transition-colors ${deviceMode === 'tablet' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            <Tablet className="h-4 w-4" />
          </button>
          <button
            onClick={() => setDeviceMode('mobile')}
            className={`p-1.5 rounded-lg transition-colors ${deviceMode === 'mobile' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            <Smartphone className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Render standalone preview using JSON registry renderer */}
      <div className="flex-1 overflow-auto bg-slate-900/30">
        <LivePreviewFrame 
          schema={getProject.schema || []} 
          deviceMode={deviceMode}
          isStandalone={true}
        />
      </div>
    </div>
  );
}
