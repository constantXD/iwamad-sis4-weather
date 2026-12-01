import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

interface RecentSearchesContextValue {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
}

const RecentSearchesContext = createContext<RecentSearchesContextValue | null>(null);

export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    loadRecent().then((saved) => {
      if (active) setRecent(saved);
    });
    return () => {
      active = false;
    };
  }, []);

  const add = useCallback((city: string) => {
    setRecent((prev) => {
      const next = addRecent(prev, city);
      void saveRecent(next);
      return next;
    });
  }, []);

  const remove = useCallback((city: string) => {
    setRecent((prev) => {
      const next = removeRecent(prev, city);
      void saveRecent(next);
      return next;
    });
  }, []);

  return (
    <RecentSearchesContext.Provider value={{ recent, add, remove }}>
      {children}
    </RecentSearchesContext.Provider>
  );
}

export function useRecentSearches(): RecentSearchesContextValue {
  const ctx = useContext(RecentSearchesContext);
  if (!ctx) {
    throw new Error('useRecentSearches must be used inside RecentSearchesProvider');
  }
  return ctx;
}