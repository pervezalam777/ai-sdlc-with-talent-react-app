import { useCallback, useEffect, useState } from 'react';
import type { TalentProfile } from '../types/talent';
import { createId, loadTalents, saveTalents } from '../lib/storage';

export interface UseTalentsResult {
  talents: TalentProfile[];
  addTalent: (data: Omit<TalentProfile, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTalent: (id: string, data: Omit<TalentProfile, 'id' | 'createdAt' | 'updatedAt'>) => void;
  deleteTalent: (id: string) => void;
}

export function useTalents(): UseTalentsResult {
  const [talents, setTalents] = useState<TalentProfile[]>(() => loadTalents());

  useEffect(() => {
    saveTalents(talents);
  }, [talents]);

  const addTalent = useCallback(
    (data: Omit<TalentProfile, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = new Date().toISOString();
      setTalents((prev) => [...prev, { ...data, id: createId(), createdAt: now, updatedAt: now }]);
    },
    [],
  );

  const updateTalent = useCallback(
    (id: string, data: Omit<TalentProfile, 'id' | 'createdAt' | 'updatedAt'>) => {
      setTalents((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t)),
      );
    },
    [],
  );

  const deleteTalent = useCallback((id: string) => {
    setTalents((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { talents, addTalent, updateTalent, deleteTalent };
}