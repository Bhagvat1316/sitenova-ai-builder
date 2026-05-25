import { Card } from '@/components/ui';

export function TemplateSkeleton() {
  return (
    <Card className="p-0 overflow-hidden flex flex-col h-full bg-slate-900/10 border-white/5 relative select-none">
      {/* simulated aspect preview */}
      <div className="aspect-[16/10] w-full bg-slate-950/40 animate-pulse border-b border-white/5 flex items-center justify-center p-5">
        <div className="w-11/12 h-5/6 rounded-xl bg-slate-900/40 border border-white/5 p-3 flex flex-col justify-between">
          <div className="flex justify-between items-center pb-2">
            <div className="h-2 w-10 bg-slate-800 rounded animate-pulse" />
            <div className="h-1.5 w-4 bg-slate-800 rounded animate-pulse" />
          </div>
          <div className="space-y-1.5 my-2">
            <div className="h-2 w-2/3 bg-slate-800/60 rounded animate-pulse" />
            <div className="h-1.5 w-full bg-slate-800/40 rounded animate-pulse" />
          </div>
          <div className="h-4 w-1/3 bg-slate-800/60 rounded self-center animate-pulse" />
        </div>
      </div>

      {/* Details mock */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex gap-2">
            <div className="h-3 w-16 bg-slate-850 rounded animate-pulse" />
            <div className="h-3 w-12 bg-slate-850 rounded animate-pulse" />
          </div>
          <div className="h-4 w-3/4 bg-slate-800 rounded animate-pulse" />
          <div className="space-y-1 pt-1">
            <div className="h-2.5 w-full bg-slate-850 rounded animate-pulse" />
            <div className="h-2.5 w-5/6 bg-slate-850 rounded animate-pulse" />
          </div>
        </div>

        {/* Footer info mock */}
        <div className="flex justify-between items-center border-t border-white/5 pt-4">
          <div className="flex gap-3">
            <div className="h-3.5 w-16 bg-slate-850 rounded animate-pulse" />
            <div className="h-3.5 w-10 bg-slate-850 rounded animate-pulse" />
          </div>
          <div className="h-4.5 w-20 bg-slate-800 rounded animate-pulse" />
        </div>
      </div>
    </Card>
  );
}
