import { Card } from '@/components/ui';

export function BillingDetails() {
  const invoices = [
    { id: 'inv-101', date: 'May 10, 2026', amount: '$29.00', status: 'paid' },
    { id: 'inv-100', date: 'Apr 10, 2026', amount: '$29.00', status: 'paid' },
    { id: 'inv-099', date: 'Mar 10, 2026', amount: '$29.00', status: 'paid' },
  ];

  return (
    <div className="space-y-6">
      {/* Active Plan details card */}
      <Card hoverEffect={false} className="p-6 bg-slate-900/10">
        <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
          <div className="space-y-1.5">
            <span className="rounded-full bg-violet-600/10 border border-violet-500/25 px-2.5 py-0.5 text-[9px] font-bold text-violet-400 uppercase tracking-widest">
              Active Plan
            </span>
            <h3 className="text-base font-extrabold text-white">SiteNova Pro Builder</h3>
            <p className="text-[11px] text-slate-500 font-medium">Subscription renews on June 10, 2026</p>
          </div>
          <div className="flex items-baseline text-white">
            <span className="text-2xl font-black">$29</span>
            <span className="text-slate-500 text-xs font-semibold ml-0.5">/ mo</span>
          </div>
        </div>

        {/* Progress bars limits */}
        <div className="mt-8 space-y-4 border-t border-white/5 pt-6">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-400">
              <span>AI Generations Credits Used</span>
              <span>14 / 20 generations</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
              <div className="bg-violet-500 h-full w-[70%]" />
            </div>
          </div>
        </div>
      </Card>

      {/* Invoices List table */}
      <Card hoverEffect={false} className="p-6 bg-slate-900/10 space-y-4">
        <h3 className="text-sm font-bold text-white">Invoices History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5 pb-2 text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-2.5">Date</th>
                <th className="py-2.5">Statement</th>
                <th className="py-2.5">Amount</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {invoices.map((inv) => (
                <tr key={inv.id} className="text-slate-300">
                  <td className="py-3">{inv.date}</td>
                  <td className="py-3 font-mono">{inv.id}</td>
                  <td className="py-3 font-semibold">{inv.amount}</td>
                  <td className="py-3">
                    <span className="rounded-full bg-green-500/10 border border-green-500/20 px-2 py-0.5 text-[9px] font-bold text-green-400 capitalize">
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
