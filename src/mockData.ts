import { Transaction } from './types';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    title: 'Transfer to POS Transfer- MARTINS AZUBUIKE ATUSUE',
    amount: -2000.00,
    date: new Date('2026-07-27T10:54:12').toISOString(),
    type: 'Transfer',
    status: 'Successful',
    recipient: 'MARTINS AZUBUIKE ATUSUE',
    bankName: 'MONIE POINT',
    accountNumber: '5229546619'
  },
  {
    id: '2',
    title: 'OWealth Interest Earned',
    amount: 0.09,
    date: new Date('2026-07-27T01:11:12').toISOString(),
    type: 'Interest',
    status: 'Successful'
  },
  {
    id: '3',
    title: 'Transfer to LUCKMAN HASSAN',
    amount: -500.00,
    date: new Date('2026-07-26T15:20:00').toISOString(),
    type: 'Transfer',
    status: 'Successful',
    recipient: 'LUCKMAN HASSAN',
    bankName: 'OPay',
    accountNumber: '8104908260'
  }
];

export const RECENT_CONTACTS = [
  { name: 'LUCKMAN HASSAN', number: '810 490 8260', avatar: 'LH' },
  { name: 'JULIET Ihemeson', number: '610 088 3858', avatar: 'JI' },
  { name: 'DESTINY UWAYA', number: '912 095 9050', avatar: 'DU' },
];

export const BANKS = [
  'Access Bank',
  'First Bank of Nigeria',
  'GTBank',
  'United Bank for Africa (UBA)',
  'Zenith Bank',
  'Kuda Bank',
  'Moniepoint MFB',
  'Palmpay',
  'Stanbic IBTC Bank'
];
