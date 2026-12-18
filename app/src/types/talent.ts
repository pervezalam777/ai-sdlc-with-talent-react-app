export interface ClothMeasurements {
  bust: number; // cm
  waist: number; // cm
  hips: number; // cm
  inseam: number; // cm
  shoulder: number; // cm
}

export interface TalentProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  country: string;
  cityState: string;
  bodyShape: string;
  skinColor: string;
  measurements: ClothMeasurements;
  createdAt: string;
  updatedAt: string;
}

export const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say'] as const;

export const MEASUREMENT_FIELDS = ['bust', 'waist', 'hips', 'inseam', 'shoulder'] as const;

export type MeasurementKey = (typeof MEASUREMENT_FIELDS)[number];

export const MEASUREMENT_LABELS: Record<MeasurementKey, string> = {
  bust: 'Bust (cm)',
  waist: 'Waist (cm)',
  hips: 'Hips (cm)',
  inseam: 'Inseam (cm)',
  shoulder: 'Shoulder (cm)',
};