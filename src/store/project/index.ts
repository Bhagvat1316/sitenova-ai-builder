import { create } from 'zustand';
import type { NodeSchema } from '../builder';

export interface Project {
  id: string;
  name: string;
  updatedAt: string;
  status: 'published' | 'draft';
  url?: string;
  pagesCount: number;
  workspaceId: string;
  schema?: NodeSchema[];
}

export interface Workspace {
  id: string;
  name: string;
}

interface ProjectState {
  workspaces: Workspace[];
  activeWorkspaceId: string;
  
  // Actions
  switchWorkspace: (id: string) => void;
  addWorkspace: (name: string) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  workspaces: [
    { id: 'personal', name: 'Personal Workspace' },
    { id: 'acme', name: 'Acme Corp Space' },
  ],
  activeWorkspaceId: 'personal',

  switchWorkspace: (id) => set({ activeWorkspaceId: id }),

  addWorkspace: (name) => set((state) => {
    const newWs = {
      id: `ws-${Math.random().toString(36).substring(7)}`,
      name,
    };
    return {
      workspaces: [...state.workspaces, newWs],
      activeWorkspaceId: newWs.id,
    };
  }),
}));
