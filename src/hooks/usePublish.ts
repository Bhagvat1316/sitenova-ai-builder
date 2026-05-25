import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { publishService } from '@/services/publish.service';
import { useToastStore } from '@/store/toast';

export function usePublishProjectMutation() {
  const queryClient = useQueryClient();
  const addToast = useToastStore((s) => s.addToast);

  return useMutation({
    mutationFn: (projectId: string) => publishService.publishProject(projectId),
    onSuccess: (_, projectId) => {
      // Invalidate deployment status and project data
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
      queryClient.invalidateQueries({ queryKey: ['deploymentStatus', projectId] });
    },
    onError: (error: any) => {
      addToast(error.message || 'Failed to start deployment.', 'error');
    },
  });
}

export function useDeploymentStatusQuery(projectId: string, enabled = true) {
  return useQuery({
    queryKey: ['deploymentStatus', projectId],
    queryFn: () => publishService.getDeploymentStatus(projectId),
    enabled: !!projectId && enabled,
    // Poll every 2 seconds if the deployment is actively running
    refetchInterval: (query) => {
      const status = query.state?.data?.status;
      if (status === 'queued' || status === 'building' || status === 'deploying' || status === 'generating') {
        return 2000;
      }
      return false;
    },
  });
}

export function useDomainAssignmentMutation() {
  const queryClient = useQueryClient();
  const addToast = useToastStore((s) => s.addToast);

  return useMutation({
    mutationFn: ({ projectId, domainInfo }: { projectId: string; domainInfo: any }) =>
      publishService.domainAssignment(projectId, domainInfo),
    onSuccess: (_, { projectId }) => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
      addToast('Domain configuration updated.', 'success');
    },
    onError: (error: any) => {
      addToast(error.message || 'Failed to update domain.', 'error');
    },
  });
}

export function useUpdateSEOMutation() {
  const queryClient = useQueryClient();
  const addToast = useToastStore((s) => s.addToast);

  return useMutation({
    mutationFn: ({ projectId, metadata }: { projectId: string; metadata: any }) =>
      publishService.updateSEO(projectId, metadata),
    onSuccess: (_, { projectId }) => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
      addToast('SEO metadata updated.', 'success');
    },
    onError: (error: any) => {
      addToast(error.message || 'Failed to update SEO metadata.', 'error');
    },
  });
}
