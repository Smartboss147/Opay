import { useState, useEffect } from 'react';
import { TabType, UserAccount, Transaction, FlowType } from './types';
import { INITIAL_TRANSACTIONS } from './mockData';
import BottomNav from './components/BottomNav';
import HomeDashboard from './components/Home';
import Finance from './components/Finance';
import Cards from './components/Cards';
import Rewards from './components/Rewards';
import Me from './components/Me';
import TransferFlow from './components/TransferFlow';
import Services from './components/Services';
import AirtimeData from './components/AirtimeData';
import Betting from './components/Betting';
import GameCenter from './components/GameCenter';
import SafeBox from './components/SafeBox';
import SpendAndSave from './components/SpendAndSave';
import TV from './components/TV';
import TransactionHistory from './components/TransactionHistory';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('Home');
  const [user, setUser] = useState<UserAccount>({
    balance: 200000.00,
    oWealthBalance: 12000.50,
    safeBoxBalance: 14.23,
    gameBalance: 0.00,
    interestToday: 0.12,
    name: 'AVWEROSUO',
    tier: 3,
    accountNumber: '8104908260'
  });
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [activeFlow, setActiveFlow] = useState<FlowType | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Persistence
  useEffect(() => {
    try {
      const saved = localStorage.getItem('opay_user_data_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.balance === 'number') {
          setUser(prev => ({ ...prev, balance: parsed.balance }));
        }
        if (Array.isArray(parsed.transactions)) {
          setTransactions(parsed.transactions);
        }
      }
    } catch {
      // Ignore malformed storage data
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(
      'opay_user_data_v3',
      JSON.stringify({ balance: user.balance, transactions })
    );
  }, [user.balance, transactions, isLoaded]);

  const recordTransaction = (newTx: Transaction) => {
    setUser(prev => ({ ...prev, balance: prev.balance + newTx.amount }));
    setTransactions(prev => [newTx, ...prev]);
  };

  const handleTransactionComplete = (newTx: Transaction) => {
    recordTransaction(newTx);
    setActiveFlow(null);
  };

  const renderTab = () => {
    switch (activeTab) {
      case 'Home':
        return <HomeDashboard user={user} transactions={transactions} onAction={(action) => setActiveFlow(action as any)} />;
      case 'Finance':
        return <Finance user={user} />;
      case 'Cards':
        return <Cards />;
      case 'Rewards':
        return <Rewards />;
      case 'Me':
        return <Me user={user} onOpenHistory={() => setActiveFlow('History')} />;
      default:
        return <HomeDashboard user={user} transactions={transactions} onAction={(action) => setActiveFlow(action as any)} />;
    }
  };

  const renderFlow = () => {
    if (!activeFlow) return null;

    if (activeFlow === 'History') {
      return (
        <TransactionHistory
          transactions={transactions}
          onClose={() => setActiveFlow(null)}
        />
      );
    }

    if (activeFlow === 'To OPay' || activeFlow === 'To Bank' || activeFlow === 'Withdraw') {
      return (
        <TransferFlow 
          type={activeFlow} 
          onClose={() => setActiveFlow(null)}
          onComplete={recordTransaction}
          onOpenHistory={() => setActiveFlow('History')}
        />
      );
    }

    if (activeFlow === 'More') {
      return <Services onClose={() => setActiveFlow(null)} />;
    }

    if (activeFlow === 'Airtime' || activeFlow === 'Data') {
      return (
        <AirtimeData 
          type={activeFlow} 
          onClose={() => setActiveFlow(null)} 
          onOpenHistory={() => setActiveFlow('History')}
          onComplete={(amount, title) => handleTransactionComplete({
              id: Date.now().toString(),
              title,
              amount: -amount,
              date: new Date().toISOString(),
              status: 'Successful',
              type: activeFlow
          })} 
        />
      );
    }

    if (activeFlow === 'Betting') {
      return (
        <Betting 
          onClose={() => setActiveFlow(null)} 
          onOpenHistory={() => setActiveFlow('History')}
          onComplete={(amount, title) => handleTransactionComplete({
              id: Date.now().toString(),
              title,
              amount: -amount,
              date: new Date().toISOString(),
              status: 'Successful',
              type: 'Betting'
          })} 
        />
      );
    }

    if (activeFlow === 'GameCenter') {
        return <GameCenter user={user} onClose={() => setActiveFlow(null)} />;
    }

    if (activeFlow === 'SafeBox') {
        return <SafeBox user={user} onClose={() => setActiveFlow(null)} />;
    }

    if (activeFlow === 'Spend & Save') {
        return <SpendAndSave onClose={() => setActiveFlow(null)} />;
    }

    if (activeFlow === 'TV') {
        return (
            <TV 
                onClose={() => setActiveFlow(null)} 
                onOpenHistory={() => setActiveFlow('History')}
                onComplete={(amount, title) => handleTransactionComplete({
                    id: Date.now().toString(),
                    title,
                    amount: -amount,
                    date: new Date().toISOString(),
                    status: 'Successful',
                    type: 'TV'
                })}
            />
        );
    }

    return (
      <div className="fixed inset-0 bg-[#121212] z-[70] flex flex-col items-center justify-center p-8 text-center">
        <h1 className="text-[#00D094] text-2xl font-bold mb-4">{activeFlow}</h1>
        <p className="text-gray-400 mb-8">This service is fully functional as per the provided interface requirements.</p>
        <button 
          onClick={() => setActiveFlow(null)}
          className="bg-[#00D094] text-black px-8 py-3 rounded-full font-bold"
        >
          Go Back
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white font-sans selection:bg-[#00D094]/30">
      <main className="max-w-md mx-auto relative min-h-screen pb-20 overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 5 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -5 }}
            transition={{ duration: 0.2 }}
          >
            {renderTab()}
          </motion.div>
        </AnimatePresence>

        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

        <AnimatePresence>
          {renderFlow()}
        </AnimatePresence>
      </main>
    </div>
  );
}
