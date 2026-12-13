import { useState } from 'react';
import { ChevronLeft, User, Phone, CheckCircle2, Search, Smartphone, MoreHorizontal, LayoutGrid, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AirtimeDataProps {
  type: 'Airtime' | 'Data';
  onClose: () => void;
  onComplete: (amount: number, title: string) => void;
  onOpenHistory?: () => void;
}

export default function AirtimeData({ type, onClose, onComplete, onOpenHistory }: AirtimeDataProps) {
  const [phoneNumber, setPhoneNumber] = useState('080 8000 0597');
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  const airtimeOptions = [
    { amount: 50, cashback: 1 },
    { amount: 100, cashback: 2 },
    { amount: 200, cashback: 4 },
    { amount: 500, cashback: 5 },
    { amount: 1000, cashback: 10 },
    { amount: 2000, cashback: 18 },
  ];

  const dataPlans = [
    { label: '250MB', duration: '1 Day', amount: 50, cashback: 0.5, tag: 'Night Plan' },
    { label: '1GB', duration: '1 Day', amount: 500, cashback: 5 },
    { label: '4GB', duration: '2 Days', amount: 990, cashback: 10, percent: true },
    { label: '6GB', duration: '2 Days', amount: 1490, cashback: 15, percent: true, sub: '2GB Youtube N...' },
    { label: '8GB', duration: '7 Days', amount: 2490, cashback: 25, percent: true, sub: '2GB Youtube N...' },
    { label: '10GB', duration: '7 Days', amount: 2960, cashback: 30, percent: true, sub: '2GB Youtube N...' },
  ];

  const handlePay = (amount: number, label: string) => {
    onComplete(amount, `${type} Purchase - ${label}`);
  };

  return (
    <div className="fixed inset-0 bg-[#121212] z-[70] flex flex-col">
      <header className="flex items-center justify-between px-4 py-4 border-b border-gray-800">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="text-white">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-white text-lg font-bold">{type}</h1>
        </div>
        <button onClick={() => onOpenHistory?.()} className="text-[#00D094] font-medium text-sm">History</button>
      </header>

      <div className="flex-1 overflow-y-auto">
        {/* Banner */}
        <div className="p-4">
            <div className="bg-gradient-to-r from-gray-900 to-black rounded-xl h-32 overflow-hidden relative border border-gray-800">
                 <img src={type === 'Airtime' ? "https://placehold.co/600x200/222/00D094?text=Being+Offline+Feels+Like+Stranded" : "https://placehold.co/600x200/222/00D094?text=Prepaid+Or+Postpaid+Electricity"} alt="banner" className="w-full h-full object-cover opacity-60" />
                 <div className="absolute inset-0 p-4 flex flex-col justify-center">
                    <h3 className="text-white font-bold text-sm w-1/2">
                        {type === 'Airtime' ? "Being Offline Feels Like Being Stranded" : "Prepaid Or Postpaid Electricity"}
                    </h3>
                    <p className="text-[#00D094] text-[10px] mt-1 font-bold">Top Up Data In A Blink</p>
                 </div>
            </div>
        </div>

        {/* Input Section */}
        <div className="px-4 py-2 flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-xs">airtel</div>
                    <ChevronLeft size={16} className="-rotate-90 text-gray-500" />
                </div>
                <div className="flex-1 px-3">
                    <input 
                        type="text" 
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="bg-transparent text-white text-xl font-bold focus:outline-none w-full"
                    />
                </div>
                <div className="flex items-center gap-4 text-gray-400">
                    <ChevronLeft size={20} className="-rotate-90" />
                    <User size={20} />
                </div>
            </div>

            <div className="bg-[#1E2228] p-3 rounded-xl flex items-center justify-between border border-gray-800">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-purple-500/20 text-purple-400 flex items-center justify-center">
                        <Smartphone size={14} />
                    </div>
                    <span className="text-white text-xs font-bold">Voucher</span>
                    <span className="text-teal-400 text-xs font-black">₦40</span>
                    <span className="text-teal-400 text-xs font-black">₦10</span>
                </div>
                <div className="flex items-center gap-1 text-gray-500 text-xs font-bold">
                    More <ChevronLeft size={14} className="rotate-180" />
                </div>
            </div>
        </div>

        {/* Promo Bar */}
        <div className="px-4 mt-2">
            <div className="bg-gradient-to-r from-teal-900 to-teal-600 p-2 rounded-xl flex items-center justify-center gap-2 text-white text-[10px] font-black uppercase tracking-widest italic">
                Simply Dial <span className="bg-indigo-900 px-2 py-0.5 rounded">*955*{type === 'Airtime' ? '3' : '4'}*amount#</span>
            </div>
        </div>

        {type === 'Airtime' ? (
          <section className="p-4 mt-2">
            <h2 className="text-white text-sm font-bold mb-4">Top up</h2>
            <div className="grid grid-cols-3 gap-3">
              {airtimeOptions.map((opt) => (
                <button 
                  key={opt.amount}
                  onClick={() => handlePay(opt.amount, `₦${opt.amount} Airtime`)}
                  className="bg-[#1E2228] border border-gray-800 p-4 rounded-xl flex flex-col items-center gap-2 relative overflow-hidden active:bg-gray-800"
                >
                  <span className="text-[#00D094] text-[9px] font-bold">₦{opt.cashback} Cashback</span>
                  <span className="text-white text-xl font-black">₦{opt.amount}</span>
                </button>
              ))}
            </div>
            
            <div className="mt-8 bg-[#1E2228] border-b border-gray-800 p-4 flex justify-between items-center">
                <div className="flex items-baseline gap-1">
                    <span className="text-white font-bold">₦</span>
                    <input type="number" placeholder="50 - 500,000" className="bg-transparent text-white focus:outline-none w-32 placeholder-gray-600" />
                </div>
                <button className="bg-[#00D094]/10 text-[#00D094]/50 font-bold px-6 py-2 rounded-full border border-[#00D094]/10">Pay</button>
            </div>
          </section>
        ) : (
          <section className="p-4">
            <h2 className="text-white text-sm font-bold mb-4">Data Plans</h2>
            <div className="flex gap-6 border-b border-gray-800 mb-4 overflow-x-auto pb-2 scrollbar-hide text-[11px] font-bold text-gray-500">
                <span className="text-[#00D094] border-b-2 border-[#00D094] pb-2">HOT</span>
                <span className="whitespace-nowrap pb-2">Extra Night</span>
                <span className="pb-2">Daily</span>
                <span className="pb-2">Weekly</span>
                <span className="pb-2">Monthly</span>
                <span className="whitespace-nowrap pb-2">3 Mo</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {dataPlans.map((plan, i) => (
                <button 
                  key={i}
                  onClick={() => handlePay(plan.amount, plan.label)}
                  className="bg-[#1E2228] border border-gray-800 p-4 rounded-xl flex flex-col items-center gap-1 relative overflow-hidden active:bg-gray-800 text-center"
                >
                  {plan.percent && <span className="absolute top-0 right-0 bg-red-500 text-[8px] p-1 font-bold">%</span>}
                  <h4 className="text-white text-lg font-black">{plan.label}</h4>
                  <p className="text-gray-500 text-[9px] font-bold">{plan.duration}</p>
                  <p className="text-gray-400 text-xs font-bold mt-1">₦{plan.amount}</p>
                  <p className="text-[#00D094] text-[9px] font-bold">₦{plan.cashback} Cashback</p>
                  {plan.tag && <div className="mt-1 bg-orange-900/20 text-orange-400 text-[8px] px-1 py-0.5 rounded">{plan.tag} ℹ️</div>}
                  {plan.sub && <p className="text-orange-400 text-[8px] mt-1 truncate w-full">{plan.sub} ℹ️</p>}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* More Events */}
        <section className="p-4 mt-4">
            <h2 className="text-white text-sm font-bold mb-4">More Events</h2>
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 bg-[#1E2228] p-4 rounded-2xl">
                    <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400">
                        <LayoutGrid size={24} />
                    </div>
                    <div>
                        <h4 className="text-white text-xs font-bold">Don't Just Watch the World Cup</h4>
                        <p className="text-gray-500 text-[10px]">Join the promo, stake on iLOTBet, and stan...</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 bg-[#1E2228] p-4 rounded-2xl">
                    <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-400">
                        <ShoppingBag size={24} />
                    </div>
                    <div>
                        <h4 className="text-white text-xs font-bold">Super Voucher Package</h4>
                        <p className="text-gray-500 text-[10px]">Claim 15 Discounts with ₦99 on any Bill</p>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
