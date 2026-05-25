import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '@/store/auth';
import { useToastStore } from '@/store/toast';
import { Input, Button } from '@/components/ui';
import { ArrowRight, Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { authService } from '@/services/auth.service';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginSchema = z.infer<typeof loginSchema>;

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [cooldownTime, setCooldownTime] = useState(0);
  const { login, isLoggingIn, setIsLoggingIn } = useAuthStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginSchema) => {
    setIsLoggingIn(true);
    try {
      const response = await authService.login({ email: data.email, password: data.password });
      login(response.user, response.token);
      addToast('Welcome back, Admin!', 'success');
      
      let redirectPath = searchParams.get('from') || '/dashboard';
      if (!redirectPath.startsWith('/')) {
        redirectPath = '/dashboard';
      }
      
      navigate(redirectPath, { replace: true });
    } catch (error: any) {
      if (error?.status === 429) {
        setCooldownTime(30);
        addToast('Too many attempts. Please try again in 30 seconds.', 'error');
        
        const timer = setInterval(() => {
          setCooldownTime((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        addToast(error.message || 'Login failed', 'error');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSocialLogin = (platform: string) => {
    // We simulate OAuth by redirecting to our callback URL
    addToast(`Connecting to ${platform}...`, 'info');
    setTimeout(() => {
      navigate(`/auth/callback?provider=${platform.toLowerCase()}`);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="admin@sitenova.ai"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...register('email')}
          disabled={isLoggingIn}
        />
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Password
            </label>
            <Link
              to="/auth/forgot-password"
              className="text-[10px] text-violet-400 hover:text-white transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            leftIcon={<Lock className="h-4 w-4" />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="hover:text-white transition-colors p-1"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
            error={errors.password?.message}
            {...register('password')}
            disabled={isLoggingIn}
          />
        </div>

        <Button
          type="submit"
          variant="premium"
          size="lg"
          className="w-full mt-4"
          disabled={isLoggingIn || cooldownTime > 0}
          icon={
            isLoggingIn ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )
          }
        >
          {isLoggingIn ? 'Authenticating...' : cooldownTime > 0 ? `Try again in ${cooldownTime}s` : 'Sign In'}
        </Button>
      </form>

      {/* Divider */}
      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t border-white/5"></div>
        <span className="flex-shrink mx-4 text-[10px] text-slate-500 uppercase tracking-widest font-bold">
          Or Continue With
        </span>
        <div className="flex-grow border-t border-white/5"></div>
      </div>

      {/* Social login grid */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => handleSocialLogin('GitHub')}
          disabled={isLoggingIn}
          className="group flex h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 text-xs text-slate-300 hover:bg-white/10 hover:text-white transition-all cursor-pointer font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="h-4 w-4 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
          </svg>
          GitHub
        </button>
        <button
          onClick={() => handleSocialLogin('Google')}
          disabled={isLoggingIn}
          className="group flex h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 text-xs text-slate-300 hover:bg-white/10 hover:text-white transition-all cursor-pointer font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="h-4 w-4 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
          </svg>
          Google
        </button>
      </div>

      <div className="text-center text-xs text-slate-500">
        Don't have an account?{' '}
        <Link to="/auth/register" className="text-violet-400 hover:text-white transition-colors font-medium">
          Create one
        </Link>
      </div>
    </div>
  );
}
