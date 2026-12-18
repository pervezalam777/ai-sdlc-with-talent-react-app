import type { TalentProfile } from '../types/talent';

const STORAGE_KEY = 'talent-profiles:v1';

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isTalentProfile(value: unknown): value is TalentProfile {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  const m = v.measurements as Record<string, unknown> | undefined;
  return (
    typeof v.id === 'string' &&
    typeof v.name === 'string' &&
    isFiniteNumber(v.age) &&
    typeof v.gender === 'string' &&
    typeof v.country === 'string' &&
    typeof v.cityState === 'string' &&
    typeof v.bodyShape === 'string' &&
    typeof v.skinColor === 'string' &&
    typeof m === 'object' &&
    m !== null &&
    ['bust', 'waist', 'hips', 'inseam', 'shoulder'].every((k) => isFiniteNumber(m[k]))
  );
}

export function loadTalents(): TalentProfile[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isTalentProfile);
  } catch {
    return [];
  }
}

export function saveTalents(talents: TalentProfile[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(talents));
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}