import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTemplateStore } from '@/store/templates';
import { templateRegistry } from '../services/templateRegistry';
import { TemplateCard } from './TemplateCard';
import { TemplateFilter } from './TemplateFilter';
import { TemplatePreview } from './TemplatePreview';
import { TemplateSkeleton } from './TemplateSkeleton';
import { staggerContainer, fadeIn } from '@/lib/motion';
import { Sparkles, Inbox } from 'lucide-react';

export function TemplatesList() {
  const searchQuery = useTemplateStore((s) => s.searchQuery);
  const selectedCategory = useTemplateStore((s) => s.selectedCategory);
  const sortBy = useTemplateStore((s) => s.sortBy);

  // Micro-interactivity loading transition state for category pills
  const [isGridLoading, setIsGridLoading] = useState(false);

  useEffect(() => {
    setIsGridLoading(true);
    const handler = setTimeout(() => {
      setIsGridLoading(false);
    }, 300); // 300ms loading skeleton screen effect on filter updates
    return () => clearTimeout(handler);
  }, [selectedCategory, sortBy]);

  // 1. Filter templates dynamically queried from registry service
  const filteredTemplates = templateRegistry.getAll().filter((tpl) => {
    const matchesCategory =
      selectedCategory === 'All' || tpl.category.toLowerCase() === selectedCategory.toLowerCase();
    
    const matchesSearch =
      tpl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // 2. Sort templates dynamically
  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    if (sortBy === 'alpha') {
      return a.title.localeCompare(b.title);
    }
    
    if (sortBy === 'popular') {
      return b.likes - a.likes;
    }
    
    if (sortBy === 'difficulty') {
      const diffWeight = { Beginner: 0, Intermediate: 1, Advanced: 2 };
      return diffWeight[b.difficulty] - diffWeight[a.difficulty];
    }
    
    return 0;
  });

  return (
    <div className="space-y-8 text-left">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-violet-400" />
          Template Gallery
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Explore production-grade pre-configured templates. Clone them into your workspace to launch immediately.
        </p>
      </div>

      {/* Filters toolbar */}
      <TemplateFilter matchingCount={sortedTemplates.length} />

      {/* Grid listing templates or skeletons */}
      {isGridLoading ? (
        // Rendering beautiful animated loading skeleton layouts
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: Math.max(3, sortedTemplates.length) }).map((_, index) => (
            <TemplateSkeleton key={index} />
          ))}
        </div>
      ) : sortedTemplates.length === 0 ? (
        // Empty Search Results layout
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-white/5 bg-slate-900/10 min-h-[300px]">
          <div className="rounded-xl bg-slate-900 p-3.5 border border-white/5 mb-4 text-slate-500">
            <Inbox className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-extrabold text-white">No templates found</h3>
          <p className="text-xs text-slate-500 font-medium max-w-xs mt-1">
            We couldn't find any templates matching "{searchQuery}". Try updating your search keywords or filter category.
          </p>
        </div>
      ) : (
        // Rendering dynamic sorted cards grid
        <motion.div
          layout
          variants={staggerContainer(0.06, 0.04)}
          initial="hidden"
          animate="show"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {sortedTemplates.map((tpl) => (
              <motion.div
                layout
                key={tpl.id}
                variants={fadeIn('up', 0.35)}
                className="flex flex-col h-full"
              >
                <TemplateCard template={tpl} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Live sandboxed iframe preview simulation portal */}
      <TemplatePreview />
    </div>
  );
}
