import type { Tone } from '@/constants/theme';
import type { IconKey } from '@/features/wallet/types';
import { onlyDigits } from '@/lib/format';

export type ServiceProduct = {
  id: string;
  label: string;
  detail?: string;
  price: number;
};

export type ServiceSlug =
  | 'pulsa'
  | 'paket-data'
  | 'listrik'
  | 'tagihan'
  | 'voucher'
  | 'pdam'
  | 'tv'
  | 'asuransi';

export type ServiceConfig = {
  slug: ServiceSlug;
  name: string;
  tileName: string;
  description: string;
  icon: IconKey;
  tone: Tone;
  numberLabel: string;
  numberPlaceholder: string;
  numberHint: string;
  numberKeyboard: 'phone-pad' | 'number-pad' | 'default';
  detectOperator?: boolean;
  validateNumber: (value: string) => string | null;
  productLabel: string;
  products: ServiceProduct[];
  fee: number;
  keywords: string[];
};

function normalizePhone(value: string): string {
  const digits = onlyDigits(value);
  return digits.startsWith('62') ? `0${digits.slice(2)}` : digits;
}

function validatePhone(value: string): string | null {
  if (!/^08\d{8,11}$/.test(normalizePhone(value))) {
    return 'Nomor HP tidak valid. Gunakan 10–13 digit, contoh 081234567890.';
  }
  return null;
}

