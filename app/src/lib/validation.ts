import { MEASUREMENT_FIELDS, type MeasurementKey } from '../types/talent';

export interface TalentFormValues {
  name: string;
  age: string;
  gender: string;
  country: string;
  cityState: string;
  bodyShape: string;
  skinColor: string;
  bust: string;
  waist: string;
  hips: string;
  inseam: string;
  shoulder: string;
}

export type FormErrors = Partial<Record<keyof TalentFormValues, string>>;

const MIN_AGE = 0;
const MAX_AGE = 120;

export function validateTalentForm(form: TalentFormValues): FormErrors {
  const errors: FormErrors = {};

  if (form.name.trim() === '') {
    errors.name = 'Name is required.';
  }

  const age = Number(form.age);
  if (form.age.trim() === '' || !Number.isFinite(age)) {
    errors.age = 'Age must be a number.';
  } else if (age < MIN_AGE || age > MAX_AGE) {
    errors.age = `Age must be between ${MIN_AGE} and ${MAX_AGE}.`;
  }

  if (form.gender === '') {
    errors.gender = 'Gender is required.';
  }
  if (form.country.trim() === '') {
    errors.country = 'Country is required.';
  }
  if (form.cityState.trim() === '') {
    errors.cityState = 'City or state is required.';
  }
  if (form.bodyShape.trim() === '') {
    errors.bodyShape = 'Body shape is required.';
  }
  if (form.skinColor.trim() === '') {
    errors.skinColor = 'Skin color is required.';
  }

  for (const field of MEASUREMENT_FIELDS) {
    const raw = form[field as MeasurementKey];
    const value = Number(raw);
    if (raw.trim() === '' || !Number.isFinite(value)) {
      errors[field] = 'Measurement must be a number.';
    } else if (value < 0) {
      errors[field] = 'Measurement cannot be negative.';
    }
  }

  return errors;
}