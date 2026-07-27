import { ChevronLeft, ChevronRight, Smartphone, ShieldCheck, Heart } from 'lucide-react';

interface SpendAndSaveProps {
  onClose: () => void;
}

export default function SpendAndSave({ onClose }: SpendAndSaveProps) {
  return (
    <div className="fixed inset-0 bg-[#121212] z-[70] flex flex-col">
      <header className="flex items-center justify-between px-4 py-4 border-b border-gray-800 bg-[#121212]">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="text-white">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-white text-lg font-bold">Spend & Save</h1>
        </div>
        <button className="text-[#00D094] font-medium text-sm">More</button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
        {/* Banner Card */}
        <section className="bg-gradient-to-br from-green-900/30 to-black rounded-3xl p-6 relative overflow-hidden border border-green-500/10">
          <div className="relative z-10">
            <h2 className="text-white text-3xl font-black tracking-tighter mb-2">Spend & Save</h2>
            <p className="text-gray-400 text-sm font-medium w-2/3 leading-tight mb-4">
              Save a percentage or fixed amount every time you spend or transfer.
            </p>
            <div className="flex items-center gap-1 bg-green-500/10 text-green-500 text-[10px] font-bold px-2 py-1 rounded-full border border-green-500/20 w-fit">
              <ShieldCheck size={12} />
              <span>Powered by OPay Microfinance Bank</span>
            </div>
          </div>
          <div className="absolute top-0 right-0 h-full w-1/3 flex items-center justify-center p-4">
              <img src="https://api.dicebear.com/7.x/icons/svg?seed=jar&backgroundColor=00D094" alt="jar" className="w-full h-auto object-contain opacity-60" />
          </div>
        </section>

        {/* About Section */}
        <section className="flex flex-col gap-4">
          <h3 className="text-white text-lg font-bold">About Spend & Save</h3>
          <div className="bg-[#1E2228] rounded-3xl p-6 flex flex-col gap-8 border border-gray-800">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center flex-shrink-0 text-[#00D094]">
                <Smartphone size={24} />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-white text-sm font-bold">Spend & Save</h4>
                <p className="text-gray-500 text-[11px] leading-tight">
                  Automatically save a fixed amount or percentage with every payment.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center flex-shrink-0 text-yellow-500">
                <Heart size={24} />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-white text-sm font-bold">Interest Yield</h4>
                <p className="text-gray-500 text-[11px] leading-tight">
                  ₦50,000 and below: <span className="text-[#00D094]">15 p.a.</span> Over ₦50,000: the first ₦50,000 at <span className="text-[#00D094]">15 p.a.</span> , the remaining balance at <span className="text-[#00D094]">5% p.a.</span>
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center flex-shrink-0 text-teal-400">
                <Smartphone size={24} />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-white text-sm font-bold">Free & Instant Withdrawal</h4>
                <p className="text-gray-500 text-[11px] leading-tight">
                  Withdraw funds anytime for <span className="text-[#00D094]">free</span>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CSR Badge */}
        <div className="flex justify-end mt-auto mb-20 px-4">
            <div className="flex flex-col items-center">
                <div className="relative">
                    <div className="w-16 h-16 rounded-full border-2 border-white/20 p-0.5">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="CSR" className="w-full h-full rounded-full bg-gray-800" />
                    </div>
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-white text-indigo-900 text-[8px] font-black px-2 py-0.5 rounded-full uppercase border border-indigo-900 shadow-lg">CSR</div>
                </div>
            </div>
        </div>

        {/* Action Button */}
        <div className="fixed bottom-8 left-0 right-0 px-8">
            <button className="w-full bg-[#00D094] text-black text-lg font-black py-4 rounded-full shadow-2xl shadow-[#00D094]/30 active:scale-95 transition-transform">
                Activate Spend&Save
            </button>
            <p className="text-center text-white/40 text-[10px] mt-4 font-bold uppercase tracking-tighter">
                Powered by OPay Microfinance Bank Insured by <span className="text-white font-black italic">NDIC</span>
            </p>
        </div>
      </div>
    </div>
  );
}
