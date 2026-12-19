export function createId(prefix = 'tr'): string {
  const time = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 7);
  return `${prefix}_${time}${random}`;
}

/** Nomor referensi numerik 12 digit yang stabil untuk sebuah transaksi. */
export function makeReference(id: string, createdAt: string): string {
  const year = new Date(createdAt).getFullYear();
  let hash = 7;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) % 1_000_000;
  }
  return `${year}${String(hash).padStart(6, '0')}0`;
}
