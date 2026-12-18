import { describe, expect, it } from 'vitest';
import { validateTalentForm, type TalentFormValues } from '../lib/validation';

function validForm(overrides: Partial<TalentFormValues> = {}): TalentFormValues {
  return {
    name: 'Ada',
    age: '30',
    gender: 'Female',
    country: 'India',
    cityState: 'Kolkata',
    bodyShape: 'Athletic',
    skinColor: 'Brown',
    bust: '90',
    waist: '70',
    hips: '95',
    inseam: '78',
    shoulder: '40',
    ...overrides,
  };
}

describe('validateTalentForm', () => {
  it('accepts a complete valid form (AC-1)', () => {
    expect(validateTalentForm(validForm())).toEqual({});
  });

  it('reports every missing required field (AC-2)', () => {
    const errors = validateTalentForm(validForm({
      name: '',
      age: '',
      gender: '',
      country: '',
      cityState: '',
      bodyShape: '',
      skinColor: '',
      bust: '',
      waist: '',
      hips: '',
      inseam: '',
      shoulder: '',
    }));
    expect(Object.keys(errors).sort()).toEqual([
      'age', 'bodyShape', 'bust', 'cityState', 'country', 'gender', 'hips',
      'inseam', 'name', 'shoulder', 'skinColor', 'waist',
    ]);
  });

  it('rejects non-numeric age (AC-3)', () => {
    expect(validateTalentForm(validForm({ age: 'abc' })).age).toBeDefined();
  });

  it('rejects age below 0 and above 120 (AC-3)', () => {
    expect(validateTalentForm(validForm({ age: '-1' })).age).toBeDefined();
    expect(validateTalentForm(validForm({ age: '121' })).age).toBeDefined();
  });

  it('accepts boundary ages 0 and 120 (AC-3)', () => {
    expect(validateTalentForm(validForm({ age: '0' })).age).toBeUndefined();
    expect(validateTalentForm(validForm({ age: '120' })).age).toBeUndefined();
  });

  it('rejects negative measurements (AC-4)', () => {
    expect(validateTalentForm(validForm({ waist: '-5' })).waist).toBeDefined();
  });

  it('rejects non-numeric measurements (AC-4)', () => {
    expect(validateTalentForm(validForm({ hips: 'wide' })).hips).toBeDefined();
  });

  it('accepts zero measurements (AC-4)', () => {
    expect(validateTalentForm(validForm({ bust: '0' })).bust).toBeUndefined();
  });
});