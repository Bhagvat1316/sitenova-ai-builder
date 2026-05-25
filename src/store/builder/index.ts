import { create } from 'zustand';

export interface NodeSchema {
  id: string;
  type: string;
  props: Record<string, any>;
  children?: NodeSchema[];
}

export type DeviceMode = 'desktop' | 'tablet' | 'mobile';

interface BuilderState {
  schema: NodeSchema[];
  selectedNodeId: string | null;
  deviceMode: DeviceMode;
  history: NodeSchema[][];
  historyIndex: number;
  
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
  
  // Actions
  setSchema: (schema: NodeSchema[]) => void;
  selectNode: (nodeId: string | null) => void;
  setDeviceMode: (mode: DeviceMode) => void;
  addNode: (node: NodeSchema, parentId?: string) => void;
  updateNodeProps: (nodeId: string, props: Record<string, any>) => void;
  deleteNode: (nodeId: string) => void;
  duplicateNode: (nodeId: string) => void;
  reorderNodes: (nodeIds: string[]) => void;
  isPreviewMode: boolean;
  setIsPreviewMode: (preview: boolean) => void;
  setSaveStatus: (status: 'idle' | 'saving' | 'saved' | 'error') => void;
  
  // Undo/Redo
  undo: () => void;
  redo: () => void;
}

const saveToHistory = (history: NodeSchema[][], index: number, currentSchema: NodeSchema[]) => {
  const newHistory = history.slice(0, index + 1);
  return {
    history: [...newHistory, JSON.parse(JSON.stringify(currentSchema))],
    historyIndex: newHistory.length,
  };
};

const defaultInitialSchema: NodeSchema[] = [
  {
    id: 'hero-1',
    type: 'HeroSection',
    props: {
      title: 'Build premium websites with SiteNova AI',
      subtitle: 'The ultimate code-free builder for professional startups, creative designers, and developers.',
      ctaText: 'Get Started Free',
      ctaLink: '#',
      align: 'center',
      paddingY: 'py-24',
      bgGradient: 'from-slate-950 via-slate-900 to-violet-950/20',
      textColor: 'text-slate-100',
    },
  },
  {
    id: 'features-1',
    type: 'FeaturesSection',
    props: {
      title: 'Engineered for Performance',
      subtitle: 'SiteNova compiles raw React templates to optimal responsive edge code.',
      paddingY: 'py-20',
      bgGradient: 'from-slate-950 to-slate-900',
      features: [
        {
          title: 'AI-Powered Generation',
          description: 'Generate visual layout concepts in seconds from custom design prompts.',
          icon: 'Sparkles',
        },
        {
          title: 'Visual Reordering',
          description: 'Re-arrange sections and blocks using native drag-and-drop sortable lists.',
          icon: 'Move',
        },
        {
          title: 'Framer Motion Animations',
          description: 'All interactive shifts use curated springs and fluid timing rules.',
          icon: 'Activity',
        },
      ],
    },
  },
  {
    id: 'cta-1',
    type: 'CTASection',
    props: {
      title: 'Ready to ship your next layout?',
      description: 'Start publishing edge staging links to our global cloud directory now.',
      ctaText: 'Generate Structure',
      bgGradient: 'from-violet-950/20 to-slate-950',
      paddingY: 'py-16',
    },
  },
  {
    id: 'testimonials-1',
    type: 'TestimonialsSection',
    props: {
      title: 'What creators are saying',
      bgGradient: 'from-slate-950 via-violet-950/10 to-slate-950',
      paddingY: 'py-20',
      testimonials: [
        {
          quote: 'SiteNova changed our design speed. We went from Figma drafts to live cloud links in minutes.',
          author: 'Sarah Jenkins',
          role: 'Product Lead at Voxel',
          avatar: 'SJ',
        },
        {
          quote: 'The dynamic JSON compiler generates incredibly clean Tailwind grids. Zero bloated code.',
          author: 'Marcus Vance',
          role: 'Frontend Developer',
          avatar: 'MV',
        },
      ],
    },
  },
];

