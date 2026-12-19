import type { Tone } from '@/constants/theme';

export type IconKey =
  | 'topup'
  | 'transfer'
  | 'receive'
  | 'withdraw'
  | 'qris'
  | 'request'
  | 'pulsa'
  | 'paket-data'
  | 'listrik'
  | 'tagihan'
  | 'voucher'
  | 'pdam'
  | 'tv'
  | 'asuransi'
  | 'system'
  | 'promo'
  | 'reward';

export type TransactionKind = 'topup' | 'transfer' | 'receive' | 'withdraw' | 'payment' | 'qris';

export type Transaction = {
  id: string;
  kind: TransactionKind;
  direction: 'in' | 'out';
  title: string;
  subtitle: string;
  /** Nominal utama transaksi, selalu positif. */
  amount: number;
  fee: number;
  status: 'success';
  createdAt: string;
  reference: string;
  icon: IconKey;
  tone: Tone;
  note?: string;
  counterparty?: string;
  method?: string;
  details: { label: string; value: string }[];
};

export type AppNotification = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  icon: IconKey;
  tone: Tone;
};

export type WalletUser = {
  name: string;
  phone: string;
  danaNumber: string;
  email: string;
  tier: string;
  memberSince: string;
};

export type WalletState = {
  schemaVersion: number;
  user: WalletUser;
  balance: number;
  points: number;
  pin: string;
  balanceHidden: boolean;
  transactions: Transaction[];
  notifications: AppNotification[];
};

export type WalletAction =
  | { type: 'hydrate'; state: WalletState }
  | { type: 'reset'; state: WalletState }
  | { type: 'toggleBalance' }
  | { type: 'markAllRead' }
  | { type: 'markRead'; id: string }
  | { type: 'setPin'; pin: string }
  | { type: 'topup'; id: string; createdAt: string; amount: number; method: string }
  | {
      type: 'transfer';
      id: string;
      createdAt: string;
      amount: number;
      recipientName: string;
      recipientDetail: string;
      note?: string;
    }
  | {
      type: 'withdraw';
      id: string;
      createdAt: string;
      amount: number;
      bankName: string;
      accountNumber: string;
    }
  | {
      type: 'qris';
      id: string;
      createdAt: string;
      amount: number;
      merchantName: string;
      merchantCategory: string;
      note?: string;
    }
  | {
      type: 'payment';
      id: string;
      createdAt: string;
      amount: number;
      fee: number;
      serviceName: string;
      icon: IconKey;
      tone: Tone;
      customerLabel: string;
      customerInput: string;
      productName: string;
    };
