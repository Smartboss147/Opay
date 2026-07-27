import { MoreHorizontal, HelpCircle, ChevronRight, Gift, Users, Play, Package, Flame } from 'lucide-react';

export default function Rewards() {
  return (
    <div className="flex flex-col gap-4 pb-24">
      <header className="flex justify-between items-center px-4 py-3">
        <h1 className="text-white text-xl font-bold">Rewards</h1>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white">
            <MoreHorizontal size={20} />
          </div>
        </div>
      </header>

      <section className="px-4 flex gap-4">
        <div className="flex-1 flex flex-col gap-1">
          <div className="flex items-center gap-1 text-gray-500 text-xs">
            <span>Cashback</span>
            <HelpCircle size={14} />
          </div>
          <div className="flex items-center gap-1">
            <div className="w-5 h-5 rounded-full bg-yellow-500 flex items-center justify-center text-black font-bold text-[10px]">₦</div>
            <span className="text-white text-2xl font-bold">₦0.00</span>
            <ChevronRight size={20} className="text-gray-500" />
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-1 items-end">
          <div className="flex items-center gap-2">
            <span className="bg-[#00D094]/10 text-[#00D094] px-1.5 py-0.5 rounded text-[10px] font-bold">Voucher ₦225</span>
          </div>
          <div className="flex items-center gap-2">
            <Package size={20} className="text-green-800" />
            <span className="text-white text-2xl font-bold">7</span>
            <ChevronRight size={20} className="text-gray-500" />
          </div>
        </div>
      </section>

      {/* Grid of reward types */}
      <section className="px-4 grid grid-cols-4 gap-2 my-2">
        {[
          { icon: Gift, label: 'Friday Bonus', color: 'bg-green-900/30' },
          { icon: Users, label: 'Refer Friends', color: 'bg-pink-900/30' },
          { icon: Play, label: 'Play4aChild', color: 'bg-yellow-900/30' },
          { icon: Package, label: 'Voucher Pack', color: 'bg-teal-900/30' },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center text-white relative`}>
                {item.label === 'Friday Bonus' && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-[6px] px-1 rounded-sm text-white font-bold leading-tight">VOUCHER 200</span>
                )}
              <item.icon size={28} />
            </div>
            <span className="text-[10px] text-gray-400 text-center">{item.label}</span>
          </div>
        ))}
      </section>

      {/* Vouchers */}
      <section className="mx-4">
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-white text-sm font-bold">Hot Vouchers</h2>
          <Package size={14} className="text-[#00D094]" />
        </div>
        
        <div className="flex gap-4 mb-4 text-xs font-medium border-b border-gray-800">
          <div className="relative pb-2">
            <div className="flex items-center gap-1 text-[#00D094]">
              <Flame size={12} fill="currentColor" />
              <span>Hot</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00D094]"></div>
          </div>
          <span className="text-gray-500 pb-2">Data</span>
          <span className="text-gray-500 pb-2">Betting</span>
        </div>

        <div className="bg-[#1E2228] rounded-2xl p-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="text-[#00D094] text-xl font-bold">₦40</div>
            <div>
              <h4 className="text-white text-xs font-bold">Betting Voucher</h4>
              <p className="text-gray-500 text-[10px]">₦600 available</p>
            </div>
          </div>
          <button className="bg-[#00D094] text-black text-xs font-bold px-4 py-1.5 rounded-full">
            Use
          </button>
        </div>
      </section>

      {/* Daily Bonus */}
      <section className="mx-4">
        <h2 className="text-white text-sm font-bold mb-3">Daily Bonus</h2>
        <div className="bg-[#1E2228] rounded-3xl overflow-hidden">
          {[
            { label: 'Glo Airtime', bonus: '+Up to 6%', icon: '📱' },
            { label: '9 Mobile Airtime', bonus: '+Up to 5%', icon: '📱' },
            { label: 'MTN/Airtel Air...', bonus: '+Up to 3.5%', icon: '📱' },
          ].map((item, i) => (
            <div key={i} className={`p-4 flex justify-between items-center ${i !== 2 ? 'border-b border-gray-800/50' : ''}`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-xl">{item.icon}</div>
                <div>
                  <h4 className="text-white text-xs font-bold flex items-center gap-1">
                    {item.label} <div className="w-3 h-3 rounded-full bg-yellow-500 flex items-center justify-center text-[6px] text-black">₦</div> <span className="text-[#00D094] text-[10px]">{item.bonus}</span>
                  </h4>
                  <p className="text-gray-500 text-[10px]">Buy Airtime and get up to {item.bonus.replace('+Up to ', '')} Cashback</p>
                </div>
              </div>
              <button className="bg-[#00D094]/10 text-[#00D094] text-xs font-bold px-4 py-1.5 rounded-full border border-[#00D094]/30">
                Go
              </button>
            </div>
          ))}
          <button className="w-full py-3 text-gray-500 text-xs flex items-center justify-center gap-1 border-t border-gray-800">
            View All <ChevronRight size={14} />
          </button>
        </div>
      </section>
    </div>
  );
}
