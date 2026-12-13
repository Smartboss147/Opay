import { useState } from 'react';
import { ChevronLeft, ChevronRight, Gamepad2, Trophy, MoreHorizontal, Zap } from 'lucide-react';

interface BettingProps {
  onClose: () => void;
  onComplete: (amount: number, title: string) => void;
  onOpenHistory?: () => void;
}

export default function Betting({ onClose, onComplete, onOpenHistory }: BettingProps) {
  const [userId, setUserId] = useState('09068422417');
  const [activeBookie, setActiveBookie] = useState('SportyBet');

  const bookies = [
    { name: 'SportyBet', logo: 'S' },
    { name: 'BETANO', logo: 'B' },
    { name: 'iLOTBet', logo: 'i' },
    { name: 'More', logo: '...' },
  ];

  const amounts = [
    { amount: 100 },
    { amount: 500, pay: 490 },
    { amount: 1000, pay: 960 },
    { amount: 2000, pay: 1920 },
    { amount: 5000, pay: 4800 },
    { amount: 10000, pay: 9600 },
  ];

  return (
    <div className="fixed inset-0 bg-[#121212] z-[70] flex flex-col">
      <header className="flex items-center justify-between px-4 py-4 border-b border-gray-800">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="text-white">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-white text-lg font-bold">Betting</h1>
        </div>
        <button onClick={() => onOpenHistory?.()} className="text-[#00D094] font-medium text-sm">History</button>
      </header>

      <div className="flex-1 overflow-y-auto">
        {/* Hot Games */}
        <section className="p-4">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-4 text-xs font-bold text-gray-500">
              <div className="flex items-center gap-1 text-purple-400">
                <Gamepad2 size={16} />
                <span>Sports Code</span>
              </div>
              <div className="flex items-center gap-1 text-[#00D094] border-b-2 border-[#00D094] pb-1">
                <Trophy size={16} />
                <span>Hot Games</span>
              </div>
            </div>
            <button className="text-gray-500 text-[10px] font-bold flex items-center gap-1">More <ChevronRight size={14} /></button>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { title: 'BEST AVIATOR', img: 'https://placehold.co/200x120/444/white?text=AVIATOR', color: 'bg-indigo-900/40' },
              { title: 'Sweet Candy', img: 'https://placehold.co/200x120/444/white?text=CANDY', color: 'bg-pink-900/40' },
              { title: 'Million Treasure', img: 'https://placehold.co/200x120/444/white?text=TREASURE', color: 'bg-yellow-900/40' },
            ].map((game, i) => (
              <div key={i} className={`min-w-[140px] rounded-2xl overflow-hidden ${game.color} border border-gray-800`}>
                <img src={game.img} alt={game.title} className="w-full h-20 object-cover" />
                <div className="p-2 text-center text-white text-[10px] font-bold uppercase truncate">{game.title}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Hot Offers */}
        <section className="px-4 py-2">
            <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-1 text-orange-500 font-bold text-xs uppercase">
                    🔥 Hot Offers
                </div>
                <div className="flex items-center gap-2">
                    <span className="bg-[#00D094]/10 text-[#00D094] text-[10px] font-bold px-2 py-0.5 rounded">₦100</span>
                    <button className="text-gray-500 text-[10px] font-bold flex items-center gap-1">All <ChevronRight size={14} /></button>
                </div>
            </div>

            <div className="grid grid-cols-5 gap-3">
                <div className="col-span-3 bg-[#1E2228] rounded-2xl overflow-hidden h-32 relative border border-gray-800">
                    <img src="https://placehold.co/400x200/444/white?text=WIN+A+HOUSE" alt="promo" className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 bg-black/40 text-white text-[8px] px-1 rounded">AD</div>
                </div>
                <div className="col-span-2 bg-[#1E2228] rounded-2xl p-4 flex flex-col items-center justify-between border border-gray-800">
                    <div className="text-center">
                        <span className="text-[#00D094] text-xl font-black italic">₦100</span>
                        <p className="text-gray-500 text-[8px] mt-1">EasyWin Voucher</p>
                    </div>
                    <button className="bg-transparent border border-[#00D094] text-[#00D094] text-[10px] font-bold px-4 py-1 rounded-full">Get</button>
                </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-yellow-900/40 to-yellow-600/40 rounded-xl h-10 flex items-center justify-center border border-yellow-500/20 overflow-hidden relative">
                 <div className="bg-yellow-500 text-black text-[9px] font-black px-4 py-1 uppercase tracking-tighter absolute left-0 h-full flex items-center">Stand a chance to</div>
                 <div className="text-yellow-400 font-black italic text-xl uppercase tracking-tighter ml-20">WIN A HOUSE</div>
                 <div className="bg-red-600 text-white text-[8px] font-black px-2 py-0.5 rounded absolute right-2">TAKE PART</div>
            </div>
        </section>

        {/* Bookie Selection */}
        <section className="p-4 flex gap-4 overflow-x-auto scrollbar-hide">
          {bookies.map((bookie) => (
            <button 
                key={bookie.name} 
                onClick={() => setActiveBookie(bookie.name)}
                className="flex flex-col items-center gap-2 min-w-[70px]"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-black ${activeBookie === bookie.name ? 'ring-2 ring-[#00D094] ring-offset-2 ring-offset-[#121212]' : 'bg-gray-800/50'}`}>
                {bookie.name === 'SportyBet' ? <div className="bg-red-600 w-10 h-10 rounded-full flex items-center justify-center">S</div> : bookie.logo}
              </div>
              <span className={`text-[10px] font-bold ${activeBookie === bookie.name ? 'text-white' : 'text-gray-500'}`}>{bookie.name}</span>
            </button>
          ))}
        </section>

        {/* Form */}
        <section className="px-4 py-2 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
                <label className="text-gray-400 text-xs font-bold uppercase">User ID</label>
                <input 
                    type="text" 
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className="bg-[#1E2228] p-4 rounded-xl text-white font-bold text-xl focus:outline-none border border-gray-800"
                />
            </div>

            <div className="flex flex-col gap-4">
                <label className="text-gray-400 text-xs font-bold uppercase">Select Amount</label>
                <div className="grid grid-cols-3 gap-3">
                    {amounts.map((opt) => (
                        <button 
                            key={opt.amount}
                            onClick={() => onComplete(opt.amount, `Betting Top-up - ${activeBookie}`)}
                            className="bg-[#1E2228] border border-gray-800 p-4 rounded-xl flex flex-col items-center justify-center gap-1 active:bg-gray-800"
                        >
                            <span className="text-white text-lg font-black tracking-tighter">₦{opt.amount.toLocaleString()}</span>
                            {opt.pay && <span className="text-[#00D094] text-[9px] font-bold">Pay ₦{opt.pay}</span>}
                        </button>
                    ))}
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