export const SERVICES: ServiceConfig[] = [
  {
    slug: 'pulsa',
    name: 'Pulsa & Data',
    tileName: 'Pulsa & Data',
    description: 'Isi pulsa semua operator dengan proses instan.',
    icon: 'pulsa',
    tone: 'blue',
    numberLabel: 'Nomor HP',
    numberPlaceholder: '0812xxxxxxxx',
    numberHint: 'Masukkan nomor HP yang akan diisi pulsa.',
    numberKeyboard: 'phone-pad',
    detectOperator: true,
    validateNumber: validatePhone,
    productLabel: 'Pilih nominal pulsa',
    fee: 1_500,
    keywords: ['pulsa', 'hp', 'telpon', 'operator', 'telkomsel', 'indosat', 'xl', 'tri', 'smartfren'],
    products: [
      { id: 'p10', label: 'Pulsa Rp10.000', price: 10_000 },
      { id: 'p25', label: 'Pulsa Rp25.000', price: 25_000 },
      { id: 'p50', label: 'Pulsa Rp50.000', price: 50_000 },
      { id: 'p100', label: 'Pulsa Rp100.000', price: 100_000 },
      { id: 'p200', label: 'Pulsa Rp200.000', price: 200_000 },
    ],
  },
  {
    slug: 'paket-data',
    name: 'Paket Data',
    tileName: 'Paket Data',
    description: 'Beli paket internet kuota untuk semua operator.',
    icon: 'paket-data',
    tone: 'cyan',
    numberLabel: 'Nomor HP',
    numberPlaceholder: '0812xxxxxxxx',
    numberHint: 'Masukkan nomor HP yang akan dibelikan paket data.',
    numberKeyboard: 'phone-pad',
    detectOperator: true,
    validateNumber: validatePhone,
    productLabel: 'Pilih paket data',
    fee: 0,
    keywords: ['paket data', 'kuota', 'internet', 'data'],
    products: [
      { id: 'd1', label: '1 GB · 7 hari', price: 15_000 },
      { id: 'd3', label: '3 GB · 30 hari', detail: 'Kuota utama 24 jam', price: 35_000 },
      { id: 'd8', label: '8 GB · 30 hari', detail: 'Kuota utama 24 jam', price: 65_000 },
      { id: 'd15', label: '15 GB · 30 hari', detail: 'Kuota utama 24 jam', price: 95_000 },
    ],
  },
  {
    slug: 'listrik',
    name: 'Listrik PLN',
    tileName: 'Listrik',
    description: 'Beli token listrik prabayar untuk semua meter PLN.',
    icon: 'listrik',
    tone: 'amber',
    numberLabel: 'Nomor Meter / ID Pelanggan',
    numberPlaceholder: '12345678901',
    numberHint: '11–12 digit angka yang tertera di meter listrik.',
    numberKeyboard: 'number-pad',
    validateNumber: (value) => {
      if (!/^\d{11,12}$/.test(value)) return 'Nomor meter harus 11–12 digit angka.';
      return null;
    },
    productLabel: 'Pilih nominal token',
    fee: 1_500,
    keywords: ['listrik', 'pln', 'token', 'meter'],
    products: [
      { id: 'l20', label: 'Token Rp20.000', price: 20_000 },
      { id: 'l50', label: 'Token Rp50.000', price: 50_000 },
      { id: 'l100', label: 'Token Rp100.000', price: 100_000 },
      { id: 'l200', label: 'Token Rp200.000', price: 200_000 },
      { id: 'l500', label: 'Token Rp500.000', price: 500_000 },
    ],
  },
  {
    slug: 'tagihan',
    name: 'Tagihan',
    tileName: 'Tagihan',
    description: 'Bayar tagihan bulanan rumah dalam satu tempat.',
    icon: 'tagihan',
    tone: 'violet',
    numberLabel: 'Nomor Pelanggan',
    numberPlaceholder: '1029384756',
    numberHint: '6–20 karakter huruf atau angka sesuai tagihan.',
    numberKeyboard: 'number-pad',
    validateNumber: (value) => {
      if (!/^[A-Za-z0-9]{6,20}$/.test(value)) return 'Nomor pelanggan harus 6–20 karakter huruf atau angka.';
      return null;
    },
    productLabel: 'Pilih tagihan',
    fee: 2_500,
    keywords: ['tagihan', 'indihome', 'bpjs', 'first media', 'bulanan'],
    products: [
      { id: 'indihome', label: 'IndiHome · Paket 30 Mbps', detail: 'Tagihan bulan ini', price: 385_000 },
      { id: 'bpjs', label: 'BPJS Kesehatan · Kelas 1', detail: 'Iuran bulanan', price: 150_000 },
      { id: 'firstmedia', label: 'First Media · 50 Mbps', detail: 'Tagihan bulan ini', price: 275_000 },
    ],
  },
  {
    slug: 'voucher',
    name: 'Voucher Game',
    tileName: 'Voucher Game',
    description: 'Top up diamond dan voucher game favoritmu.',
    icon: 'voucher',
    tone: 'rose',
    numberLabel: 'ID Akun / Email',
    numberPlaceholder: 'contoh: satria@email.com',
    numberHint: 'Masukkan ID akun game atau alamat email.',
    numberKeyboard: 'default',
    validateNumber: (value) => {
      if (!/^[A-Za-z0-9@._-]{5,40}$/.test(value.trim())) return 'Masukkan ID akun atau email yang valid (min. 5 karakter).';
      return null;
    },
    productLabel: 'Pilih voucher',
    fee: 0,
    keywords: ['voucher', 'game', 'diamond', 'mobile legends', 'free fire', 'steam'],
    products: [
      { id: 'ml86', label: 'Mobile Legends · 86 Diamond', price: 25_000 },
      { id: 'ml172', label: 'Mobile Legends · 172 Diamond', price: 50_000 },
      { id: 'ff140', label: 'Free Fire · 140 Diamond', price: 20_000 },
      { id: 'steam60', label: 'Steam Wallet · Rp60.000', price: 60_000 },
    ],
  },
  {
    slug: 'pdam',
    name: 'Air PDAM',
    tileName: 'Air PDAM',
    description: 'Bayar tagihan air PDAM di berbagai kota.',
    icon: 'pdam',
    tone: 'cyan',
    numberLabel: 'Nomor Pelanggan',
    numberPlaceholder: '1234567890',
    numberHint: '6–20 karakter sesuai yang tertera di tagihan PDAM.',
    numberKeyboard: 'number-pad',
    validateNumber: (value) => {
      if (!/^[A-Za-z0-9]{6,20}$/.test(value)) return 'Nomor pelanggan harus 6–20 karakter huruf atau angka.';
      return null;
    },
    productLabel: 'Pilih wilayah & tagihan',
    fee: 2_500,
    keywords: ['pdam', 'air', 'tagihan air'],
    products: [
      { id: 'pdam-jkt', label: 'PDAM Jakarta · Tagihan', detail: 'Periode bulan ini', price: 120_000 },
      { id: 'pdam-bdg', label: 'PDAM Bandung · Tagihan', detail: 'Periode bulan ini', price: 95_000 },
      { id: 'pdam-sby', label: 'PDAM Surabaya · Tagihan', detail: 'Periode bulan ini', price: 110_000 },
    ],
  },
  {
    slug: 'tv',
    name: 'TV & Internet',
    tileName: 'TV & Internet',
    description: 'Bayar tagihan TV kabel dan internet rumah.',
    icon: 'tv',
    tone: 'violet',
    numberLabel: 'Nomor Pelanggan',
    numberPlaceholder: '1029384756',
    numberHint: '6–20 karakter sesuai yang tertera di tagihan.',
    numberKeyboard: 'number-pad',
    validateNumber: (value) => {
      if (!/^[A-Za-z0-9]{6,20}$/.test(value)) return 'Nomor pelanggan harus 6–20 karakter huruf atau angka.';
      return null;
    },
    productLabel: 'Pilih layanan',
    fee: 2_500,
    keywords: ['tv', 'internet', 'indihome', 'transvision', 'mnc', 'kabel'],
    products: [
      { id: 'tv-indihome', label: 'IndiHome · Paket 30 Mbps', price: 385_000 },
      { id: 'tv-transvision', label: 'Transvision · Paket Utama', price: 150_000 },
      { id: 'tv-mnc', label: 'MNC Vision · Platinum', price: 200_000 },
    ],
  },
  {
    slug: 'asuransi',
    name: 'Asuransi',
    tileName: 'Asuransi',
    description: 'Bayar premi asuransi bulanan tanpa antre.',
    icon: 'asuransi',
    tone: 'green',
    numberLabel: 'Nomor Polis',
    numberPlaceholder: 'POL123456',
    numberHint: '6–15 karakter nomor polis.',
    numberKeyboard: 'default',
    validateNumber: (value) => {
      if (!/^[A-Za-z0-9]{6,15}$/.test(value.trim())) return 'Nomor polis harus 6–15 karakter huruf atau angka.';
      return null;
    },
    productLabel: 'Pilih produk asuransi',
    fee: 0,
    keywords: ['asuransi', 'premi', 'kesehatan', 'jiwa'],
    products: [
      { id: 'ins-sehat', label: 'Asuransi Kesehatan · Premi Bulanan', price: 150_000 },
      { id: 'ins-jiwa', label: 'Asuransi Jiwa · Premi Bulanan', price: 100_000 },
      { id: 'ins-kendaraan', label: 'Asuransi Kendaraan · Premi Bulanan', price: 250_000 },
    ],
  },
];

