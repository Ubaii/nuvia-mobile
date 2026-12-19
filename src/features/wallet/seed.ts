import { makeReference } from '@/lib/id';

import type { AppNotification, Transaction, WalletState } from './types';

export const SCHEMA_VERSION = 1;
export const DEMO_PIN = '123456';

function daysAgo(days: number, hour: number, minute: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

type SeedTransaction = Omit<Transaction, 'reference' | 'status'> & { reference?: string; status?: 'success' };

function tx(input: SeedTransaction): Transaction {
  return {
    status: 'success',
    reference: input.reference ?? makeReference(input.id, input.createdAt),
    ...input,
  };
}

const transactions: Transaction[] = [
  tx({
    id: 'seed_qris_kopi',
    kind: 'qris',
    direction: 'out',
    title: 'Kopi Senja',
    subtitle: 'Makanan & Minuman',
    amount: 28_000,
    fee: 0,
    createdAt: daysAgo(0, 10, 24),
    icon: 'qris',
    tone: 'amber',
    counterparty: 'Kopi Senja',
    method: 'QRIS',
    note: 'Es kopi susu 2x',
    details: [
      { label: 'Merchant', value: 'Kopi Senja' },
      { label: 'Kategori', value: 'Makanan & Minuman' },
    ],
  }),
  tx({
    id: 'seed_topup_bca',
    kind: 'topup',
    direction: 'in',
    title: 'Isi Saldo',
    subtitle: 'BCA Virtual Account',
    amount: 250_000,
    fee: 0,
    createdAt: daysAgo(0, 8, 15),
    icon: 'topup',
    tone: 'green',
    method: 'BCA Virtual Account',
    details: [
      { label: 'Sumber Dana', value: 'BCA Virtual Account' },
      { label: 'Status', value: 'Berhasil' },
    ],
  }),
  tx({
    id: 'seed_transfer_rina',
    kind: 'transfer',
    direction: 'out',
    title: 'Kirim ke Rina Kartika',
    subtitle: 'DANA · 0812-7788-1122',
    amount: 150_000,
    fee: 0,
    createdAt: daysAgo(1, 19, 5),
    icon: 'transfer',
    tone: 'blue',
    counterparty: 'Rina Kartika',
    method: 'Saldo DANA',
    note: 'Patungan makan malam',
    details: [
      { label: 'Penerima', value: 'Rina Kartika' },
      { label: 'Tujuan', value: 'DANA · 0812-7788-1122' },
    ],
  }),
  tx({
    id: 'seed_receive_budi',
    kind: 'receive',
    direction: 'in',
    title: 'Terima dari Budi Santoso',
    subtitle: 'DANA · 0813-2211-4455',
    amount: 75_000,
    fee: 0,
    createdAt: daysAgo(1, 14, 30),
    icon: 'receive',
    tone: 'green',
    counterparty: 'Budi Santoso',
    method: 'Saldo DANA',
    note: 'Ganti uang parkir',
    details: [
      { label: 'Pengirim', value: 'Budi Santoso' },
      { label: 'Tujuan', value: 'DANA · 0813-2211-4455' },
    ],
  }),
  tx({
    id: 'seed_listrik',
    kind: 'payment',
    direction: 'out',
    title: 'Listrik PLN',
    subtitle: '12345678901 · Token Rp200.000',
    amount: 200_000,
    fee: 1_500,
    createdAt: daysAgo(2, 16, 42),
    icon: 'listrik',
    tone: 'amber',
    method: 'Saldo DANA',
    details: [
      { label: 'Nomor Meter', value: '12345678901' },
      { label: 'Produk', value: 'Token Listrik Rp200.000' },
    ],
  }),
  tx({
    id: 'seed_qris_warung',
    kind: 'qris',
    direction: 'out',
    title: 'Warung Bu Sri',
    subtitle: 'Makanan & Minuman',
    amount: 32_500,
    fee: 0,
    createdAt: daysAgo(3, 12, 18),
    icon: 'qris',
    tone: 'green',
    counterparty: 'Warung Bu Sri',
    method: 'QRIS',
    details: [
      { label: 'Merchant', value: 'Warung Bu Sri' },
      { label: 'Kategori', value: 'Makanan & Minuman' },
    ],
  }),
  tx({
    id: 'seed_pulsa',
    kind: 'payment',
    direction: 'out',
    title: 'Pulsa & Data',
    subtitle: '0812-3456-7890 · Pulsa Rp50.000',
    amount: 50_000,
    fee: 1_500,
    createdAt: daysAgo(4, 9, 10),
    icon: 'pulsa',
    tone: 'blue',
    method: 'Saldo DANA',
    details: [
      { label: 'Nomor HP', value: '0812-3456-7890' },
      { label: 'Operator', value: 'Telkomsel' },
      { label: 'Produk', value: 'Pulsa Rp50.000' },
    ],
  }),
  tx({
    id: 'seed_withdraw',
    kind: 'withdraw',
    direction: 'out',
    title: 'Tarik Saldo ke BCA',
    subtitle: 'Rekening •••• 4821',
    amount: 500_000,
    fee: 0,
    createdAt: daysAgo(6, 17, 25),
    icon: 'withdraw',
    tone: 'blue',
    counterparty: 'BCA',
    method: 'BCA',
    details: [
      { label: 'Bank Tujuan', value: 'BCA' },
      { label: 'Nomor Rekening', value: '•••• 4821' },
    ],
  }),
  tx({
    id: 'seed_indihome',
    kind: 'payment',
    direction: 'out',
    title: 'TV & Internet',
    subtitle: '1029384756 · IndiHome 30 Mbps',
    amount: 385_000,
    fee: 2_500,
    createdAt: daysAgo(8, 11, 2),
    icon: 'tv',
    tone: 'violet',
    method: 'Saldo DANA',
    details: [
      { label: 'Nomor Pelanggan', value: '1029384756' },
      { label: 'Produk', value: 'IndiHome · Paket 30 Mbps' },
    ],
  }),
  tx({
    id: 'seed_voucher',
    kind: 'payment',
    direction: 'out',
    title: 'Voucher Game',
    subtitle: 'satria@email.com · 86 Diamond',
    amount: 25_000,
    fee: 0,
    createdAt: daysAgo(11, 20, 14),
    icon: 'voucher',
    tone: 'rose',
    method: 'Saldo DANA',
    details: [
      { label: 'ID Akun', value: 'satria@email.com' },
      { label: 'Produk', value: 'Mobile Legends · 86 Diamond' },
    ],
  }),
  tx({
    id: 'seed_receive_rina',
    kind: 'receive',
    direction: 'in',
    title: 'Terima dari Rina Kartika',
    subtitle: 'DANA · 0812-7788-1122',
    amount: 120_000,
    fee: 0,
    createdAt: daysAgo(14, 13, 40),
    icon: 'receive',
    tone: 'green',
    counterparty: 'Rina Kartika',
    method: 'Saldo DANA',
    note: 'Bayar utang kopi',
    details: [
      { label: 'Pengirim', value: 'Rina Kartika' },
      { label: 'Tujuan', value: 'DANA · 0812-7788-1122' },
    ],
  }),
];

const notifications: AppNotification[] = [
  {
    id: 'ntf_seed_qris_kopi',
    title: 'Pembayaran berhasil',
    body: 'Pembayaran Rp28.000 di Kopi Senja berhasil.',
    createdAt: daysAgo(0, 10, 24),
    read: false,
    icon: 'qris',
    tone: 'green',
  },
  {
    id: 'ntf_seed_receive_budi',
    title: 'Transfer diterima',
    body: 'Budi Santoso mengirim Rp75.000 ke saldo DANA kamu.',
    createdAt: daysAgo(1, 14, 30),
    read: true,
    icon: 'receive',
    tone: 'green',
  },
  {
    id: 'ntf_seed_cashback',
    title: 'Cashback masuk',
    body: 'Kamu mendapat cashback Rp5.000 dari promo QRIS. Cek riwayat untuk detailnya.',
    createdAt: daysAgo(1, 9, 0),
    read: false,
    icon: 'reward',
    tone: 'amber',
  },
  {
    id: 'ntf_seed_security',
    title: 'Jaga kerahasiaan PIN',
    body: 'PIN hanya untuk kamu. Petugas DANA tidak pernah meminta PIN atau OTP.',
    createdAt: daysAgo(3, 8, 0),
    read: true,
    icon: 'system',
    tone: 'blue',
  },
];

export function createSeedState(): WalletState {
  return {
    schemaVersion: SCHEMA_VERSION,
    user: {
      name: 'Satria Ubaidah',
      phone: '081234567890',
      danaNumber: '081234567890',
      email: 'satria@email.com',
      tier: 'Member Terverifikasi',
      memberSince: '2021',
    },
    balance: 1_245_000,
    points: 1_240,
    pin: DEMO_PIN,
    balanceHidden: false,
    transactions,
    notifications,
  };
}
