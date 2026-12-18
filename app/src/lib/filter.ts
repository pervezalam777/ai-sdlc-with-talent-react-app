import type { TalentProfile } from '../types/talent';

export function filterTalents(
  talents: TalentProfile[],
  query: string,
  country: string,
): TalentProfile[] {
  const q = query.trim().toLowerCase();
  return talents.filter((t) => {
    const matchesQuery = q === '' || t.name.toLowerCase().includes(q);
    const matchesCountry = country === '' || t.country === country;
    return matchesQuery && matchesCountry;
  });
}

export function uniqueCountries(talents: TalentProfile[]): string[] {
  return [...new Set(talents.map((t) => t.country))].sort((a, b) => a.localeCompare(b));
}