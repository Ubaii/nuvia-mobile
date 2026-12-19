import AsyncStorage from '@react-native-async-storage/async-storage';

import { SCHEMA_VERSION, createSeedState } from './seed';
import type { WalletState } from './types';

const STORAGE_KEY = '@dana-clone/wallet';

function isWalletState(value: unknown): value is WalletState {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<WalletState>;
  return (
    candidate.schemaVersion === SCHEMA_VERSION &&
    typeof candidate.balance === 'number' &&
    typeof candidate.pin === 'string' &&
    Array.isArray(candidate.transactions) &&
    Array.isArray(candidate.notifications) &&
    typeof candidate.user === 'object' &&
    candidate.user !== null
  );
}

export async function loadWallet(): Promise<WalletState | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isWalletState(parsed)) return null;
    return { ...createSeedState(), ...parsed };
  } catch {
    return null;
  }
}

export async function saveWallet(state: WalletState): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Penyimpanan gagal tidak boleh menghentikan aplikasi demo.
  }
}

export async function clearWallet(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch {
    // Abaikan kegagalan hapus; state di memori tetap di-reset.
  }
}
