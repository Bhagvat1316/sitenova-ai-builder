import { useState } from 'react';
import { Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function NotificationDropdown() {
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const notifications = [
    { id: '1', text: 'AI Generation "Nexus Landing" complete.', time: '2 hours ago', unread: true },
    { id: '2', text: 'Template cloner compiled schema v2.', time: '1 day ago', unread: false },
    { id: '3', text: 'Site domain binding successfully active.', time: '3 days ago', unread: false },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
        className="relative rounded-lg border border-white/5 bg-white/5 p-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
      >
        <Bell className="h-4 w-4" />
        <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-violet-500 animate-ping" />
      </button>

      <AnimatePresence>
        {notifDropdownOpen && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute right-0 top-11 z-50 w-72 rounded-xl border border-white/10 bg-slate-900/95 p-3 shadow-2xl backdrop-blur-md text-left"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Alerts Logs</span>
              <button
                onClick={() => setNotifDropdownOpen(false)}
                className="text-[9px] text-violet-400 hover:text-white transition-colors cursor-pointer"
              >
                Clear All
              </button>
            </div>
            <div className="space-y-2">
              {notifications.map((n) => (
                <div key={n.id} className="text-xs p-2 rounded-lg bg-white/5 border border-white/5 relative">
                  {n.unread && <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-violet-400" />}
                  <p className="text-white pr-4 font-medium leading-relaxed">{n.text}</p>
                  <span className="text-[9px] text-slate-500 font-mono mt-1 block">{n.time}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