export const HOME_SERVICE_SLUGS: ServiceSlug[] = [
  'pulsa',
  'listrik',
  'tagihan',
  'voucher',
  'paket-data',
  'pdam',
  'tv',
];

export function getService(slug: string | string[] | undefined): ServiceConfig | undefined {
  const key = Array.isArray(slug) ? slug[0] : slug;
  return SERVICES.find((service) => service.slug === key);
}

export type Contact = {
  id: string;
  name: string;
  phone: string;
  tone: Tone;
};

export const CONTACTS: Contact[] = [
  { id: 'rina', name: 'Rina Kartika', phone: '081277881122', tone: 'rose' },
  { id: 'budi', name: 'Budi Santoso', phone: '081322114455', tone: 'blue' },
  { id: 'ayu', name: 'Ayu Lestari', phone: '085612349876', tone: 'violet' },
  { id: 'dimas', name: 'Dimas Pratama', phone: '081745678901', tone: 'green' },
  { id: 'sari', name: 'Sari Wulandari', phone: '089612345678', tone: 'amber' },
];

export type SavedBankAccount = {
  id: string;
  bank: string;
  accountNumber: string;
  holder: string;
  tone: Tone;
};

export const SAVED_BANK_ACCOUNTS: SavedBankAccount[] = [
  { id: 'bca', bank: 'BCA', accountNumber: '1234564821', holder: 'Satria Ubaidah', tone: 'blue' },
  { id: 'mandiri', bank: 'Mandiri', accountNumber: '1400077730', holder: 'Satria Ubaidah', tone: 'amber' },
  { id: 'bni', bank: 'BNI', accountNumber: '0987651156', holder: 'Satria Ubaidah', tone: 'cyan' },
];

export type TopUpMethod = {
  id: string;
  name: string;
  detail: string;
  tone: Tone;
};

export const TOP_UP_METHODS: TopUpMethod[] = [
  { id: 'va-bca', name: 'BCA Virtual Account', detail: 'Transfer dari rekening BCA', tone: 'blue' },
  { id: 'va-mandiri', name: 'Mandiri Virtual Account', detail: 'Transfer dari rekening Mandiri', tone: 'amber' },
  { id: 'va-bni', name: 'BNI Virtual Account', detail: 'Transfer dari rekening BNI', tone: 'cyan' },
  { id: 'va-bri', name: 'BRI Virtual Account', detail: 'Transfer dari rekening BRI', tone: 'slate' },
];

export type Merchant = {
  id: string;
  name: string;
  category: string;
  tone: Tone;
};

