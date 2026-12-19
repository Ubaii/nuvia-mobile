import {
  ArrowDownLeft,
  ArrowDownToLine,
  ArrowUpFromLine,
  Banknote,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  Droplets,
  Gamepad2,
  HandCoins,
  Landmark,
  Megaphone,
  QrCode,
  ReceiptText,
  Send,
  Shield,
  ShieldCheck,
  Smartphone,
  Star,
  Tv,
  Wallet,
  Wifi,
  Zap,
  type LucideIcon,
} from 'lucide-react-native';

import type { IconKey } from '@/features/wallet/types';

export const ICONS: Record<IconKey, LucideIcon> = {
  topup: Wallet,
  transfer: Send,
  receive: ArrowDownLeft,
  withdraw: Banknote,
  qris: QrCode,
  request: HandCoins,
  pulsa: Smartphone,
  'paket-data': Wifi,
  listrik: Zap,
  tagihan: ReceiptText,
  voucher: Gamepad2,
  pdam: Droplets,
  tv: Tv,
  asuransi: ShieldCheck,
  system: Shield,
  promo: Megaphone,
  reward: Star,
};

export const STATUS_ICONS = {
  success: CircleCheck,
  alert: CircleAlert,
  help: CircleHelp,
  bank: Landmark,
  wallet: ArrowDownToLine,
  withdraw: ArrowUpFromLine,
};

export type { LucideIcon };
