import { useState } from 'react';
import { ProfileForm, BillingDetails } from '@/features/settings/components';
import { User, CreditCard } from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'billing'>('profile');

  return (
    <div className="space-y-8 text-left max-w-4xl">
      {/* Header */}
      <div className="border-b border-white/5 pb-6">
        <h1 className="text-2xl font-black text-white">Console Settings</h1>
        <p className="text-xs text-slate-400 mt-1">
          Configure profile details, subscription preferences, and workspace folders.
        </p>
      </div>

      {/* Tabs Layout */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Tabs sidebar toggle */}
        <div className="w-full md:w-48 shrink-0 flex flex-row md:flex-col gap-1.5 border-b md:border-b-0 md:border-r border-white/5 pb-4 md:pb-0 md:pr-4">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold transition-all text-left cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-white/5 text-white'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <User className="h-4 w-4" />
            General Profile
          </button>
          <button
            onClick={() => setActiveTab('billing')}
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold transition-all text-left cursor-pointer ${
              activeTab === 'billing'
                ? 'bg-white/5 text-white'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <CreditCard className="h-4 w-4" />
            Plans & Billing
          </button>
        </div>

        {/* Dynamic content view */}
        <div className="flex-1">
          {activeTab === 'profile' && <ProfileForm />}
          {activeTab === 'billing' && <BillingDetails />}
        </div>
      </div>
    </div>
  );
}
