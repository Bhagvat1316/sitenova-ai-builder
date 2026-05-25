import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { AlertOctagon, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({
      error,
      errorInfo,
    });
    console.error('Uncaught error boundary exception:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    window.location.href = '/dashboard';
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen w-screen flex-col items-center justify-center bg-slate-950 p-6 text-slate-100 font-sans antialiased text-center">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />
          
          <div className="relative max-w-md rounded-2xl border border-red-500/10 bg-red-500/5 p-8 backdrop-blur-md shadow-2xl space-y-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-500/15 border border-red-500/20 text-red-400">
              <AlertOctagon className="h-6 w-6 animate-pulse" />
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-black text-white">Workspace Crash Blocked</h2>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                We've intercepted a runtime layout compiler error. The current template component schema contains unrecognized tags or invalid properties.
              </p>
            </div>

            {this.state.error && (
              <div className="rounded-lg bg-slate-950 border border-white/5 p-3 text-left font-mono text-[10px] text-red-400 overflow-x-auto max-h-32">
                <strong>Exception:</strong> {this.state.error.toString()}
              </div>
            )}

            <div className="flex gap-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={this.handleGoHome}
                icon={<Home className="h-4 w-4" />}
                className="flex-1 rounded-xl py-2 text-xs font-bold border-white/5 text-slate-350 bg-white/5 hover:bg-white/10"
              >
                Go Dashboard
              </Button>
              
              <Button
                variant="premium"
                size="sm"
                onClick={this.handleReload}
                icon={<RefreshCw className="h-4 w-4" />}
                className="flex-1 rounded-xl py-2 text-xs font-bold bg-gradient-to-r from-red-600 to-amber-600 border-none hover:opacity-95 shadow-md shadow-red-600/10"
              >
                Reload Console
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
