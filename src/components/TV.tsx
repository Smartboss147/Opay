import { useState } from 'react';
import { ChevronLeft, ChevronRight, History, Search, User, CreditCard } from 'lucide-react';

interface TVProps {
  onClose: () => void;
  onComplete: (amount: number, title: string) => void;
  onOpenHistory?: () => void;
}

export default function TV({ onClose, onComplete, onOpenHistory }: TVProps) {
  const [smartcard, setSmartcard] = useState('');

  const plans = [
    { name: 'DStv Renewal', price: 'Enter Amount', type: 'custom' },
    { name: 'DStv Padi', price: '4,400', type: '1 Month' },
    { name: 'DStv Yanga', price: '6,000', type: '1 Month' },
    { name: 'DStv Confam', price: '11,000', type: '1 Month' },
    { name: 'DStv Compact', price: '19,000', type: '1 Month' },
    { name: 'DStv Compact Plus', price: '30,000', type: '1 Month' },
    { name: 'DStv Stream Premium', price: '44,500', type: '1 Month' },
  ];

  const handlePay = (amountStr: string, name: string) => {
    const amount = parseFloat(amountStr.replace(',', '')) || 0;
    if (amount > 0) {
        onComplete(amount, `TV Payment - ${name}`);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#121212] z-[70] flex flex-col">
      <header className="flex items-center justify-between px-4 py-4 border-b border-gray-800 bg-[#121212]">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="text-white">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-white text-lg font-bold">TV</h1>
        </div>
        <button onClick={() => onOpenHistory?.()} className="text-[#00D094] font-medium text-sm">History</button>
      </header>

      <div className="flex-1 overflow-y-auto">
        {/* Provider Selection */}
        <div className="p-4">
            <div className="bg-[#1E2228] p-4 rounded-2xl flex items-center justify-between border border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-black text-xs">DStv</div>
                    <span className="text-white text-lg font-bold">DStv</span>
                </div>
                <ChevronRight size={20} className="text-gray-500" />
            </div>
            <p className="text-[#00D094] text-xs font-medium mt-3 leading-tight italic">
                Share the joy this season with DStv - your home of drama series and football!
            </p>
        </div>

        {/* Input Section */}
        <div className="px-4 py-2">
            <div className="bg-[#1E2228] rounded-2xl p-6 border border-gray-800 flex flex-col gap-4">
                <div className="flex justify-between items-center text-gray-500 text-xs font-bold uppercase tracking-wider">
                    <span>Smartcard Number</span>
                    <div className="flex items-center gap-1 text-gray-400">
                        <span>Beneficiaries</span>
                        <ChevronRight size={14} />
                    </div>
                </div>
                <input 
                    type="text" 
                    placeholder="Enter Your Smartcard Number"
                    value={smartcard}
                    onChange={(e) => setSmartcard(e.target.value)}
                    className="bg-transparent text-white text-xl font-bold focus:outline-none placeholder-gray-700 w-full"
                />
            </div>
        </div>

        {/* Plans Section */}
        <section className="p-4 mt-2">
            <div className="flex gap-6 border-b border-gray-800 mb-6 text-sm font-bold text-gray-500">
                <div className="relative pb-2">
                    <span className="text-[#00D094]">Hot offers</span>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00D094]"></div>
                </div>
                <span className="pb-2">Premium</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {plans.map((plan, i) => (
                    <button 
                        key={i}
                        onClick={() => handlePay(plan.price, plan.name)}
                        className="bg-[#1E2228] border border-gray-800 p-5 rounded-2xl flex flex-col items-start gap-1 active:bg-gray-800 transition-colors text-left"
                    >
                        <h4 className="text-white text-sm font-bold">{plan.name}</h4>
                        {plan.type !== 'custom' && (
                            <span className="bg-yellow-500/10 text-yellow-500 text-[9px] px-2 py-0.5 rounded-full font-bold border border-yellow-500/20 my-1">
                                {plan.type}
                            </span>
                        )}
                        <div className="flex items-center gap-1 mt-2">
                            {plan.type === 'custom' ? (
                                <span className="text-gray-500 text-sm font-medium">{plan.price}</span>
                            ) : (
                                <span className="text-white text-lg font-black tracking-tighter">₦{plan.price}</span>
                            )}
                            {plan.type === 'custom' && <ChevronRight size={16} className="text-gray-600" />}
                        </div>
                    </button>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
}
