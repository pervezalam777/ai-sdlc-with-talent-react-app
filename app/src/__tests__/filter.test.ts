import { describe, expect, it } from 'vitest';
import { filterTalents, uniqueCountries } from '../lib/filter';
import type { TalentProfile } from '../types/talent';

function talent(name: string, country: string): TalentProfile {
  return {
    id: name,
    name,
    age: 30,
    gender: 'Other',
    country,
    cityState: 'X',
    bodyShape: 'Slim',
    skinColor: 'Fair',
    measurements: { bust: 1, waist: 1, hips: 1, inseam: 1, shoulder: 1 },
    createdAt: '',
    updatedAt: '',
  };
}

const talents = [talent('Ada', 'India'), talent('Aaron', 'USA'), talent('bella', 'India')];

describe('filterTalents (AC-11)', () => {
  it('returns all talents with empty query and country', () => {
    expect(filterTalents(talents, '', '')).toHaveLength(3);
  });

  it('matches name substring case-insensitively', () => {
    expect(filterTalents(talents, 'ada', '').map((t) => t.name)).toEqual(['Ada']);
    expect(filterTalents(talents, 'a', '').map((t) => t.name)).toEqual(['Ada', 'Aaron', 'bella']);
  });

  it('filters by country', () => {
    expect(filterTalents(talents, '', 'India').map((t) => t.name)).toEqual(['Ada', 'bella']);
  });

  it('combines query and country filter', () => {
    expect(filterTalents(talents, 'a', 'India').map((t) => t.name)).toEqual(['Ada', 'bella']);
  });
});

describe('uniqueCountries', () => {
  it('returns sorted unique countries', () => {
    expect(uniqueCountries(talents)).toEqual(['India', 'USA']);
  });
});