export const MERCHANTS: Merchant[] = [
  { id: 'kopi-senja', name: 'Kopi Senja', category: 'Makanan & Minuman', tone: 'amber' },
  { id: 'warung-bu-sri', name: 'Warung Bu Sri', category: 'Makanan & Minuman', tone: 'green' },
  { id: 'toko-jaya', name: 'Toko Jaya', category: 'Belanja Harian', tone: 'blue' },
  { id: 'apotek-sehat', name: 'Apotek Sehat', category: 'Kesehatan', tone: 'rose' },
  { id: 'bakso-pak-kumis', name: 'Bakso Pak Kumis', category: 'Makanan & Minuman', tone: 'orange' },
];

export function getMerchant(id: string | string[] | undefined): Merchant | undefined {
  const key = Array.isArray(id) ? id[0] : id;
  return MERCHANTS.find((merchant) => merchant.id === key);
}

export type PromoCategory = 'cashback' | 'diskon' | 'transfer' | 'poin';

export type Promo = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  category: PromoCategory;
  gradient: readonly [string, string];
  period: string;
  terms: string[];
  icon: IconKey;
};

export const PROMO_CATEGORIES: { key: 'all' | PromoCategory; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'cashback', label: 'Cashback' },
  { key: 'diskon', label: 'Diskon' },
  { key: 'transfer', label: 'Transfer' },
  { key: 'poin', label: 'Poin' },
];

export const PROMOS: Promo[] = [
  {
    id: 'promo-kopi',
    title: 'Cashback 30% di Kopi Senja',
    subtitle: 'Bayar pakai QRIS DANA, cashback maksimal Rp15.000.',
    badge: 'Cashback',
    category: 'cashback',
    gradient: ['#1EA3F8', '#0B6FC6'],
    period: '1–31 Desember 2026',
    terms: [
      'Berlaku untuk pembayaran QRIS di Kopi Senja.',
      'Cashback 30% maksimal Rp15.000 per transaksi.',
      'Maksimal 2 kali klaim per pengguna selama periode promo.',
    ],
    icon: 'qris',
  },
  {
    id: 'promo-transfer',
    title: 'Gratis biaya tarik saldo',
    subtitle: 'Tarik saldo ke rekening bank tanpa biaya admin.',
    badge: 'Transfer',
    category: 'transfer',
    gradient: ['#12A594', '#0B6E80'],
    period: 'Sepanjang Desember 2026',
    terms: [
      'Gratis biaya admin untuk semua penarikan saldo ke rekening bank.',
      'Minimal penarikan Rp10.000.',
      'Dana masuk ke rekening dalam 1×24 jam kerja.',
    ],
    icon: 'withdraw',
  },
  {
    id: 'promo-listrik',
    title: 'Diskon Rp20.000 bayar listrik',
    subtitle: 'Untuk transaksi token listrik minimal Rp100.000.',
    badge: 'Diskon',
    category: 'diskon',
    gradient: ['#F59E0B', '#D9640B'],
    period: '1–20 Desember 2026',
    terms: [
      'Diskon Rp20.000 untuk pembelian token listrik minimal Rp100.000.',
      'Berlaku sekali per pengguna selama periode promo.',
      'Tidak dapat digabung dengan promo lain.',
    ],
    icon: 'listrik',
  },
  {
    id: 'promo-poin',
    title: 'Poin 2× setiap isi ulang pulsa',
    subtitle: 'Kumpulkan poin lebih cepat untuk ditukar voucher.',
    badge: 'Poin',
    category: 'poin',
    gradient: ['#7C5CFC', '#4A35C9'],
    period: '1–31 Desember 2026',
    terms: [
      'Poin diberikan 2 kali lipat untuk setiap transaksi pulsa.',
      'Poin masuk maksimal 1×24 jam setelah transaksi berhasil.',
      'Poin dapat ditukar dengan voucher di halaman promo.',
    ],
    icon: 'reward',
  },
  {
    id: 'promo-game',
    title: 'Voucher game lebih murah',
    subtitle: 'Potongan hingga Rp10.000 untuk semua voucher game.',
    badge: 'Diskon',
    category: 'diskon',
    gradient: ['#F43F5E', '#B4234A'],
    period: '5–25 Desember 2026',
    terms: [
      'Potongan Rp10.000 untuk transaksi voucher game minimal Rp25.000.',
      'Berlaku untuk semua produk voucher game yang tersedia.',
      'Kuota promo terbatas setiap harinya.',
    ],
    icon: 'voucher',
  },
];
