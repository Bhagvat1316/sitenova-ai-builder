import { Suspense, useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Heart, Layers, Play, Settings, ShieldCheck, Globe, BadgeInfo, Compass } from 'lucide-react';
import { templateRegistry } from '@/features/templates/services/templateRegistry';
import { useTemplateStore } from '@/store/templates';
import { useProjectStore } from '@/store/project';
import { useCreateProjectMutation } from '@/hooks/useProjects';
import { useBuilderStore } from '@/store/builder';
import { useToastStore } from '@/store/toast';
import { getComponentFromRegistry } from '@/builder/registry';
import type { NodeSchema } from '@/store/builder';
import { Button, Card } from '@/components/ui';

export default function TemplateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const toggleLike = useTemplateStore((s) => s.toggleLikeTemplate);
  const isLiked = useTemplateStore((s) => s.likedTemplateIds.includes(id || ''));

  const activeWorkspaceId = useProjectStore((s) => s.activeWorkspaceId);
  const createMutation = useCreateProjectMutation();
  const setBuilderSchema = useBuilderStore((s) => s.setSchema);
  const addToast = useToastStore((s) => s.addToast);

  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  
  // Dynamic async schema states
  const [schema, setSchema] = useState<NodeSchema[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const template = id ? templateRegistry.get(id) : undefined;

  useEffect(() => {
    if (!template) return;
    
    setIsLoading(true);
    templateRegistry.loadSchema(template.id)
      .then((loadedSchema) => {
        setSchema(loadedSchema);
      })
      .catch((err) => {
        console.error(err);
        addToast('Error loading component schema details.', 'error');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [template, addToast, id]); // Run whenever template ID params switch

  if (!template) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
        <div className="rounded-2xl bg-red-950/20 p-4 border border-red-500/20 mb-4 text-red-400">
          <BadgeInfo className="h-8 w-8" />
        </div>
        <h3 className="text-base font-extrabold text-white">Template Not Found</h3>
        <p className="text-xs text-slate-500 font-semibold max-w-xs mt-1">
          The requested template ID does not exist in our registry database.
        </p>
        <Link to="/templates" className="mt-6">
          <Button variant="ghost" size="sm" className="flex items-center gap-1 text-xs">
            <ArrowLeft className="h-4 w-4" />
            Back to Gallery
          </Button>
        </Link>
      </div>
    );
  }

  const handleClone = async () => {
    if (isLoading) return;
    try {
      const newProject = await createMutation.mutateAsync({
        name: `My ${template.title}`,
        workspaceId: activeWorkspaceId,
        schema: schema,
        status: 'draft',
        pagesCount: 1,
        updatedAt: new Date().toISOString(),
      });
      setBuilderSchema(schema);
      addToast(`"${template.title}" cloned successfully! Builder initialized.`, 'success');
      navigate(`/builder/${newProject.id}`);
    } catch (err) {
      addToast('Failed to create project from template.', 'error');
    }
  };

  // Resolve related templates recommended grid lists from registry service API
  const relatedTemplates = templateRegistry.getRelated(template.id, 3);

  return (
    <div className="space-y-12 text-left max-w-7xl mx-auto px-1 pb-16">
      {/* Breadcrumbs navigation header */}
      <div className="flex items-center justify-between">
        <Link
          to="/templates"
          className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors animate-pulse"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Gallery
        </Link>

        <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase select-none font-mono">
          ID: {template.id}
        </span>
      </div>

      {/* Dynamic details split layout grid */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left column specifications card */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="p-6 bg-slate-900/10 border-white/5 space-y-6 relative overflow-hidden">
            {template.featured && (
              <span className="absolute top-4 right-4 rounded-full bg-violet-600/90 border border-violet-500/20 px-2.5 py-0.5 text-[8px] font-bold text-white uppercase tracking-wider flex items-center gap-1 shadow-lg shadow-violet-600/10">
                <Star className="h-2.5 w-2.5 fill-current" />
                Featured Template
              </span>
            )}

            {/* Template Header details */}
            <div className="space-y-2">
              <span className="rounded bg-violet-600/10 border border-violet-500/20 px-2.5 py-1 text-[9px] font-bold text-violet-400 uppercase tracking-widest inline-block select-none">
                {template.category}
              </span>
              <h1 className="text-2xl font-black text-white leading-tight">{template.title}</h1>
              <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold pt-1">
                <span>Created by <strong className="text-slate-350">{template.author}</strong></span>
                <span className="w-1 h-1 rounded-full bg-slate-800" />
                <span>Theme: <strong className="text-slate-350">{template.theme}</strong></span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              {template.description}
            </p>

            {/* Tags Pills Section */}
            <div className="space-y-2">
              <h4 className="text-[10px] text-slate-500 font-bold uppercase tracking-wider select-none">Target Tags</h4>
              <div className="flex flex-wrap gap-1.5">
                {template.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-slate-900 border border-white/5 px-2 py-0.5 text-[10px] text-slate-400 font-bold"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions Panel */}
            <div className="flex gap-3 pt-2">
              <Button
                variant="primary"
                onClick={handleClone}
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-95 text-white font-bold text-xs flex items-center justify-center gap-2 py-2.5 rounded-xl shadow-lg shadow-violet-600/15 disabled:opacity-50"
              >
                <Play className="h-4 w-4 fill-current" />
                {isLoading ? 'Fetching Modules...' : 'Use Template & Edit'}
              </Button>

              <button
                onClick={() => toggleLike(template.id)}
                className={`rounded-xl border p-2.5 backdrop-blur-md transition-all active:scale-95 flex items-center justify-center ${
                  isLiked
                    ? 'bg-red-500/20 border-red-500/30 text-red-400'
                    : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white hover:bg-slate-900/90'
                }`}
              >
                <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
            </div>
          </Card>

          {/* Quick Metrics specs */}
          <Card className="p-6 bg-slate-900/10 border-white/5 space-y-4">
            <h3 className="text-xs font-black text-white uppercase tracking-wider">Specifications</h3>
            
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl bg-slate-900/40 border border-white/5 p-3 flex flex-col justify-between">
                <span className="text-[10px] text-slate-500 font-bold uppercase select-none">Complexity</span>
                <span className="text-white font-bold mt-1 text-xs">{template.difficulty}</span>
              </div>
              <div className="rounded-xl bg-slate-900/40 border border-white/5 p-3 flex flex-col justify-between">
                <span className="text-[10px] text-slate-500 font-bold uppercase select-none">Section Blocks</span>
                <span className="text-white font-bold mt-1 text-xs flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-violet-400" />
                  {template.componentsCount} Count
                </span>
              </div>
            </div>

            {/* Quality Checklist */}
            <div className="space-y-2 pt-2 border-t border-white/5">
              {[
                { label: 'Responsive Mobile Layouts Built-in', icon: Globe },
                { label: 'Dynamic JSON Component Registry Matching', icon: Settings },
                { label: 'Verified Webflow/Framer Speed Performance', icon: ShieldCheck },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-[11px] text-slate-400 font-medium">
                  <item.icon className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Dynamic segments list */}
          <Card className="p-6 bg-slate-900/10 border-white/5 space-y-4">
            <h3 className="text-xs font-black text-white uppercase tracking-wider">Included Component Sections</h3>
            
            {isLoading ? (
              // Skeletal checklist placeholders
              <div className="space-y-2">
                {Array.from({ length: template.componentsCount }).map((_, idx) => (
                  <div key={idx} className="h-10 w-full bg-slate-900/30 rounded-xl animate-pulse border border-white/5" />
                ))}
              </div>
            ) : (
              // Schema list layout output
              <div className="space-y-2">
                {schema.map((section, index) => (
                  <div
                    key={section.id}
                    className="flex items-center justify-between rounded-xl bg-slate-900/40 border border-white/5 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-5 w-5 items-center justify-center rounded bg-slate-900 border border-white/10 text-[10px] font-bold text-violet-400">
                        {index + 1}
                      </span>
                      <span className="text-xs font-bold text-white">
                        {section.type.replace('Section', '')}
                      </span>
                    </div>
                    <span className="text-[9px] text-slate-500 font-bold uppercase select-none font-mono">
                      ID: {section.id.split('-').pop()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Right column sandbox interactive simulator */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5 select-none">
              <Globe className="h-4 w-4 text-violet-400" />
              Interactive Canvas Sandbox
            </h3>

            {/* Viewport Width toggles */}
            <div className="flex items-center gap-1.5 rounded-lg border border-white/5 bg-slate-900/50 p-1">
              <button
                onClick={() => setPreviewDevice('desktop')}
                className={`rounded px-2.5 py-1 text-[10px] font-bold transition-all ${
                  previewDevice === 'desktop' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Desktop
              </button>
              <button
                onClick={() => setPreviewDevice('mobile')}
                className={`rounded px-2.5 py-1 text-[10px] font-bold transition-all ${
                  previewDevice === 'mobile' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Mobile
              </button>
            </div>
          </div>

          {/* Sandboxed responsive preview simulation frame */}
          <div className="rounded-2xl border border-white/10 bg-slate-950 p-6 flex justify-center min-h-[520px] max-h-[750px] overflow-y-auto relative">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 pointer-events-none" />
            
            {isLoading ? (
              // Dynamic compile loader
              <div className="flex flex-col items-center justify-center p-12 text-center h-[40vh] z-10">
                <div className="h-7 w-7 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
                <span className="text-[10px] text-slate-500 font-bold mt-4 select-none">Compiling layout modules...</span>
              </div>
            ) : (
              // Resolved dynamic interactive sections frame
              <motion.div
                layout
                transition={{ type: 'spring', damping: 25 }}
                className={`bg-slate-950 border border-white/5 shadow-2xl rounded-xl overflow-y-auto shrink-0 ${
                  previewDevice === 'desktop' ? 'w-full' : 'w-[375px]'
                }`}
              >
                <div className="divide-y divide-white/5 w-full">
                  {schema.map((node) => {
                    const Component = getComponentFromRegistry(node.type);
                    if (!Component) return null;

                    return (
                      <Suspense
                        key={node.id}
                        fallback={
                          <div className="p-12 text-center animate-pulse text-[10px] text-slate-500 font-semibold border-b border-dashed border-white/5">
                            Loading Preview Segment...
                          </div>
                        }
                      >
                        <Component {...node.props} />
                      </Suspense>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Related Templates Grid Section */}
      {relatedTemplates.length > 0 && (
        <section className="space-y-6 pt-10 border-t border-white/5">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-violet-400" />
            <h2 className="text-base font-extrabold text-white">Related Project Templates</h2>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTemplates.map((relTpl) => {
              const relGlowColor =
                relTpl.category === 'SaaS'
                  ? 'violet'
                  : relTpl.category === 'Portfolio' || relTpl.category === 'Agency'
                  ? 'fuchsia'
                  : relTpl.category === 'Resume'
                  ? 'cyan'
                  : 'emerald';

              return (
                <motion.div
                  key={relTpl.id}
                  whileHover={{ y: -4 }}
                  onClick={() => navigate(`/templates/${relTpl.id}`)}
                  className="flex flex-col h-full cursor-pointer text-left group"
                >
                  <Card
                    glow
                    glowColor={relGlowColor}
                    className="p-0 overflow-hidden flex flex-col h-full bg-slate-900/10 border-white/5 hover:border-violet-500/20 transition-colors"
                  >
                    {/* Visual wireframe placeholder */}
                    <div className={`aspect-[16/10] w-full relative overflow-hidden flex items-center justify-center p-4 bg-gradient-to-tr ${relTpl.image}`}>
                      <div className="absolute inset-0 bg-radial opacity-20 from-violet-500/10 to-transparent" />
                      <div className="w-11/12 h-5/6 rounded-lg bg-slate-950/80 border border-white/10 p-2 flex flex-col justify-between shadow-lg">
                        <div className="flex justify-between items-center border-b border-white/5 pb-1">
                          <div className="h-1.5 w-6 bg-white/5 rounded" />
                        </div>
                        <div className="h-2.5 w-3/4 bg-violet-600/10 rounded" />
                      </div>
                    </div>

                    {/* Details content */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="rounded bg-violet-600/10 border border-violet-500/10 px-2 py-0.5 text-[8px] font-bold text-violet-400 uppercase tracking-wider">
                            {relTpl.category}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-white group-hover:text-violet-400 transition-colors leading-tight">
                          {relTpl.title}
                        </h4>
                      </div>

                      {/* Display a few tags */}
                      <div className="flex flex-wrap gap-1 pt-1">
                        {relTpl.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-[8px] font-bold text-slate-500">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
