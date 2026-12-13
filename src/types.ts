/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TransactionStatus = 'Successful' | 'Failed' | 'Pending';
export type TransactionType = 'Transfer' | 'Deposit' | 'Interest' | 'Withdrawal' | 'Reward' | 'Airtime' | 'Data' | 'Betting' | 'TV';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string; // ISO string
  type: TransactionType;
  status: TransactionStatus;
  recipient?: string;
  bankName?: string;
  accountNumber?: string;
}

export interface UserAccount {
  balance: number;
  oWealthBalance: number;
  safeBoxBalance: number;
  gameBalance: number;
  interestToday: number;
  name: string;
  tier: number;
  accountNumber: string;
}

export type TabType = 'Home' | 'Rewards' | 'Finance' | 'Cards' | 'Me';

export type FlowType = 
  | 'To OPay' 
  | 'To Bank' 
  | 'Withdraw' 
  | 'Airtime' 
  | 'Data' 
  | 'Betting' 
  | 'TV' 
  | 'SafeBox' 
  | 'Spend & Save' 
  | 'GameCenter' 
  | 'More'
  | 'History';
