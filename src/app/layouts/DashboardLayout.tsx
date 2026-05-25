import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useUIStore } from '@/store/ui';
import { useShallow } from 'zustand/react/shallow';
import { useAuthStore } from '@/store/auth';
import { useToastStore } from '@/store/toast';
import {
  LayoutDashboard,
  Settings,
  LayoutTemplate,
  Globe,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Search,
  Wand2,
} from 'lucide-react';
import { ToastProvider, Button } from '@/components/ui';
import { AIGenerateModal } from '@/components/dashboard/AIGenerateModal';
import { SearchModal } from '@/components/dashboard/SearchModal';
import { WorkspaceSwitcher, NotificationDropdown } from '@/features/dashboard/components';
import { AnimatePresence } from 'framer-motion';
import { CommandPalette } from '@/components/ui/CommandPalette';

export const DashboardLayout: React.FC = () => {
  const { isSidebarOpen, toggleSidebar, openModal } = useUIStore(
    useShallow((s) => ({
      isSidebarOpen: s.isSidebarOpen,
      toggleSidebar: s.toggleSidebar,
      openModal: s.openModal,
    }))
  );

  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);

  const addToast = useToastStore((s) => s.addToast);
  
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Templates', href: '/templates', icon: LayoutTemplate },
    { name: 'Sites', href: '/publish', icon: Globe },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 font-sans antialiased">
      {/* Sidebar Navigation */}
      <aside
        className={`relative z-20 flex h-full flex-col border-r border-white/5 bg-slate-950/70 backdrop-blur-xl transition-all duration-300 ${
          isSidebarOpen ? 'w-64' : 'w-16'
        }`}
      >
        {/* Workspace Switcher Header */}
        <div className="flex h-16 items-center justify-between px-3.5 border-b border-white/5 relative">
          <WorkspaceSwitcher isSidebarOpen={isSidebarOpen} />
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1 p-3">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-violet-600/15 border border-violet-500/20 text-white'
                    : 'border border-transparent text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="h-4.5 w-4.5 shrink-0" />
                {isSidebarOpen && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User profile actions */}
        <div className="border-t border-white/5 p-3">
          <div className="flex items-center justify-between rounded-xl p-2 bg-white/5 border border-white/5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-7 w-7 rounded-full bg-violet-600 flex items-center justify-center text-white font-bold text-xs shrink-0 border border-white/10 select-none">
                {user?.name?.[0] || 'U'}
              </div>
              {isSidebarOpen && (
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white leading-none">{user?.name || 'User'}</p>
                  <p className="truncate text-[9px] text-slate-500 font-medium mt-1">{user?.email}</p>
                </div>
              )}
            </div>
            {isSidebarOpen && (
              <button
                onClick={() => {
                  logout();
                  addToast('Signed out successfully.', 'info');
                  navigate('/auth/login');
                }}
                className="rounded-lg p-1 text-slate-400 hover:bg-red-500/15 hover:text-red-400 transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Panel Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden relative">
        {/* Top Header Dashboard Bar */}
        <header className="flex h-16 items-center justify-between border-b border-white/5 bg-slate-950/40 px-6 backdrop-blur-xl shrink-0">
          {/* Collapse sidebar button & page title */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSidebar}
              className="rounded-lg border border-white/5 bg-white/5 p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {isSidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-slate-400">
              {location.pathname.substring(1) || 'Console'}
            </h2>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-4">
            {/* Simulation Command Search */}
            <button
              onClick={() => openModal('search')}
              className="hidden sm:flex items-center gap-4 rounded-xl border border-white/5 bg-white/5 px-3.5 py-1.5 text-xs text-slate-400 hover:border-white/20 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Search className="h-3.5 w-3.5" />
                <span>Search Console...</span>
              </div>
              <span className="font-mono text-[9px] bg-slate-900 border border-white/10 px-1.5 py-0.5 rounded-sm">
                Ctrl+K
              </span>
            </button>

            {/* Quick Generator Modal Button */}
            <Button
              variant="premium"
              size="sm"
              onClick={() => navigate('/ai-generator')}
              icon={<Wand2 className="h-3.5 w-3.5" />}
              iconPosition="left"
            >
              Generate AI
            </Button>

            {/* Notifications Dropdown feature */}
            <NotificationDropdown />
          </div>
        </header>

        {/* Dashboard Pages */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-950/10">
          <CommandPalette />
          <Outlet />
        </main>
      </div>

      {/* Global Modals system */}
      <AnimatePresence>
        <AIGenerateModal />
      </AnimatePresence>
      <AnimatePresence>
        <SearchModal />
      </AnimatePresence>

      {/* Global Toast stack alerts */}
      <ToastProvider />
    </div>
  );
};
