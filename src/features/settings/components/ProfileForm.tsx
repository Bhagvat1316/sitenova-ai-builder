import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuthStore } from '@/store/auth';
import { useProjectStore } from '@/store/project';
import { useToastStore } from '@/store/toast';
import { Card, Button, Input } from '@/components/ui';

const profileSchema = z.object({
  name: z.string().min(1, 'Display name is required'),
  email: z.string().min(1, 'Email address is required').email('Invalid email address'),
  workspaceName: z.string().min(1, 'Workspace folder name is required'),
});

type ProfileSchema = z.infer<typeof profileSchema>;

export function ProfileForm() {
  const user = useAuthStore((s) => s.user);
  const workspaces = useProjectStore((s) => s.workspaces);
  const activeWorkspaceId = useProjectStore((s) => s.activeWorkspaceId);
  const addToast = useToastStore((s) => s.addToast);

  const activeWs = workspaces.find((w) => w.id === activeWorkspaceId);

  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || 'Administrator',
      email: user?.email || 'admin@sitenova.ai',
      workspaceName: activeWs?.name || 'Default Space',
    },
  });

  const onSubmit = (_data: ProfileSchema) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      addToast('Profile configuration updated!', 'success');
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Profile Config */}
      <Card hoverEffect={false} className="p-6 bg-slate-900/10 space-y-4">
        <h3 className="text-sm font-bold text-white">General Information</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
          <Input
            label="Display Name"
            placeholder="John Doe"
            error={errors.name?.message}
            {...register('name')}
            disabled={isLoading}
          />
          <Input
            label="Primary Email Address"
            type="email"
            placeholder="name@example.com"
            error={errors.email?.message}
            {...register('email')}
            disabled={isLoading}
          />
          
          <div className="pt-2">
            <Button variant="premium" size="sm" type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Workspace Directory Config */}
      <Card hoverEffect={false} className="p-6 bg-slate-900/10 space-y-4">
        <h3 className="text-sm font-bold text-white">Active Folder Configuration</h3>
        <div className="space-y-4 max-w-md">
          <Input
            label="Workspace Directory Name"
            error={errors.workspaceName?.message}
            {...register('workspaceName')}
            disabled={isLoading}
          />
          <Button
            variant="secondary"
            size="sm"
            onClick={() => addToast('Workspace folder updated successfully', 'success')}
            disabled={isLoading}
          >
            Rename Folder
          </Button>
        </div>
      </Card>
    </div>
  );
}
