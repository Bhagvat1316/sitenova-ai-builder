import { create } from 'zustand';
import type { NodeSchema } from '@/store/builder';

export interface GeneratedHistoryItem {
  id: string;
  prompt: string;
  businessType: string;
  style: string;
  palette: string;
  typography: string;
  schema: NodeSchema[];
  createdAt: string;
}

export interface AIState {
  // Configured inputs
  prompt: string;
  businessType: string;
  style: string;
  palette: string;
  typography: string;
  
  // Status workflow
  step: number;
  status: 'idle' | 'generating' | 'success' | 'failed';
  error: string | null;
  loadingProgress: number;
  generationLogs: string[];
  activeLog: string;
  
  // Viewport
  previewDevice: 'desktop' | 'tablet' | 'mobile';
  
  // Output details
  generatedSchema: NodeSchema[];
  isSaved: boolean;
  historyList: GeneratedHistoryItem[];
  showHistory: boolean;

  // Setters & parameters operations
  setPrompt: (prompt: string) => void;
  setBusinessType: (niche: string) => void;
  setStyle: (style: string) => void;
  setPalette: (palette: string) => void;
  setTypography: (typo: string) => void;
  setStep: (step: number) => void;
  setPreviewDevice: (device: 'desktop' | 'tablet' | 'mobile') => void;
  setShowHistory: (show: boolean) => void;
  
  // Generation triggers
  resetFlow: () => void;
  startGeneration: () => void;
  updateProgress: (progress: number, log: string) => void;
  completeGeneration: (schema: NodeSchema[]) => void;
  failGeneration: (errorMsg: string) => void;
  
  // History list operations
  loadHistoryItem: (item: GeneratedHistoryItem) => void;
  bookmarkGeneration: () => void;
  clearHistory: () => void;
}

// Helper to safely load local storage items
const getSavedHistory = (): GeneratedHistoryItem[] => {
  try {
    const saved = localStorage.getItem('sitenova_ai_generations');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error('Failed to parse saved generations', e);
    return [];
  }
};

export const useAIStore = create<AIState>((set, get) => ({
  prompt: '',
  businessType: 'saas',
  style: 'startup',
  palette: 'aurora',
  typography: 'classic',
  
  step: 0,
  status: 'idle',
  error: null,
  loadingProgress: 0,
  generationLogs: [],
  activeLog: '',
  
  previewDevice: 'desktop',
  generatedSchema: [],
  isSaved: false,
  historyList: getSavedHistory(),
  showHistory: false,

  setPrompt: (prompt) => set({ prompt }),
  setBusinessType: (businessType) => set({ businessType }),
  setStyle: (style) => set({ style }),
  setPalette: (palette) => set({ palette }),
  setTypography: (typography) => set({ typography }),
  setStep: (step) => set({ step }),
  setPreviewDevice: (previewDevice) => set({ previewDevice }),
  setShowHistory: (showHistory) => set({ showHistory }),

  resetFlow: () => set({
    step: 0,
    status: 'idle',
    error: null,
    loadingProgress: 0,
    generationLogs: [],
    activeLog: '',
    generatedSchema: [],
    isSaved: false,
  }),

  startGeneration: () => set({
    status: 'generating',
    step: 5,
    loadingProgress: 0,
    generationLogs: [],
    activeLog: 'Starting design planner...',
    error: null,
  }),

  updateProgress: (loadingProgress, log) => set((state) => ({
    loadingProgress,
    activeLog: log,
    generationLogs: [...state.generationLogs, log],
  })),

  completeGeneration: (generatedSchema) => set({
    status: 'success',
    step: 6,
    loadingProgress: 100,
    generatedSchema,
    isSaved: false,
  }),

  failGeneration: (error) => set({
    status: 'failed',
    error,
    activeLog: `Error: ${error}`,
  }),

  loadHistoryItem: (item) => set({
    prompt: item.prompt,
    businessType: item.businessType,
    style: item.style,
    palette: item.palette,
    typography: item.typography,
    generatedSchema: item.schema,
    step: 6,
    status: 'success',
    isSaved: true,
    showHistory: false,
  }),

  bookmarkGeneration: () => {
    const { prompt, businessType, style, palette, typography, generatedSchema, historyList, isSaved } = get();
    if (isSaved || generatedSchema.length === 0) return;

    const newItem: GeneratedHistoryItem = {
      id: Math.random().toString(36).substring(7),
      prompt,
      businessType,
      style,
      palette,
      typography,
      schema: generatedSchema,
      createdAt: new Date().toLocaleDateString(),
    };

    const nextHistory = [newItem, ...historyList];
    try {
      localStorage.setItem('sitenova_ai_generations', JSON.stringify(nextHistory));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }

    set({
      historyList: nextHistory,
      isSaved: true,
    });
  },

  clearHistory: () => {
    try {
      localStorage.removeItem('sitenova_ai_generations');
    } catch (e) {
      console.error('Failed to clear local storage history', e);
    }
    set({ historyList: [] });
  },
}));
