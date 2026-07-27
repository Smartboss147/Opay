import { Zap, Globe, ShoppingBag, Percent, ShieldCheck } from 'lucide-react';

export default function Cards() {
  return (
    <div className="flex flex-col gap-4 pb-24">
      <header className="flex justify-between items-center px-4 py-3">
        <h1 className="text-white text-xl font-bold">OPay Cards</h1>
        <button className="text-[#00D094] font-medium text-sm">Q&A</button>
      </header>

      <div className="flex px-4 gap-6 mb-2 border-b border-gray-800">
        <button className="text-white font-bold border-b-2 border-[#00D094] pb-2 text-sm flex-1">Virtual Card</button>
        <button className="text-gray-500 font-medium pb-2 text-sm flex-1">Physical Card</button>
      </div>

      {/* Card Preview */}
      <section className="px-4 py-6 flex justify-center items-center overflow-x-hidden relative h-[240px]">
        {/* Decorative side cards */}
        <div className="absolute -left-12 w-[180px] h-[110px] bg-gradient-to-br from-orange-400 to-red-600 rounded-xl opacity-40 blur-[1px] rotate-[-5deg]"></div>
        <div className="absolute -right-12 w-[180px] h-[110px] bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl opacity-40 blur-[1px] rotate-[5deg]"></div>
        
        {/* Main Card */}
        <div className="w-[300px] h-[180px] bg-[#00D094] rounded-2xl p-5 shadow-2xl z-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl"></div>
          
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-1">
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-black font-bold text-[10px]">O</div>
              <span className="text-white font-bold text-xl">OPay</span>
            </div>
          </div>

          <div className="text-white/80 text-sm font-medium">Virtual Card</div>

          <div className="flex justify-end">
            <span className="text-red-600 font-black italic text-xl">Verve</span>
          </div>
        </div>
      </section>

      {/* Card Benefits */}
      <section className="mx-4 bg-[#1E2228] rounded-3xl p-6 flex flex-col gap-6">
        <div className="flex items-center justify-center -mt-8 mb-2">
            <span className="bg-[#00D094]/10 text-[#00D094] px-4 py-1 rounded-full text-xs font-bold border border-[#00D094]/30">
                OPay Verve Classic
            </span>
        </div>

        {[
          { icon: Zap, title: 'Instant Access', desc: 'Use it instantly after quick application', accent: 'quick application' },
          { icon: Globe, title: 'Accepted at 40,000+ Online Mercha...', desc: 'Including GooglePlay, Netflix, Glovo, Shein, Jumia, Konga, Uber Wallet Funding , and more', accent: '' },
          { icon: ShoppingBag, title: 'Self-managed Transactions', desc: 'Unique Merchant Control, Unlimited Convenience', accent: 'Unique' },
          { icon: Percent, title: 'NO maintenance fee', desc: 'Free & switch your favorite card design anytime', accent: 'favorite card design' },
          { icon: ShieldCheck, title: 'Safe & Secure', desc: 'Fully compliant with PCIDSS standards', accent: '' },
        ].map((benefit, i) => (
          <div key={i} className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gray-800 flex items-center justify-center text-white flex-shrink-0">
              <benefit.icon size={24} />
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="text-white text-sm font-bold">{benefit.title}</h4>
              <p className="text-gray-500 text-xs leading-tight">
                {benefit.desc.split(benefit.accent).map((part, index, array) => (
                    <span key={index}>
                        {part}
                        {index < array.length - 1 && <span className="text-teal-400">{benefit.accent}</span>}
                    </span>
                ))}
              </p>
            </div>
          </div>
        ))}

        <button className="bg-[#00D094] text-black font-bold py-4 rounded-full mt-2 text-lg shadow-lg shadow-[#00D094]/20 active:scale-95 transition-transform">
          Get It Now
        </button>
      </section>
    </div>
  );
}
