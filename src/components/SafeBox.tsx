import { ChevronLeft, ChevronRight, Settings, Smartphone, ShieldCheck, ArrowUpRight, History } from 'lucide-react';
import { UserAccount } from '../types';

interface SafeBoxProps {
  user: UserAccount;
  onClose: () => void;
}

export default function SafeBox({ user, onClose }: SafeBoxProps) {
  const activities = [
    { title: 'Interest', amount: 2.70, date: '01 Jul 2026 03:37:31' },
    { title: 'Interest', amount: 2.79, date: '01 Jun 2026 03:37:01' },
    { title: 'Interest', amount: 2.70, date: '01 May 2026 03:27:26' },
    { title: 'Interest', amount: 2.65, date: '01 Apr 2026 04:26:08' },
  ];

  return (
    <div className="fixed inset-0 bg-[#121212] z-[70] flex flex-col">
      <header className="flex items-center justify-between px-4 py-4 border-b border-gray-800 bg-[#121212]">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="text-white">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-white text-lg font-bold">SafeBox</h1>
        </div>
        <button className="text-[#00D094] font-medium text-sm">More</button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        {/* Main Card */}
        <section className="bg-gradient-to-br from-green-900/40 to-black rounded-3xl p-6 relative overflow-hidden border border-green-500/10">
          <div className="flex justify-between items-start mb-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-white text-sm font-medium">SafeBox</span>
                <span className="bg-white/10 text-white text-[10px] px-2 py-0.5 rounded-full border border-white/20">15% p.a.</span>
              </div>
              <div className="flex items-baseline gap-1 text-white font-black text-5xl tracking-tighter">
                <span className="text-2xl">₦</span>
                <span>{user.safeBoxBalance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</span>
              </div>
              <p className="text-gray-500 text-[11px] mt-4 font-medium italic">Save daily, weekly or monthly with discipline</p>
            </div>
            <div className="w-24 h-24 relative">
                <div className="absolute inset-0 bg-green-500/20 rounded-full blur-2xl"></div>
                <img src="https://api.dicebear.com/7.x/icons/svg?seed=safe&backgroundColor=00D094" alt="safe" className="w-full h-full object-contain relative z-10" />
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex justify-between items-center mt-2">
             <div className="flex items-center gap-2">
                <span className="text-gray-400 text-[11px] font-medium">Next Free Withdrawal</span>
                <span className="bg-white/10 text-white text-[10px] px-2 py-0.5 rounded-full border border-white/10">Quarterly</span>
             </div>
             <div className="flex items-center gap-1 text-[#00D094] text-[11px] font-bold">
                <span>30 Sep 2026</span>
                <ChevronRight size={14} />
             </div>
          </div>
        </section>

        {/* Regular Save Toggle */}
        <div className="bg-[#1E2228] p-4 rounded-2xl flex items-center justify-between border border-gray-800">
            <div className="flex items-center gap-3">
                <span className="text-white text-sm font-bold">Regular Save</span>
                <span className="bg-gray-800 text-gray-500 text-[10px] px-2 py-0.5 rounded-full font-bold">Off</span>
            </div>
            <button className="bg-[#00D094] text-black text-xs font-black px-5 py-2 rounded-full">
                Turn on
            </button>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-3">
            {[
                { icon: ArrowUpRight, label: 'Withdraw', color: 'bg-green-500/10 text-green-500' },
                { icon: History, label: 'Interests', color: 'bg-teal-500/10 text-teal-500' },
                { icon: Settings, label: 'Settings', color: 'bg-gray-800 text-gray-400' },
            ].map((btn, i) => (
                <button key={i} className="bg-[#1E2228] p-4 rounded-2xl flex flex-col items-center gap-2 border border-gray-800">
                    <div className={`w-10 h-10 rounded-xl ${btn.color} flex items-center justify-center`}>
                        <btn.icon size={20} />
                    </div>
                    <span className="text-xs text-white font-bold">{btn.label}</span>
                </button>
            ))}
        </div>

        {/* Recent Activities */}
        <section className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
                <h2 className="text-white text-sm font-bold uppercase tracking-wider opacity-60">Recent activities</h2>
                <ChevronRight size={18} className="text-gray-600 rotate-90" />
            </div>

            <div className="bg-[#1E2228] rounded-3xl overflow-hidden divide-y divide-gray-800/50">
                {activities.map((act, i) => (
                    <div key={i} className="p-5 flex justify-between items-center">
                        <div className="flex flex-col gap-1">
                            <span className="text-white text-sm font-bold">{act.title}</span>
                            <span className="text-gray-500 text-[10px]">{act.date}</span>
                        </div>
                        <span className="text-[#00D094] text-sm font-black">+₦{act.amount.toFixed(2)}</span>
                    </div>
                ))}
            </div>
        </section>

        {/* Floating Deposit Button */}
        <div className="sticky bottom-4 left-0 right-0 px-4 mt-auto">
            <button className="w-full bg-[#00D094] text-black text-lg font-black py-4 rounded-full shadow-2xl shadow-[#00D094]/30 active:scale-95 transition-transform">
                Deposit Now
            </button>
        </div>
      </div>
      
      {/* CSR Badge */}
      <div className="fixed right-6 bottom-24 z-[80] flex flex-col items-center">
          <div className="relative">
              <div className="w-14 h-14 rounded-full border-2 border-white/20 p-0.5">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="CSR" className="w-full h-full rounded-full bg-gray-800" />
              </div>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-white text-indigo-900 text-[8px] font-black px-2 py-0.5 rounded-full uppercase border border-indigo-900">CSR</div>
          </div>
      </div>
    </div>
  );
}
