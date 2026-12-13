import { useState } from 'react';
import { ChevronLeft, History, Scan, HelpCircle, ChevronRight, Search, CheckCircle2, Store, Landmark, CreditCard, Printer, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RECENT_CONTACTS, BANKS } from '../mockData';
import { Transaction } from '../types';

interface TransferFlowProps {
  type: 'To OPay' | 'To Bank' | 'Withdraw';
  onClose: () => void;
  onComplete: (tx: Transaction) => void;
  onOpenHistory?: () => void;
}

export default function TransferFlow({ type, onClose, onComplete, onOpenHistory }: TransferFlowProps) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [bank, setBank] = useState(BANKS[0]);
  const [accountNumber, setAccountNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [transactionId] = useState(`OPY${Math.random().toString(36).substr(2, 10).toUpperCase()}`);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleConfirm = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      const totalAmount = parseFloat(amount) + 0.70;
      const newTx: Transaction = {
        id: transactionId,
        title: type === 'To Bank' ? `Transfer to ${recipient || 'Unknown'}` : `Transfer to ${recipient || 'OPay User'}`,
        amount: -totalAmount,
        date: new Date().toISOString(),
        type: type === 'Withdraw' ? 'Withdrawal' : 'Transfer',
        status: 'Successful',
        recipient: recipient || (type === 'To OPay' ? '8104908260' : '5229546619'),
        bankName: type === 'To Bank' ? bank : 'OPay',
        accountNumber: accountNumber || '5229546619'
      };
      onComplete(newTx);
      setIsProcessing(false);
      setStep(4); // Receipt step
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-[#121212] z-[60] flex flex-col">
      <header className="flex justify-between items-center px-4 py-4 border-b border-gray-800 no-print">
        <div className="flex items-center gap-4">
          <button onClick={step === 4 ? onClose : () => setStep(s => s > 1 ? s - 1 : 1)} className="text-white">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-white text-lg font-bold">
            {step === 4 ? 'Receipt' : `Transfer ${type === 'To OPay' ? 'To OPay Account' : type === 'To Bank' ? 'To Bank Account' : 'Withdraw'}`}
          </h1>
        </div>
        {step !== 4 && (
          <button onClick={() => onOpenHistory?.()} className="text-[#00D094] font-medium text-sm">History</button>
        )}
      </header>

      <div className="flex-1 overflow-y-auto pb-8 scrollbar-hide">
        <AnimatePresence mode="wait">
          {step === 1 && type === 'Withdraw' ? (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-4 flex flex-col gap-4 no-print"
            >
              {[
                { icon: Store, title: 'Withdraw via OPay merchants', sub: 'Send money to an OPay merchant\'s wallet and get cash equivalent' },
                { icon: CreditCard, title: 'Withdraw with OPay Card', sub: 'Withdraw from any ATM or POS around you', badge: 'HOT' },
                { icon: Landmark, title: 'Click here to find nearby merchant or ATM', color: 'bg-indigo-500/10 text-indigo-500' },
              ].map((opt, i) => (
                <button key={i} className="bg-[#1E2228] p-5 rounded-2xl flex items-center gap-4 text-left border border-gray-800/50 active:bg-gray-800 transition-colors">
                  <div className={`w-12 h-12 rounded-xl ${opt.color || 'bg-gray-900'} flex items-center justify-center text-white flex-shrink-0`}>
                    <opt.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                        <h4 className="text-white text-sm font-bold">{opt.title}</h4>
                        {opt.badge && <span className="bg-red-500 text-[8px] px-1 rounded-sm text-white font-bold">{opt.badge}</span>}
                    </div>
                    {opt.sub && <p className="text-gray-500 text-[10px] mt-1">{opt.sub}</p>}
                  </div>
                  <ChevronRight size={20} className="text-gray-500" />
                </button>
              ))}
            </motion.div>
          ) : step === 1 && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-4 flex flex-col gap-4 no-print"
            >
              {/* Ad Banner */}
              <div className="bg-gradient-to-r from-green-900 to-black rounded-xl p-4 overflow-hidden relative border border-green-500/20">
                  <div className="relative z-10">
                      <h3 className="text-white font-black italic text-lg uppercase tracking-tight">Recent Highlights</h3>
                      <p className="text-yellow-400 font-bold text-xs">New Users Get 100% On First Deposit</p>
                  </div>
                  <div className="absolute top-0 right-0 h-full w-1/2 bg-[url('https://placehold.co/400x200/green/white?text=Promo')] bg-cover opacity-30"></div>
              </div>

              <div className="bg-green-900/20 text-[#00D094] text-xs font-bold px-4 py-3 rounded-xl flex items-center gap-2 border border-[#00D094]/10">
                <div className="w-5 h-5 rounded-full bg-[#00D094] flex items-center justify-center text-black">
                  <CheckCircle2 size={12} />
                </div>
                Instant, Zero Issues, Free
              </div>

              <div className="bg-[#1E2228] rounded-2xl p-5 flex flex-col gap-4">
                <label className="text-white text-sm font-bold">Recipient Account</label>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder={type === 'To OPay' ? 'Phone No./OPay Account No./Name' : 'Enter 10 digits Account Number'}
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="w-full bg-transparent border-b border-gray-700 pb-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00D094]"
                  />
                  <div className="absolute right-0 top-0 flex gap-4 text-gray-500">
                    <Search size={20} />
                    <Scan size={20} />
                  </div>
                </div>
                {type === 'To Bank' && (
                    <div className="flex flex-col gap-2">
                        <label className="text-white text-sm font-bold">Select Bank</label>
                        <select 
                            value={bank} 
                            onChange={(e) => setBank(e.target.value)}
                            className="w-full bg-[#121212] border border-gray-700 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:border-[#00D094]"
                        >
                            {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                    </div>
                )}
                <p className="text-[#00D094] text-xs font-medium">Don't know the recipient's OPay account number? <span className="underline">Ask them {'>'}</span></p>
              </div>

              <button 
                onClick={handleNext}
                disabled={!accountNumber}
                className="bg-[#00D094] disabled:bg-gray-700 disabled:text-gray-500 text-black font-bold py-4 rounded-xl mt-4 text-lg"
              >
                Next
              </button>

      {/* Status Bar */}
      <section className="mx-4 bg-[#1E2228] rounded-2xl p-4 flex justify-between items-center border border-gray-800">
        <div className="flex items-center gap-2 text-white text-xs font-medium">
          <div className="w-8 h-8 rounded-full bg-green-900/20 flex items-center justify-center text-green-500">
            <Scan size={18} />
          </div>
          <span>Bank Transfer Success Rate Monitor</span>
        </div>
        <ChevronRight size={18} className="text-gray-500" />
      </section>

      <section className="mx-4">
                  <div className="flex gap-8 border-b border-gray-800 mb-4 px-4">
                      <button className="text-[#00D094] font-bold border-b-2 border-[#00D094] pb-2 text-sm">Recents</button>
                      <button className="text-gray-500 font-medium pb-2 text-sm">Favourites</button>
                  </div>
                  <div className="flex flex-col gap-4">
                      {RECENT_CONTACTS.map((contact, i) => (
                          <button key={i} onClick={() => { setAccountNumber(contact.number); setRecipient(contact.name); }} className="flex items-center justify-between px-2">
                              <div className="flex items-center gap-3">
                                  <div className="w-12 h-12 rounded-full bg-[#1E2228] flex items-center justify-center text-white font-bold">{contact.avatar}</div>
                                  <div className="text-left">
                                      <h4 className="text-white text-sm font-bold">{contact.name}</h4>
                                      <p className="text-gray-500 text-xs">{contact.number}</p>
                                  </div>
                              </div>
                              <ChevronRight size={20} className="text-gray-500" />
                          </button>
                      ))}
                  </div>
              </section>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-4 flex flex-col gap-6 no-print"
            >
              <div className="flex flex-col gap-2 bg-[#1E2228] p-5 rounded-2xl border border-gray-800 mt-4">
                <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Recipient Full Name</label>
                <input 
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Enter recipient's full name"
                  className="bg-transparent text-white text-lg font-bold focus:outline-none placeholder-gray-700 w-full"
                />
              </div>

              <div className="text-center mt-4">
                <p className="text-gray-500 text-sm mb-2">Transfer Amount</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-white text-2xl font-bold">₦</span>
                  <input 
                    autoFocus
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="bg-transparent text-white text-5xl font-black focus:outline-none w-48 text-center placeholder-gray-800"
                  />
                </div>
              </div>

              <div className="bg-[#1E2228] rounded-2xl p-5 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Account Number</span>
                  <span className="text-white text-sm font-bold">{accountNumber}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Transfer Fee</span>
                  <span className="text-[#00D094] text-sm font-bold">₦0.70</span>
                </div>
                {type === 'To Bank' && (
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">Bank</span>
                    <span className="text-white text-sm font-bold">{bank}</span>
                  </div>
                )}
              </div>

              <button 
                onClick={handleNext}
                disabled={!amount || parseFloat(amount) <= 0}
                className="bg-[#00D094] disabled:bg-gray-700 disabled:text-gray-500 text-black font-bold py-4 rounded-xl mt-4 text-lg"
              >
                Confirm
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 flex flex-col items-center justify-center h-full gap-8 no-print"
            >
              {isProcessing ? (
                <div className="flex flex-col items-center gap-6">
                  <div className="w-20 h-20 border-4 border-[#00D094] border-t-transparent rounded-full animate-spin"></div>
                  <h2 className="text-white text-xl font-bold">Processing Transaction...</h2>
                  <p className="text-gray-500 text-center text-sm">Please wait while we securely process your request.</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-6 w-full">
                   <div className="w-20 h-20 bg-[#00D094] rounded-full flex items-center justify-center">
                    <CheckCircle2 size={48} className="text-black" />
                  </div>
                  <h2 className="text-white text-2xl font-black">Confirm Payment</h2>
                  <div className="bg-[#1E2228] w-full rounded-2xl p-6 flex flex-col gap-4">
                      <div className="flex justify-between">
                          <span className="text-gray-500">Recipient</span>
                          <span className="text-white font-bold uppercase">{recipient || 'OPay User'}</span>
                      </div>
                      <div className="flex justify-between">
                          <span className="text-gray-500">Amount</span>
                          <span className="text-white font-bold text-xl">₦{parseFloat(amount).toLocaleString('en-NG', { minimumFractionDigits: 2 })}</span>
                      </div>
                      <div className="flex justify-between">
                          <span className="text-gray-500">Fee</span>
                          <span className="text-[#00D094] font-bold">₦0.70</span>
                      </div>
                      <hr className="border-gray-800" />
                      <div className="flex justify-between">
                          <span className="text-gray-500">Payment Method</span>
                          <span className="text-white">OPay Balance</span>
                      </div>
                  </div>
                  <button 
                    onClick={handleConfirm}
                    disabled={isProcessing}
                    className="bg-[#00D094] disabled:bg-gray-700 w-full text-black font-bold py-4 rounded-xl mt-4 text-lg"
                  >
                    Pay ₦{(parseFloat(amount) + 0.70).toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {step === 4 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 flex flex-col gap-4 items-center min-h-screen"
            >
              <div id="printable-receipt" className="bg-white w-full max-w-sm rounded-3xl p-8 flex flex-col items-center relative overflow-hidden text-black shadow-2xl">
                  {/* Decorative notch - hidden on print */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#121212] rounded-b-2xl no-print"></div>
                  
                  <div className="w-16 h-16 bg-[#00D094] rounded-full flex items-center justify-center mb-4 mt-4">
                    <CheckCircle2 size={40} className="text-white" />
                  </div>
                  
                  <h2 className="text-xl font-black mb-1 uppercase tracking-tighter">Transaction Successful</h2>
                  <p className="text-gray-500 text-sm mb-6">{new Date().toLocaleString()}</p>
                  
                  <div className="text-4xl font-black mb-8 tracking-tighter">
                    -₦{(parseFloat(amount) + 0.70).toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                  </div>
                  
                  <div className="w-full flex flex-col gap-4 border-t border-dashed border-gray-300 pt-6">
                      <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Amount</span>
                          <span className="font-bold">₦{parseFloat(amount).toLocaleString('en-NG', { minimumFractionDigits: 2 })}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Transfer Fee</span>
                          <span className="font-bold">₦0.70</span>
                      </div>
                      <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Recipient</span>
                          <span className="font-bold uppercase text-right ml-4">{recipient || 'OPay User'}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Account Number</span>
                          <span className="font-bold">{accountNumber}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Bank</span>
                          <span className="font-bold uppercase">{type === 'To Bank' ? bank : 'OPay'}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Transaction ID</span>
                          <span className="font-bold font-mono">{transactionId}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Status</span>
                          <span className="text-green-600 font-bold uppercase italic">Successful</span>
                      </div>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-gray-100 w-full text-center">
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Thank you for using OPay</p>
                  </div>
              </div>
              
              <div className="w-full flex flex-col gap-3 mt-4 no-print">
                  <div className="flex gap-3">
                    <button onClick={handlePrint} className="flex-1 bg-white/10 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2">
                        <Printer size={20} />
                        Print Receipt
                    </button>
                    <button onClick={onClose} className="flex-1 bg-white/10 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2">
                        <Share2 size={20} />
                        Share
                    </button>
                  </div>
                  <button onClick={onClose} className="w-full bg-[#00D094] text-black font-bold py-4 rounded-xl">Done</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
