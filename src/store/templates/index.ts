import { create } from 'zustand';
import type { TemplateMetadata } from '@/data/templates-metadata';

interface TemplateState {
  searchQuery: string;
  selectedCategory: string;
  likedTemplateIds: string[];
  selectedTemplateForPreview: TemplateMetadata | null;
  sortBy: 'popular' | 'alpha' | 'difficulty';
  
  // Actions
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  toggleLikeTemplate: (id: string) => void;
  setSelectedTemplateForPreview: (template: TemplateMetadata | null) => void;
  setSortBy: (sortBy: 'popular' | 'alpha' | 'difficulty') => void;
}

export const useTemplateStore = create<TemplateState>((set) => {
  // Load initial liked items from localStorage safely
  const initialLikes = (() => {
    try {
      const saved = localStorage.getItem('sitenova_liked_templates');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  })();

  return {
    searchQuery: '',
    selectedCategory: 'All',
    likedTemplateIds: initialLikes,
    selectedTemplateForPreview: null,
    sortBy: 'popular',

    setSearchQuery: (query) => set({ searchQuery: query }),
    
    setSelectedCategory: (category) => set({ selectedCategory: category }),
    
    toggleLikeTemplate: (id) => set((state) => {
      const isLiked = state.likedTemplateIds.includes(id);
      const nextLikes = isLiked
        ? state.likedTemplateIds.filter((item) => item !== id)
        : [...state.likedTemplateIds, id];
      
      try {
        localStorage.setItem('sitenova_liked_templates', JSON.stringify(nextLikes));
      } catch (e) {
        console.error('Failed to save template likes', e);
      }
      
      return { likedTemplateIds: nextLikes };
    }),

    setSelectedTemplateForPreview: (template) => set({ selectedTemplateForPreview: template }),
    
    setSortBy: (sortBy) => set({ sortBy }),
  };
});
