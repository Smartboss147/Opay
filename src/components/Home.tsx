import { Eye, Bell, Scan, HelpCircle, ChevronRight, ArrowUpRight, Landmark, Wallet, Phone, Database, Trophy, Tv, ShieldCheck, MoreHorizontal, Gamepad2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Transaction, UserAccount } from '../types';

interface HomeProps {
  user: UserAccount;
  transactions: Transaction[];
  onAction: (action: string) => void;
}

export default function HomeDashboard({ user, transactions, onAction }: HomeProps) {
  return (
    <div className="flex flex-col gap-3 pb-24 px-4 bg-[#121212]">
      {/* Header */}
      <header className="flex justify-between items-center py-4">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
              <div className="w-8 h-8 rounded-full bg-[#00D094] flex items-center justify-center text-black font-bold text-xs">
                O
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border border-black">
               <div className="w-3 h-3 rounded-full bg-blue-500 flex items-center justify-center text-[8px] text-white font-bold">2</div>
            </div>
          </div>
          <h1 className="text-white text-sm font-semibold">Hi,{user.name}</h1>
        </div>
        <div className="flex items-center gap-5 text-white">
          <HelpCircle size={22} className="opacity-80" />
          <Scan size={22} className="opacity-80" />
          <div className="relative">
            <Bell size={22} className="opacity-80" />
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-[9px] px-1.5 rounded-full border border-black font-bold">72</span>
          </div>
        </div>
      </header>

      {/* Balance Card */}
      <section className="bg-[#00D094] rounded-2xl p-5 relative overflow-hidden mb-1 shadow-lg shadow-[#00D094]/10">
        <div className="flex items-center gap-2 text-black/80 text-[11px] font-bold mb-1 uppercase tracking-tight">
          <ShieldCheck size={14} fill="currentColor" />
          <span>Available Balance</span>
          <Eye size={14} />
          <button
            type="button"
            onClick={() => onAction('History')}
            className="ml-auto flex items-center gap-1 cursor-pointer active:opacity-70"
          >
            <span>Transaction History</span>
            <ChevronRight size={14} />
          </button>
        </div>
        
        <div className="flex items-baseline gap-1 text-black font-bold text-2xl mb-4 tracking-tight">
          <span className="text-base">₦</span>
          <span>{user.balance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</span>
          <ChevronRight size={18} className="ml-0.5 opacity-60 self-center" />
        </div>

        <button className="bg-[#121212]/10 border border-black/10 text-black text-xs font-bold px-4 py-2 rounded-full absolute right-5 bottom-5">
          + Add Money
        </button>
      </section>

      {/* Mini Transaction List */}
      <section className="bg-[#1E2228] rounded-2xl overflow-hidden divide-y divide-gray-800/50">
        {transactions.slice(0, 2).map((tx) => (
          <button
            type="button"
            key={tx.id}
            onClick={() => onAction('History')}
            className="w-full p-4 flex items-center gap-3 text-left active:bg-gray-800/50 transition-colors"
          >
             <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.amount < 0 ? 'bg-indigo-500/10 text-indigo-400' : 'bg-purple-500/10 text-purple-400'}`}>
                {tx.amount < 0 ? <ArrowUpRight size={20} /> : <Database size={20} />}
              </div>
              <div className="flex-1 overflow-hidden">
                <h3 className="text-white text-xs font-bold truncate leading-tight">{tx.title}</h3>
                <p className="text-gray-500 text-[10px] mt-0.5">{new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, {new Date(tx.date).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}</p>
              </div>
              <div className="text-right">
                <p className={`text-sm font-black tracking-tighter ${tx.amount < 0 ? 'text-white' : 'text-[#00D094]'}`}>
                  {tx.amount < 0 ? '-' : '+'}₦{Math.abs(tx.amount).toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-[10px] text-[#00D094] font-bold italic">Successful</p>
              </div>
          </button>
        ))}
      </section>

      {/* Quick Actions */}
      <section className="bg-[#1E2228] rounded-2xl p-4 grid grid-cols-3 gap-2 shadow-inner">
        {[
          { icon: Phone, label: 'To OPay', id: 'To OPay' },
          { icon: Landmark, label: 'To Bank', id: 'To Bank' },
          { icon: ArrowUpRight, label: 'Withdraw', id: 'Withdraw' },
        ].map((action) => (
          <button 
            key={action.id}
            onClick={() => onAction(action.id)} 
            className="flex flex-col items-center gap-3 py-2 active:scale-95 transition-transform"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#00D094]/10 flex items-center justify-center text-[#00D094]">
              <action.icon size={28} strokeWidth={2.5} />
            </div>
            <span className="text-xs text-gray-300 font-medium">{action.label}</span>
          </button>
        ))}
      </section>

      {/* Services Grid */}
      <section className="bg-[#1E2228] rounded-2xl p-5 grid grid-cols-4 gap-y-8">
        {[
          { icon: Phone, label: 'Airtime', id: 'Airtime' },
          { icon: Database, label: 'Data', id: 'Data' },
          { icon: Trophy, label: 'Betting', id: 'Betting' },
          { icon: Tv, label: 'TV', id: 'TV' },
          { icon: Wallet, label: 'SafeBox', id: 'SafeBox' },
          { icon: Wallet, label: 'Spend & Save', id: 'Spend & Save' },
          { icon: Gamepad2, label: 'GameCenter', id: 'GameCenter' },
          { icon: MoreHorizontal, label: 'More', id: 'More' },
        ].map((service, i) => (
          <button 
            key={i} 
            onClick={() => onAction(service.id)}
            className="flex flex-col items-center gap-3 relative group"
          >
            <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-gray-300 group-active:bg-gray-800 transition-colors">
              <service.icon size={24} />
            </div>
            <span className="text-[11px] text-gray-400 font-medium">{service.label}</span>
          </button>
        ))}
      </section>

      {/* Promo Banner */}
      <section className="bg-[#1E2228] rounded-2xl p-4 flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-700">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=family" alt="promo" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                  <h3 className="text-white text-xs font-bold">Share OPay with Others</h3>
                  <p className="text-gray-500 text-[10px]">Help a loved one get their own account in minutes</p>
              </div>
          </div>
          <button className="bg-[#00D094] text-black text-[11px] font-black px-5 py-2.5 rounded-full shadow-lg shadow-[#00D094]/10">
              Go
          </button>
      </section>
    </div>
  );
}
