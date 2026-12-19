import { formatRupiah, formatSignedRupiah, maskTail } from '@/lib/format';
import { makeReference } from '@/lib/id';

import type { AppNotification, IconKey, Transaction, WalletAction, WalletState } from './types';
import type { Tone } from '@/constants/theme';

type NotificationInput = {
  title: string;
  body: string;
  icon: IconKey;
  tone: Tone;
};

function withActivity(state: WalletState, transaction: Transaction, notification: NotificationInput): WalletState {
  const entry: AppNotification = {
    id: `ntf_${transaction.id}`,
    createdAt: transaction.createdAt,
    read: false,
    ...notification,
  };
  return {
    ...state,
    transactions: [transaction, ...state.transactions],
    notifications: [entry, ...state.notifications],
  };
}

export function walletReducer(state: WalletState, action: WalletAction): WalletState {
  switch (action.type) {
    case 'hydrate':
      return action.state;
    case 'reset':
      return action.state;
    case 'toggleBalance':
      return { ...state, balanceHidden: !state.balanceHidden };
    case 'setPin':
      return { ...state, pin: action.pin };
    case 'markAllRead':
      return {
        ...state,
        notifications: state.notifications.map((item) => (item.read ? item : { ...item, read: true })),
      };
    case 'markRead':
      return {
        ...state,
        notifications: state.notifications.map((item) =>
          item.id === action.id ? { ...item, read: true } : item,
        ),
      };
    case 'topup': {
      const transaction: Transaction = {
        id: action.id,
        kind: 'topup',
        direction: 'in',
        title: 'Isi Saldo',
        subtitle: action.method,
        amount: action.amount,
        fee: 0,
        status: 'success',
        createdAt: action.createdAt,
        reference: makeReference(action.id, action.createdAt),
        icon: 'topup',
        tone: 'green',
        method: action.method,
        details: [
          { label: 'Sumber Dana', value: action.method },
          { label: 'Tujuan', value: 'Saldo DANA' },
        ],
      };
      return withActivity(
        {
          ...state,
          balance: state.balance + action.amount,
          points: state.points + Math.floor(action.amount / 10_000),
        },
        transaction,
        {
          title: 'Isi saldo berhasil',
          body: `${formatSignedRupiah(action.amount, 'in')} masuk ke saldo DANA kamu.`,
          icon: 'topup',
          tone: 'green',
        },
      );
    }
    case 'transfer': {
      if (action.amount <= 0 || action.amount > state.balance) return state;
      const transaction: Transaction = {
        id: action.id,
        kind: 'transfer',
        direction: 'out',
        title: `Kirim ke ${action.recipientName}`,
        subtitle: action.recipientDetail,
        amount: action.amount,
        fee: 0,
        status: 'success',
        createdAt: action.createdAt,
        reference: makeReference(action.id, action.createdAt),
        icon: 'transfer',
        tone: 'blue',
        counterparty: action.recipientName,
        method: 'Saldo DANA',
        note: action.note?.trim() || undefined,
        details: [
          { label: 'Penerima', value: action.recipientName },
          { label: 'Tujuan', value: action.recipientDetail },
        ],
      };
      return withActivity(
        { ...state, balance: state.balance - action.amount, points: state.points + Math.floor(action.amount / 20_000) },
        transaction,
        {
          title: 'Transfer berhasil',
          body: `${formatSignedRupiah(action.amount, 'out')} dikirim ke ${action.recipientName}.`,
          icon: 'transfer',
          tone: 'blue',
        },
      );
    }
    case 'withdraw': {
      if (action.amount <= 0 || action.amount > state.balance) return state;
      const masked = maskTail(action.accountNumber);
      const transaction: Transaction = {
        id: action.id,
        kind: 'withdraw',
        direction: 'out',
        title: `Tarik Saldo ke ${action.bankName}`,
        subtitle: `Rekening ${masked}`,
        amount: action.amount,
        fee: 0,
        status: 'success',
        createdAt: action.createdAt,
        reference: makeReference(action.id, action.createdAt),
        icon: 'withdraw',
        tone: 'blue',
        counterparty: action.bankName,
        method: action.bankName,
        details: [
          { label: 'Bank Tujuan', value: action.bankName },
          { label: 'Nomor Rekening', value: masked },
        ],
      };
      return withActivity(
        { ...state, balance: state.balance - action.amount },
        transaction,
        {
          title: 'Penarikan diproses',
          body: `${formatSignedRupiah(action.amount, 'out')} sedang dikirim ke rekening ${action.bankName} ${masked}.`,
          icon: 'withdraw',
          tone: 'blue',
        },
      );
    }
    case 'qris': {
      if (action.amount <= 0 || action.amount > state.balance) return state;
      const transaction: Transaction = {
        id: action.id,
        kind: 'qris',
        direction: 'out',
        title: action.merchantName,
        subtitle: action.merchantCategory,
        amount: action.amount,
        fee: 0,
        status: 'success',
        createdAt: action.createdAt,
        reference: makeReference(action.id, action.createdAt),
        icon: 'qris',
        tone: 'amber',
        counterparty: action.merchantName,
        method: 'QRIS',
        note: action.note?.trim() || undefined,
        details: [
          { label: 'Merchant', value: action.merchantName },
          { label: 'Kategori', value: action.merchantCategory },
        ],
      };
      return withActivity(
        { ...state, balance: state.balance - action.amount, points: state.points + Math.floor(action.amount / 10_000) },
        transaction,
        {
          title: 'Pembayaran berhasil',
          body: `Pembayaran ${formatRupiah(action.amount)} di ${action.merchantName} berhasil.`,
          icon: 'qris',
          tone: 'green',
        },
      );
    }
    case 'payment': {
      const total = action.amount + action.fee;
      if (total <= 0 || total > state.balance) return state;
      const transaction: Transaction = {
        id: action.id,
        kind: 'payment',
        direction: 'out',
        title: action.serviceName,
        subtitle: `${action.customerInput} · ${action.productName}`,
        amount: action.amount,
        fee: action.fee,
        status: 'success',
        createdAt: action.createdAt,
        reference: makeReference(action.id, action.createdAt),
        icon: action.icon,
        tone: action.tone,
        method: 'Saldo DANA',
        details: [
          { label: action.customerLabel, value: action.customerInput },
          { label: 'Produk', value: action.productName },
        ],
      };
      return withActivity(
        { ...state, balance: state.balance - total, points: state.points + Math.floor(total / 20_000) },
        transaction,
        {
          title: `${action.serviceName} berhasil`,
          body: `Pembayaran ${formatRupiah(total)} untuk ${action.productName} berhasil.`,
          icon: action.icon,
          tone: action.tone,
        },
      );
    }
    default:
      return state;
  }
}
