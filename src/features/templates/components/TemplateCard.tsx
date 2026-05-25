import { motion } from 'framer-motion';
import { Star, Heart, Eye, ArrowRight, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTemplateStore } from '@/store/templates';
import { useProjectStore } from '@/store/project';
import { useCreateProjectMutation } from '@/hooks/useProjects';
import { useBuilderStore } from '@/store/builder';
import { useToastStore } from '@/store/toast';
import { Card, Button } from '@/components/ui';
import { templateRegistry } from '../services/templateRegistry';
import type { TemplateMetadata } from '@/data/templates-metadata';

interface TemplateCardProps {
  template: TemplateMetadata;
}

export function TemplateCard({ template }: TemplateCardProps) {
  const navigate = useNavigate();
  const toggleLike = useTemplateStore((s) => s.toggleLikeTemplate);
  const isLiked = useTemplateStore((s) => s.likedTemplateIds.includes(template.id));
  const setPreviewTemplate = useTemplateStore((s) => s.setSelectedTemplateForPreview);

  const activeWorkspaceId = useProjectStore((s) => s.activeWorkspaceId);
  const createMutation = useCreateProjectMutation();
  const setBuilderSchema = useBuilderStore((s) => s.setSchema);
  const addToast = useToastStore((s) => s.addToast);

  const categoryGlowColors: Record<string, 'violet' | 'fuchsia' | 'cyan' | 'emerald'> = {
    SaaS: 'violet',
    Portfolio: 'fuchsia',
    Agency: 'fuchsia',
    Resume: 'cyan',
    Startup: 'emerald',
    'Personal Branding': 'violet',
  };

  const glowColor = categoryGlowColors[template.category] || 'violet';

  const handleClone = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      addToast(`Initializing template database for "${template.title}"...`, 'info');
      // Dynamic Lazy Load Schema Retrieval from Registry
      const schema = await templateRegistry.loadSchema(template.id);
      
      const newProject = await createMutation.mutateAsync({
        name: `My ${template.title}`,
        workspaceId: activeWorkspaceId,
        schema: schema,
        status: 'draft',
        pagesCount: 1,
        updatedAt: new Date().toISOString(),
      });
      setBuilderSchema(schema);
      addToast(`"${template.title}" cloned successfully! Canvas loaded.`, 'success');
      navigate(`/builder/${newProject.id}`);
    } catch (err) {
      console.error(err);
      addToast('Error fetching template configuration layout.', 'error');
    }
  };

  const handleCardClick = () => {
    navigate(`/templates/${template.id}`);
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className="flex flex-col h-full cursor-pointer text-left group"
      onClick={handleCardClick}
    >
      <Card
        glow
        glowColor={glowColor}
        className="p-0 overflow-hidden flex flex-col h-full bg-slate-900/10 relative border-white/5 hover:border-violet-500/20 transition-colors"
      >
        {/* Floating Badges */}
        <div className="absolute top-3.5 left-3.5 z-10 flex flex-wrap gap-1.5 pointer-events-none">
          {template.featured && (
            <span className="rounded-full bg-violet-600/90 border border-violet-500/20 px-2.5 py-0.5 text-[8px] font-bold text-white uppercase tracking-wider flex items-center gap-1 shadow-lg shadow-violet-600/10">
              <Star className="h-2.5 w-2.5 fill-current" />
              Featured
            </span>
          )}
          <span className="rounded-full bg-slate-950/70 border border-white/5 px-2.5 py-0.5 text-[8px] font-bold text-slate-350 uppercase tracking-wider">
            {template.difficulty}
          </span>
        </div>

        {/* Favorite Star Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleLike(template.id);
          }}
          className={`absolute top-3.5 right-3.5 z-10 rounded-xl border p-2 backdrop-blur-md transition-all active:scale-95 ${
            isLiked
              ? 'bg-red-500/20 border-red-500/30 text-red-400'
              : 'bg-slate-950/60 border-white/5 text-slate-400 hover:text-white hover:bg-slate-950/90'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${isLiked ? 'fill-current' : ''}`} />
        </button>

        {/* Premium Wireframe gradient placeholder */}
        <div className={`aspect-[16/10] w-full relative overflow-hidden flex items-center justify-center p-5 border-b border-white/5 bg-gradient-to-tr ${template.image}`}>
          <div className="absolute inset-0 bg-radial opacity-35 from-violet-600/15 to-transparent" />
          
          {/* Mock Browser Wireframe */}
          <div className="w-11/12 h-5/6 rounded-xl bg-slate-950/80 border border-white/10 p-3 flex flex-col justify-between shadow-2xl relative group-hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <div className="flex gap-1">
                <div className="h-1.5 w-1.5 rounded-full bg-red-550/40" />
                <div className="h-1.5 w-1.5 rounded-full bg-amber-550/40" />
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-550/40" />
              </div>
              <div className="h-2 w-16 bg-white/5 rounded" />
            </div>

            <div className="space-y-1.5 my-2">
              <div className="h-2 w-2/3 bg-violet-600/20 rounded border border-violet-500/10" />
              <div className="h-1.5 w-full bg-white/5 rounded" />
            </div>

            <div className="h-4 w-12 bg-white/5 rounded border border-white/10 self-center" />
          </div>

          {/* Quick Preview Hover Overlay */}
          <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
            <Button
              variant="primary"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setPreviewTemplate(template);
              }}
              className="shadow-xl bg-violet-600 hover:bg-violet-500 flex items-center gap-1.5 text-[11px] font-extrabold"
            >
              <Eye className="h-3.5 w-3.5" />
              Live Preview
            </Button>
          </div>
        </div>

        {/* Card Specs Info */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="rounded bg-violet-600/10 border border-violet-500/10 px-2 py-0.5 text-[8px] font-bold text-violet-400 uppercase tracking-widest">
                {template.category}
              </span>
              <span className="text-[10px] text-slate-500 font-bold">by {template.author}</span>
            </div>
            
            <h3 className="text-sm font-extrabold text-white leading-tight group-hover:text-violet-400 transition-colors">
              {template.title}
            </h3>
            
            <p className="text-[11px] text-slate-400 leading-relaxed font-medium line-clamp-2">
              {template.description}
            </p>
          </div>

          {/* Footer Metrics Card */}
          <div className="flex justify-between items-center text-[10px] text-slate-500 font-semibold border-t border-white/5 pt-4">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 font-bold text-slate-400">
                <Layers className="h-3.5 w-3.5 text-violet-400" />
                {template.componentsCount} sections
              </span>
              <span className="flex items-center gap-1 font-bold text-slate-400">
                <Heart className="h-3.5 w-3.5 text-red-500 fill-current" />
                {template.likes + (isLiked ? 1 : 0)}
              </span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleClone}
              className="text-[10px] font-extrabold text-slate-400 hover:text-white flex items-center gap-1 hover:translate-x-0.5 transition-transform"
            >
              Use Template
              <ArrowRight className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
