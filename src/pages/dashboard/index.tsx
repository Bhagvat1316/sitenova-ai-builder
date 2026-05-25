import React, { useState, useEffect } from 'react';
import { MetricsGrid, ProjectsList } from '@/features/dashboard/components';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  // Simulate a loading state for skeleton screen verification
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600); // short delay for skeleton feedback
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8 text-left">
      {/* Top Welcome Title */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Dashboard Overview</h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage workspace directories, host sites, and configure layouts.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/templates')}
            icon={<Compass className="h-4 w-4 text-violet-400" />}
            iconPosition="left"
          >
            Explore Templates
          </Button>
          <Button
            variant="premium"
            size="sm"
            onClick={() => navigate('/ai-generator')}
            icon={<Plus className="h-4 w-4" />}
          >
            Create Project
          </Button>
        </div>
      </div>

      {/* Metrics Row */}
      <MetricsGrid />

      {/* Recent Projects Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
          Recent Workspace Projects
        </h3>
        <ProjectsList isLoading={isLoading} />
      </div>
    </div>
  );
}

// Compass component helper if not imported
const Compass: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
);
