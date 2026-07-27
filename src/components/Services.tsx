import { ChevronLeft, Search, ShoppingBag, Gift, Globe, Zap, Sun, LayoutGrid, GraduationCap, Wifi, Landmark, FileText, Heart, Users, Landmark as Building, Landmark as Embassy, Tv, ShoppingCart, ShoppingCart as OnlineShopping, Smartphone, Phone } from 'lucide-react';

interface ServicesProps {
  onClose: () => void;
}

export default function Services({ onClose }: ServicesProps) {
  return (
    <div className="fixed inset-0 bg-[#121212] z-[70] flex flex-col">
      <header className="flex items-center gap-4 px-4 py-4 border-b border-gray-800">
        <button onClick={onClose} className="text-white">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-white text-lg font-bold flex-1 text-center mr-8">All Service</h1>
        <Search size={24} className="text-gray-400" />
      </header>

      <div className="flex-1 overflow-y-auto pb-10">
        <ServiceSection title="E-commerce" items={[
          { icon: ShoppingBag, label: 'AliExpress', color: 'bg-orange-500' },
          { icon: Gift, label: 'Gift Cards', color: 'bg-blue-500' },
          { icon: Globe, label: 'Chowdeck', color: 'bg-green-500' },
        ]} />

        <ServiceSection title="International Services" items={[
          { icon: Globe, label: 'Remit', color: 'bg-purple-500' },
        ]} />

        <ServiceSection title="Bills Payment" items={[
          { icon: Zap, label: 'Electricity', color: 'bg-yellow-500' },
          { icon: Sun, label: 'Solar', color: 'bg-orange-400' },
          { icon: LayoutGrid, label: 'Products and Services', color: 'bg-blue-600' },
          { icon: GraduationCap, label: 'School & Exam', color: 'bg-indigo-500' },
          { icon: Wifi, label: 'Internet Services', color: 'bg-teal-500' },
          { icon: Landmark, label: 'Financial Services', color: 'bg-emerald-600' },
          { icon: FileText, label: 'Invoice Payments', color: 'bg-cyan-600' },
          { icon: Heart, label: 'Aid Grants and Donat...', color: 'bg-red-500' },
          { icon: Building, label: 'Religious', color: 'bg-gray-500' },
          { icon: Building, label: 'Government Payments', color: 'bg-blue-900' },
          { icon: Embassy, label: 'Embassies', color: 'bg-gray-400' },
          { icon: Tv, label: 'TV(Others)', color: 'bg-indigo-900' },
          { icon: ShoppingCart, label: 'Shopping', color: 'bg-pink-600' },
          { icon: OnlineShopping, label: 'Online Shopping', color: 'bg-orange-600' },
          { icon: Smartphone, label: 'Merchant Payments', color: 'bg-teal-700' },
          { icon: FileText, label: 'Blackberry', color: 'bg-gray-800' },
        ]} />
      </div>
    </div>
  );
}

function ServiceSection({ title, items }: { title: string, items: any[] }) {
  return (
    <section className="px-4 mt-6">
      <h2 className="text-white text-lg font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-3 gap-y-6">
        {items.map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white ${item.color || 'bg-gray-800'}`}>
              <item.icon size={24} />
            </div>
            <span className="text-[10px] text-gray-400 text-center leading-tight h-8 px-2">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