export const useBuilderStore = create<BuilderState>((set) => ({
  schema: defaultInitialSchema,
  selectedNodeId: null,
  deviceMode: 'desktop',
  isPreviewMode: false,
  history: [JSON.parse(JSON.stringify(defaultInitialSchema))],
  historyIndex: 0,
  saveStatus: 'idle',

  setIsPreviewMode: (preview) => set({ isPreviewMode: preview }),
  setSaveStatus: (status) => set({ saveStatus: status }),

  setSchema: (schema) => set((state) => {
    const historyUpdate = saveToHistory(state.history, state.historyIndex, schema);
    return { schema, ...historyUpdate };
  }),

  selectNode: (nodeId) => set({ selectedNodeId: nodeId }),

  setDeviceMode: (mode) => set({ deviceMode: mode }),

  addNode: (node, parentId) => set((state) => {
    const newSchema = [...state.schema];
    
    if (!parentId) {
      newSchema.push(node);
    } else {
      const addRecursively = (nodes: NodeSchema[]): boolean => {
        for (let i = 0; i < nodes.length; i++) {
          if (nodes[i].id === parentId) {
            nodes[i].children = [...(nodes[i].children || []), node];
            return true;
          }
          if (nodes[i].children && addRecursively(nodes[i].children!)) {
            return true;
          }
        }
        return false;
      };
      addRecursively(newSchema);
    }

    const historyUpdate = saveToHistory(state.history, state.historyIndex, newSchema);
    return { schema: newSchema, ...historyUpdate };
  }),

  updateNodeProps: (nodeId, props) => set((state) => {
    const newSchema = JSON.parse(JSON.stringify(state.schema));
    
    const updateRecursively = (nodes: NodeSchema[]): boolean => {
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].id === nodeId) {
          nodes[i].props = { ...nodes[i].props, ...props };
          return true;
        }
        if (nodes[i].children && updateRecursively(nodes[i].children!)) {
          return true;
        }
      }
      return false;
    };

    updateRecursively(newSchema);
    const historyUpdate = saveToHistory(state.history, state.historyIndex, newSchema);
    return { schema: newSchema, ...historyUpdate };
  }),

  deleteNode: (nodeId) => set((state) => {
    const newSchema = JSON.parse(JSON.stringify(state.schema));
    
    const deleteRecursively = (nodes: NodeSchema[]): boolean => {
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].id === nodeId) {
          nodes.splice(i, 1);
          return true;
        }
        if (nodes[i].children && deleteRecursively(nodes[i].children!)) {
          return true;
        }
      }
      return false;
    };

    deleteRecursively(newSchema);
    const historyUpdate = saveToHistory(state.history, state.historyIndex, newSchema);
    return { 
      schema: newSchema, 
      selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId,
      ...historyUpdate 
    };
  }),

  duplicateNode: (nodeId) => set((state) => {
    const newSchema = JSON.parse(JSON.stringify(state.schema));
    
    const duplicateRecursively = (nodes: NodeSchema[]): boolean => {
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].id === nodeId) {
          const clone = JSON.parse(JSON.stringify(nodes[i]));
          const randomSuffix = Math.random().toString(36).substring(2, 7);
          clone.id = `${nodes[i].type}-${randomSuffix}`;
          nodes.splice(i + 1, 0, clone);
          return true;
        }
        if (nodes[i].children && duplicateRecursively(nodes[i].children!)) {
          return true;
        }
      }
      return false;
    };

    duplicateRecursively(newSchema);
    const historyUpdate = saveToHistory(state.history, state.historyIndex, newSchema);
    return { schema: newSchema, ...historyUpdate };
  }),

  reorderNodes: (nodeIds) => set((state) => {
    const orderedSchema = nodeIds
      .map((id) => state.schema.find((n) => n.id === id))
      .filter((n): n is NodeSchema => !!n);

    const historyUpdate = saveToHistory(state.history, state.historyIndex, orderedSchema);
    return { schema: orderedSchema, ...historyUpdate };
  }),

  undo: () => set((state) => {
    if (state.historyIndex > 0) {
      const prevIndex = state.historyIndex - 1;
      return {
        historyIndex: prevIndex,
        schema: JSON.parse(JSON.stringify(state.history[prevIndex])),
      };
    }
    return {};
  }),

  redo: () => set((state) => {
    if (state.historyIndex < state.history.length - 1) {
      const nextIndex = state.historyIndex + 1;
      return {
        historyIndex: nextIndex,
        schema: JSON.parse(JSON.stringify(state.history[nextIndex])),
      };
    }
    return {};
  }),
}));
