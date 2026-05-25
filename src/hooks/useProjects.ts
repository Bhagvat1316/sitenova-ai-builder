import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { projectService } from '@/services/project.service';
import type { Project } from '@/store/project';

export function useProjectsQuery(workspaceId: string) {
  return useQuery<Project[]>({
    queryKey: ['projects', workspaceId],
    queryFn: async () => {
      const data = await projectService.getProjects();
      // Assume API returns list of projects
      // For simplicity if API doesn't filter, we filter locally or rely on backend
      return data.filter((p: any) => p.workspaceId === workspaceId || !p.workspaceId);
    },
  });
}

export function useProjectQuery(projectId: string | undefined) {
  return useQuery({
    queryKey: ['project', projectId],
    queryFn: () => projectService.getProject(projectId!),
    enabled: !!projectId,
  });
}

export function useProjectBySlugQuery(slug: string | undefined) {
  return useQuery({
    queryKey: ['projectBySlug', slug],
    queryFn: () => projectService.getProjectBySlug(slug!),
    enabled: !!slug,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
}

export function useCreateProjectMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Project>) => projectService.createProject(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

export function useUpdateProjectMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Project> }) =>
      projectService.updateProject(id, data),
    onSuccess: (updatedProj) => {
      // Opt-out of instant invalidation for autosaves to prevent unnecessary network re-fetches
      // We manually update the query cache instead
      queryClient.setQueryData(['project', updatedProj.id], updatedProj);
      queryClient.setQueryData(['projects', updatedProj.workspaceId], (oldData: Project[] | undefined) => {
        if (!oldData) return [];
        return oldData.map((p) => (p.id === updatedProj.id ? updatedProj : p));
      });
    },
  });
}

export function useDeleteProjectMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => projectService.deleteProject(id),
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: ['projects'] });
      // Optimistic update
      queryClient.setQueriesData({ queryKey: ['projects'] }, (old: any) => {
        if (!Array.isArray(old)) return old;
        return old.filter((p: Project) => p.id !== deletedId);
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}
