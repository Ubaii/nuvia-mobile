import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react';

import { walletReducer } from './reducer';
import { createSeedState } from './seed';
import { clearWallet, loadWallet, saveWallet } from './storage';
import type { WalletAction, WalletState } from './types';

type WalletContextValue = {
  state: WalletState;
  dispatch: React.Dispatch<WalletAction>;
  ready: boolean;
  unreadCount: number;
  resetWallet: () => void;
};

const WalletContext = createContext<WalletContextValue | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(walletReducer, undefined, () => createSeedState());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    loadWallet().then((saved) => {
      if (!active) return;
      if (saved) dispatch({ type: 'hydrate', state: saved });
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    void saveWallet(state);
  }, [ready, state]);

  const resetWallet = useCallback(() => {
    void clearWallet();
    dispatch({ type: 'reset', state: createSeedState() });
  }, []);

  const value = useMemo<WalletContextValue>(
    () => ({
      state,
      dispatch,
      ready,
      unreadCount: state.notifications.filter((item) => !item.read).length,
      resetWallet,
    }),
    [state, ready, resetWallet],
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet(): WalletContextValue {
  const context = useContext(WalletContext);
  if (!context) throw new Error('useWallet harus dipakai di dalam WalletProvider');
  return context;
}
