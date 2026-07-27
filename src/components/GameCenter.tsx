import { ChevronLeft, History, Trophy, Gamepad2, Play } from 'lucide-react';
import { UserAccount } from '../types';

interface GameCenterProps {
  user: UserAccount;
  onClose: () => void;
}

export default function GameCenter({ user, onClose }: GameCenterProps) {
  const games = [
    { 
      title: 'Free Gifts Every Day', 
      desc: 'Gifts of over ₦1000, click to claim>>', 
      players: '41,656', 
      img: 'https://images.unsplash.com/photo-1513297844881-60930c1105b6?w=800&q=80',
      action: 'PLAY'
    },
    { 
      title: 'AVIATOR', 
      desc: 'Fly high and cash out before you crash.', 
      players: '39,151', 
      img: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=800&q=80',
      action: 'PLAY',
      multiplier: '523.27x'
    },
    { 
      title: 'Football World', 
      desc: 'England League / World Cup', 
      players: '33,936', 
      img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
      action: 'PLAY'
    },
  ];

  return (
    <div className="fixed inset-0 bg-[#121212] z-[70] flex flex-col">
      <header className="flex items-center justify-between px-4 py-4 border-b border-gray-800 bg-[#121212]">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="text-white">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-white text-lg font-bold">Game Center</h1>
        </div>
        <button className="text-gray-400 font-medium text-sm">Transactions</button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        {/* Balance Card */}
        <section className="bg-[#1E2228] rounded-2xl p-5 border border-gray-800">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
              <Trophy size={14} className="text-green-500" />
            </div>
            <span>Balance</span>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-baseline gap-1 text-white font-black text-4xl tracking-tighter">
              <span className="text-2xl">₦</span>
              <span>{user.gameBalance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</span>
            </div>
            <button className="bg-[#00D094] text-black text-sm font-black px-6 py-2 rounded-full">
              Top Up
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <div className="w-5 h-5 rounded-sm bg-yellow-500/20 flex items-center justify-center">
              <History size={12} className="text-yellow-500" />
            </div>
            <span className="text-gray-500 text-xs font-medium">Coupon Bag: </span>
            <span className="text-[#00D094] text-xs font-bold">0</span>
          </div>

          <div className="mt-6 bg-orange-900/10 border border-orange-500/20 p-3 rounded-xl flex items-start gap-2">
             <div className="w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center text-black text-[10px] font-bold mt-0.5">!</div>
             <p className="text-orange-400 text-[11px] font-medium leading-tight">
                Your balance is empty. Top up now to play your first game !
             </p>
          </div>
        </section>

        {/* Popular Games */}
        <section className="flex flex-col gap-4">
          <h2 className="text-white text-lg font-bold">Popular Games</h2>
          {games.map((game, i) => (
            <div key={i} className="relative rounded-3xl overflow-hidden h-[200px] group">
              <img src={game.img} alt={game.title} className="w-full h-full object-cover brightness-50 group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="flex items-center gap-2 text-white/60 text-xs font-bold mb-1">
                      <Gamepad2 size={14} />
                      <span>{game.players}</span>
                    </div>
                    {game.multiplier && (
                        <div className="text-[#00D094] text-4xl font-black italic tracking-tighter mb-2">
                            {game.multiplier}
                        </div>
                    )}
                    <h3 className="text-white text-2xl font-black tracking-tighter uppercase">{game.title}</h3>
                    <p className="text-white/70 text-xs font-medium mt-1">{game.desc}</p>
                  </div>
                  <button className="bg-[#00D094] text-black text-xs font-black px-6 py-2.5 rounded-full shadow-lg shadow-[#00D094]/20 active:scale-95 transition-transform">
                    {game.action}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
