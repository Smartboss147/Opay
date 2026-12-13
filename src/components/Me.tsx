import { Settings, ShieldCheck, ChevronRight, FileText, Smartphone, CreditCard, Store, Users, UserCheck, Headset } from 'lucide-react';
import { UserAccount } from '../types';

interface MeProps {
  user: UserAccount;
  onOpenHistory?: () => void;
}

export default function Me({ user, onOpenHistory }: MeProps) {
  return (
    <div className="flex flex-col gap-4 pb-24">
      {/* Header */}
      <header className="flex justify-between items-center px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/20 relative">
            <div className="absolute top-0 right-0 w-3 h-3 bg-[#00D094] rounded-full border-2 border-[#121212]"></div>
            <div className="w-8 h-8 rounded-full bg-[#00D094] flex items-center justify-center text-black font-bold">O</div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-white text-lg font-bold">Hi,{user.name}</h1>
            <div className="bg-[#2D333B] px-2 py-0.5 rounded text-[10px] text-gray-300 flex items-center gap-1 w-fit">
              <span className="w-3 h-3 rounded-full bg-blue-500 flex items-center justify-center text-[8px] text-white font-bold">2</span>
              Upgrade to Tier {user.tier}
            </div>
          </div>
        </div>
        <Settings className="text-white" size={22} />
      </header>

      {/* Balance Summary */}
      <section className="mx-4 bg-[#121212] relative flex flex-col gap-1 mb-4">
        <div className="flex items-center gap-2 text-gray-500 text-xs">
          <span>Total Balance</span>
          <Smartphone size={12} />
        </div>
        <div className="flex justify-between items-center">
            <div className="flex items-baseline gap-1 text-white font-bold text-2xl">
                <span className="text-base">₦</span>
                <span>{user.balance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="bg-green-900/20 text-green-500 text-[10px] font-bold px-2 py-1 rounded-full border border-green-500/20">
                Interest Credited Today +₦0.09
            </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mr-40 mt-10">
            <div className="w-24 h-24 rounded-full bg-[#00D094]/10 flex items-center justify-center border border-[#00D094]/20 blur-sm"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#00D094] flex items-center justify-center shadow-[0_0_20px_rgba(0,208,148,0.4)]">
                <ShieldCheck size={32} className="text-black" />
            </div>
        </div>
      </section>

      {/* Security Alert Banner */}
      <section className="mx-4 bg-[#00D094]/90 rounded-2xl p-4 flex justify-between items-center text-black">
        <div className="flex-1">
          <div className="flex items-center gap-1 font-bold text-xs mb-1">
            <ShieldCheck size={14} />
            <span>Security Check is not turned on</span>
          </div>
          <p className="text-[10px] leading-tight font-medium">Make your account more secure with extra safety checks.</p>
        </div>
        <button className="bg-black/80 text-white text-xs font-bold px-4 py-2 rounded-xl">
          Turn On
        </button>
      </section>

      {/* List Sections */}
      <section className="mx-4 bg-[#1E2228] rounded-3xl overflow-hidden divide-y divide-gray-800">
        {[
          { icon: FileText, label: 'Transaction History', color: 'text-green-400' },
          { icon: UserCheck, label: 'Account Limits', sub: 'View your transaction limits', color: 'text-green-500' },
          { icon: CreditCard, label: 'Bank Card/Account', sub: 'Add payment option', color: 'text-teal-400' },
          { icon: Store, label: 'My BizPayment', sub: 'Receive payment for business', color: 'text-green-600', badge: 'Fast TFR' },
          { icon: Users, label: 'OJunior', sub: 'Create an account for your child/ward', color: 'text-green-500' },
        ].map((item, i) => (
          <div
            key={i}
            onClick={() => {
              if (item.label === 'Transaction History' && onOpenHistory) {
                onOpenHistory();
              }
            }}
            className="p-4 flex justify-between items-center active:bg-gray-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center ${item.color}`}>
                <item.icon size={22} />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold">{item.label}</h4>
                {item.sub && <p className="text-gray-500 text-[10px]">{item.sub}</p>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {item.badge && (
                  <span className="bg-pink-500 text-[8px] px-1.5 py-0.5 rounded-full text-white font-bold leading-none">{item.badge}</span>
              )}
              <ChevronRight size={18} className="text-gray-500" />
            </div>
          </div>
        ))}
      </section>

      {/* Another Section */}
      <section className="mx-4 bg-[#1E2228] rounded-3xl overflow-hidden divide-y divide-gray-800">
        {[
          { icon: ShieldCheck, label: 'Security Center', sub: 'Protect your funds', color: 'text-[#00D094]' },
          { icon: Headset, label: 'Customer Service Center', color: 'text-teal-400' },
        ].map((item, i) => (
          <div key={i} className="p-4 flex justify-between items-center active:bg-gray-800 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center ${item.color}`}>
                <item.icon size={22} />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold">{item.label}</h4>
                {item.sub && <p className="text-gray-500 text-[10px]">{item.sub}</p>}
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-500" />
          </div>
        ))}
      </section>
    </div>
  );
}
