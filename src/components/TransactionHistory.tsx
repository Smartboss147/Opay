import { useState } from 'react';
import {
  ChevronLeft,
  Search,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle2,
  Printer,
  X,
  Receipt
} from 'lucide-react';
import { Transaction } from '../types';

interface TransactionHistoryProps {
  transactions: Transaction[];
  onClose: () => void;
}

type FilterTab = 'All' | 'Transfers' | 'Bills' | 'Income';

export default function TransactionHistory({ transactions, onClose }: TransactionHistoryProps) {
  const [filter, setFilter] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const filteredTransactions = transactions.filter((tx) => {
    const matchesFilter =
      filter === 'All'
        ? true
        : filter === 'Transfers'
        ? tx.type === 'Transfer' || tx.type === 'Withdrawal'
        : filter === 'Bills'
        ? tx.type === 'Airtime' || tx.type === 'Data' || tx.type === 'Betting' || tx.type === 'TV'
        : tx.amount > 0;

    if (!matchesFilter) return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      tx.title.toLowerCase().includes(q) ||
      (tx.recipient && tx.recipient.toLowerCase().includes(q)) ||
      (tx.bankName && tx.bankName.toLowerCase().includes(q)) ||
      (tx.accountNumber && tx.accountNumber.includes(q)) ||
      tx.id.toLowerCase().includes(q)
    );
  });

  const totalIn = filteredTransactions
    .filter((tx) => tx.amount > 0)
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalOut = filteredTransactions
    .filter((tx) => tx.amount < 0)
    .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

  return (
    <div className="fixed inset-0 bg-[#121212] z-[65] flex flex-col">
      <header className="flex items-center justify-between px-4 py-4 border-b border-gray-800 no-print">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="text-white" aria-label="Back">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-white text-lg font-bold">Transaction History</h1>
        </div>
        <span className="text-xs text-gray-400 font-medium">
          {filteredTransactions.length} {filteredTransactions.length === 1 ? 'item' : 'items'}
        </span>
      </header>

      {/* Search & Filters */}
      <div className="p-4 flex flex-col gap-3 border-b border-gray-800/60 no-print">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search recipient, bank, account or ID"
            className="w-full bg-[#1E2228] border border-gray-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00D094]"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {(['All', 'Transfers', 'Bills', 'Income'] as FilterTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                filter === tab
                  ? 'bg-[#00D094] text-black'
                  : 'bg-[#1E2228] text-gray-400 border border-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs bg-[#1E2228] rounded-xl px-4 py-2.5 border border-gray-800/60">
          <div>
            <span className="text-gray-500">In: </span>
            <span className="text-[#00D094] font-bold">
              ₦{totalIn.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div>
            <span className="text-gray-500">Out: </span>
            <span className="text-white font-bold">
              ₦{totalOut.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Transaction List */}
      <div className="flex-1 overflow-y-auto px-4 py-3 pb-10 flex flex-col gap-2.5 scrollbar-hide no-print">
        {filteredTransactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-3">
            <div className="w-14 h-14 rounded-full bg-[#1E2228] flex items-center justify-center text-gray-500">
              <Receipt size={26} />
            </div>
            <p className="text-gray-400 text-sm font-medium">No transactions found</p>
          </div>
        ) : (
          filteredTransactions.map((tx) => {
            const isCredit = tx.amount >= 0;
            const dateObj = new Date(tx.date);
            const formattedDate = `${dateObj.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}, ${dateObj.toLocaleTimeString('en-US', {
              hour12: false,
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit'
            })}`;

            return (
              <button
                key={tx.id}
                onClick={() => setSelectedTx(tx)}
                className="bg-[#1E2228] rounded-2xl p-4 flex items-center gap-3 text-left border border-gray-800/50 active:bg-gray-800 transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isCredit
                      ? 'bg-[#00D094]/10 text-[#00D094]'
                      : 'bg-indigo-500/10 text-indigo-400'
                  }`}
                >
                  {isCredit ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white text-xs font-bold truncate">{tx.title}</h3>
                  <p className="text-gray-500 text-[10px] mt-0.5 truncate">
                    {formattedDate}
                    {tx.bankName ? ` · ${tx.bankName}` : ''}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p
                    className={`text-sm font-bold tracking-tight ${
                      isCredit ? 'text-[#00D094]' : 'text-white'
                    }`}
                  >
                    {isCredit ? '+' : '-'}₦
                    {Math.abs(tx.amount).toLocaleString('en-NG', {
                      minimumFractionDigits: 2
                    })}
                  </p>
                  <p className="text-[10px] text-[#00D094] font-bold italic">{tx.status}</p>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Transaction Receipt Modal */}
      {selectedTx && (
        <div className="fixed inset-0 bg-black/80 z-[80] flex flex-col items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-sm flex justify-end mb-3 no-print">
            <button
              onClick={() => setSelectedTx(null)}
              className="w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center"
              aria-label="Close receipt"
            >
              <X size={20} />
            </button>
          </div>

          <div
            id="printable-receipt"
            className="bg-white w-full max-w-sm rounded-3xl p-7 flex flex-col items-center text-black shadow-2xl"
          >
            <div className="w-14 h-14 bg-[#00D094] rounded-full flex items-center justify-center mb-3">
              <CheckCircle2 size={32} className="text-white" />
            </div>
            <h2 className="text-lg font-black uppercase tracking-tighter text-center">
              Transaction {selectedTx.status}
            </h2>
            <p className="text-gray-500 text-xs mb-5">
              {new Date(selectedTx.date).toLocaleString()}
            </p>

            <div className="text-3xl font-black mb-6 tracking-tighter">
              {selectedTx.amount >= 0 ? '+' : '-'}₦
              {Math.abs(selectedTx.amount).toLocaleString('en-NG', {
                minimumFractionDigits: 2
              })}
            </div>

            <div className="w-full flex flex-col gap-3.5 border-t border-dashed border-gray-300 pt-5 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Description</span>
                <span className="font-bold text-right">{selectedTx.title}</span>
              </div>
              {selectedTx.recipient && (
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Recipient</span>
                  <span className="font-bold uppercase text-right">{selectedTx.recipient}</span>
                </div>
              )}
              {selectedTx.accountNumber && (
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Account Number</span>
                  <span className="font-bold">{selectedTx.accountNumber}</span>
                </div>
              )}
              {selectedTx.bankName && (
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Bank</span>
                  <span className="font-bold uppercase text-right">{selectedTx.bankName}</span>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Transaction ID</span>
                <span className="font-bold font-mono text-xs">{selectedTx.id}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">Status</span>
                <span className="text-green-600 font-bold uppercase italic">
                  {selectedTx.status}
                </span>
              </div>
            </div>
          </div>

          <div className="w-full max-w-sm flex gap-3 mt-4 no-print">
            <button
              onClick={() => window.print()}
              className="flex-1 bg-white/10 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2"
            >
              <Printer size={18} />
              Print Receipt
            </button>
            <button
              onClick={() => setSelectedTx(null)}
              className="flex-1 bg-[#00D094] text-black font-bold py-3.5 rounded-xl"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
