import { Settings, Eye, ChevronRight, BarChart3, Target, Briefcase, Lock, Wallet } from 'lucide-react';
import { UserAccount } from '../types';

interface FinanceProps {
  user: UserAccount;
}

export default function Finance({ user }: FinanceProps) {
  return (
    <div className="flex flex-col gap-4 pb-24">
      <header className="flex justify-between items-center px-4 py-3">
        <h1 className="text-white text-xl font-bold">Finance</h1>
        <Settings className="text-white" size={22} />
      </header>

      <div className="flex px-4 gap-6 mb-2">
        <button className="text-white font-bold border-b-2 border-[#00D094] pb-2 text-lg">Savings</button>
        <button className="text-gray-500 font-medium pb-2 text-lg">Loan</button>
      </div>

      {/* Balance Card */}
      <section className="mx-4 bg-[#00D094] rounded-2xl p-5">
        <div className="flex justify-between items-center text-black/80 text-xs font-medium mb-1">
          <div className="flex items-center gap-1">
            <span>Total Balance</span>
            <Eye size={14} />
          </div>
          <span>Interest Credited Today</span>
        </div>
        
        <div className="flex justify-between items-end">
          <div className="flex items-baseline gap-1 text-black font-bold text-2xl">
            <span className="text-base">₦</span>
            <span>{user.balance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="text-right">
            <p className="text-black font-bold text-lg">+₦{user.interestToday.toFixed(2)}</p>
            <div className="flex items-center text-black/60 text-[10px] justify-end">
              <span>View Assets Breakdown</span>
              <ChevronRight size={10} />
            </div>
          </div>
        </div>
      </section>

      {/* Savings Categories */}
      <section className="mx-4 grid grid-cols-5 gap-2 my-2">
        {[
          { icon: BarChart3, label: 'OWealth', color: 'text-teal-400' },
          { icon: Target, label: 'Targets', color: 'text-green-400' },
          { icon: Briefcase, label: 'SafeBox', color: 'text-teal-600' },
          { icon: Lock, label: 'Fixed', color: 'text-emerald-500', badge: 'New' },
          { icon: Wallet, label: 'Spend & Save', color: 'text-green-500' },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-2 relative">
            {item.badge && (
              <span className="absolute -top-2 bg-red-500 text-[8px] px-1 rounded-full font-bold text-white z-10">
                {item.badge}
              </span>
            )}
            <div className={`w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center ${item.color}`}>
              <item.icon size={24} />
            </div>
            <span className="text-[10px] text-gray-400 text-center">{item.label}</span>
          </div>
        ))}
      </section>

      {/* Promotions */}
      <section className="mx-4 bg-[#1E2228] rounded-2xl p-4 border border-green-900/30">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-white text-sm font-bold">Your Exclusive Rewards!</h3>
          <div className="flex items-center text-[#00D094] text-xs">
            <span>View All</span>
            <ChevronRight size={14} />
          </div>
        </div>
        <p className="text-gray-500 text-xs mb-4">Complete tasks and earn cash rewards.</p>
        
        <div className="bg-[#121418] rounded-xl p-4 flex justify-between items-center border border-gray-800">
          <div>
            <h4 className="text-white text-sm font-medium mb-1">Make a Spend & Save Deposit</h4>
            <div className="flex items-center gap-2">
              <span className="bg-[#00D094]/10 text-[#00D094] px-2 py-0.5 rounded text-[10px] font-bold border border-[#00D094]/20">
                Reward: ₦100
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="text-[10px] text-green-500">To be Signed-up</span>
            <button className="bg-[#00D094] text-black text-xs font-bold px-4 py-1.5 rounded-full">
              Sign-up Now
            </button>
          </div>
        </div>
      </section>

      {/* Info Blocks */}
      <div className="grid grid-cols-2 gap-4 px-4">
        <div className="bg-[#1E2228] rounded-2xl p-4 flex flex-col gap-2">
          <h3 className="text-[#00D094] font-bold text-lg">10,000,000</h3>
          <h4 className="text-white font-bold text-sm">Savers Here</h4>
          <p className="text-gray-500 text-[10px]">Save with OPay and enjoy daily interest.</p>
        </div>
        <div className="bg-[#1E2228] rounded-2xl p-4 flex flex-col gap-2">
          <h3 className="text-[#00D094] font-bold text-lg">SafeBox</h3>
          <h4 className="text-white font-bold text-sm">Flexible savings</h4>
          <p className="text-gray-500 text-[10px]">Earn up to 15% p.a. interest.</p>
        </div>
      </div>
    </div>
  );
}
