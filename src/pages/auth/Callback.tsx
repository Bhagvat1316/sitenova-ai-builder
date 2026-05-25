import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '@/store/auth';
import { useToastStore } from '@/store/toast';
import { motion } from 'framer-motion';
import { authService } from '@/services/auth.service';

export default function OAuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const { addToast } = useToastStore();

  const called = useRef(false);

  useEffect(() => {
    const provider = searchParams.get('provider') || 'OAuth';
    const error = searchParams.get('error');
    const code = searchParams.get('code') || 'mock-code';

    if (error) {
      addToast(`Authentication failed: ${error.replace(/_/g, ' ')}`, 'error');
      navigate('/auth/login', { replace: true });
      return;
    }
    
    if (called.current) return;
    called.current = true;

    const processOAuth = async () => {
      try {
        const response = await authService.oauthCallback(provider, code);
        login(response.user, response.token);
        addToast(`Successfully authenticated with ${provider}`, 'success');
        navigate('/dashboard', { replace: true });
      } catch (err: any) {
        addToast(err.message || 'Failed to authenticate via OAuth', 'error');
        navigate('/auth/login', { replace: true });
      }
    };

    processOAuth();
  }, [searchParams, login, navigate, addToast]);

  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center bg-slate-950 text-slate-100 font-sans antialiased text-center">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative mb-6">
          <div className="absolute inset-0 animate-ping rounded-full bg-violet-500/20" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 border border-violet-500/30 shadow-[0_0_30px_rgba(139,92,246,0.3)]">
            <svg className="h-6 w-6 text-violet-400 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
            </svg>
          </div>
        </div>
        
        <h2 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          Authenticating...
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Securely completing your sign-in request
        </p>
      </motion.div>
    </div>
  );
}
