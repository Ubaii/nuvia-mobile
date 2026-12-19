const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const MONTHS_LONG = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function formatNumber(value: number): string {
  return Math.round(Math.abs(value))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatRupiah(value: number): string {
  return `${value < 0 ? '-' : ''}Rp${formatNumber(value)}`;
}

export function formatSignedRupiah(amount: number, direction: 'in' | 'out'): string {
  return `${direction === 'in' ? '+' : '-'}Rp${formatNumber(amount)}`;
}

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function formatPhone(value: string): string {
  const digits = onlyDigits(value);
  if (digits.length < 8) return digits;
  return digits.replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3');
}

export function maskTail(value: string, visible = 4): string {
  const clean = value.replace(/\s/g, '');
  if (clean.length <= visible) return clean;
  return `${'•'.repeat(Math.min(clean.length - visible, 8))} ${clean.slice(-visible)}`;
}

function pad(value: number): string {
  return value.toString().padStart(2, '0');
}

export function formatTime(iso: string): string {
  const date = new Date(iso);
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function formatDateShort(iso: string): string {
  const date = new Date(iso);
  return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatDateLong(iso: string): string {
  const date = new Date(iso);
  return `${date.getDate()} ${MONTHS_LONG[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatDateTime(iso: string): string {
  return `${formatDateShort(iso)}, ${formatTime(iso)}`;
}

export function dayKey(iso: string): string {
  const date = new Date(iso);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function dateGroupLabel(iso: string, now: Date = new Date()): string {
  const date = new Date(iso);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round((today.getTime() - target.getTime()) / 86_400_000);
  if (diffDays === 0) return 'Hari ini';
  if (diffDays === 1) return 'Kemarin';
  return `${date.getDate()} ${MONTHS_LONG[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatRelative(iso: string, now: Date = new Date()): string {
  const date = new Date(iso);
  const diffMs = now.getTime() - date.getTime();
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return 'Baru saja';
  if (minutes < 60) return `${minutes} menit lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24 && date.getDate() === now.getDate()) return `${hours} jam lalu`;
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (date.getDate() === yesterday.getDate() && date.getMonth() === yesterday.getMonth()) {
    return `Kemarin, ${formatTime(iso)}`;
  }
  return formatDateShort(iso);
}

export function isSameMonth(iso: string, reference: Date): boolean {
  const date = new Date(iso);
  return date.getFullYear() === reference.getFullYear() && date.getMonth() === reference.getMonth();
}

export function detectOperator(phone: string): string | null {
  const digits = onlyDigits(phone);
  const local = digits.startsWith('62') ? `0${digits.slice(2)}` : digits;
  if (!local.startsWith('08')) return null;
  const prefix4 = local.slice(0, 4);
  if (['0812', '0813', '0821', '0822', '0823', '0851', '0852', '0853'].includes(prefix4)) {
    return 'Telkomsel';
  }
  if (['0814', '0815', '0816', '0855', '0856', '0857', '0858'].includes(prefix4)) {
    return 'Indosat Ooredoo';
  }
  if (['0817', '0818', '0819', '0859', '0877', '0878'].includes(prefix4)) {
    return 'XL Axiata';
  }
  if (['0895', '0896', '0897', '0898', '0899'].includes(prefix4)) {
    return 'Tri';
  }
  if (prefix4.startsWith('088') && prefix4 >= '0881' && prefix4 <= '0889') {
    return 'Smartfren';
  }
  return null;
}

export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}
