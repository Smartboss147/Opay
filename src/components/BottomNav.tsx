import { Home, Gift, BarChart3, CreditCard, User } from 'lucide-react';
import { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs: { id: TabType; label: string; icon: any }[] = [
    { id: 'Home', label: 'Home', icon: Home },
    { id: 'Rewards', label: 'Rewards', icon: Gift },
    { id: 'Finance', label: 'Finance', icon: BarChart3 },
    { id: 'Cards', label: 'Cards', icon: CreditCard },
    { id: 'Me', label: 'Me', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#121212] border-t border-gray-800 pb-6 pt-2 px-4 flex justify-between items-center z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-[#00D094]' : 'text-gray-500'
            }`}
          >
            <div className={`p-1 rounded-full ${isActive ? 'bg-[#00D094]/10' : ''}`}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
