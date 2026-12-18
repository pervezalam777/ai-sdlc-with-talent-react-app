import { useState, type FormEvent } from 'react';
import { GENDERS, MEASUREMENT_FIELDS, MEASUREMENT_LABELS, type MeasurementKey } from '../types/talent';
import { validateTalentForm, type FormErrors, type TalentFormValues } from '../lib/validation';

export interface TalentFormData {
  name: string;
  age: number;
  gender: string;
  country: string;
  cityState: string;
  bodyShape: string;
  skinColor: string;
  measurements: Record<MeasurementKey, number>;
}

interface TalentFormProps {
  initial?: TalentFormData;
  submitLabel: string;
  onSubmit: (data: TalentFormData) => void;
  onCancel: () => void;
}

const EMPTY_FORM: TalentFormValues = {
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
};

function toFormValues(initial?: TalentFormData): TalentFormValues {
  if (!initial) return EMPTY_FORM;
  return {
    name: initial.name,
    age: String(initial.age),
    gender: initial.gender,
    country: initial.country,
    cityState: initial.cityState,
    bodyShape: initial.bodyShape,
    skinColor: initial.skinColor,
    bust: String(initial.measurements.bust),
    waist: String(initial.measurements.waist),
    hips: String(initial.measurements.hips),
    inseam: String(initial.measurements.inseam),
    shoulder: String(initial.measurements.shoulder),
  };
}

export function TalentForm({ initial, submitLabel, onSubmit, onCancel }: TalentFormProps) {
  const [values, setValues] = useState<TalentFormValues>(() => toFormValues(initial));
  const [errors, setErrors] = useState<FormErrors>({});

  const setField = (field: keyof TalentFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateTalentForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      name: values.name.trim(),
      age: Number(values.age),
      gender: values.gender,
      country: values.country.trim(),
      cityState: values.cityState.trim(),
      bodyShape: values.bodyShape.trim(),
      skinColor: values.skinColor.trim(),
      measurements: {
        bust: Number(values.bust),
        waist: Number(values.waist),
        hips: Number(values.hips),
        inseam: Number(values.inseam),
        shoulder: Number(values.shoulder),
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Talent profile form">
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            value={values.name}
            onChange={(e) => setField('name', e.target.value)}
            aria-invalid={errors.name !== undefined}
          />
          {errors.name && <p className="error" role="alert">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            type="number"
            value={values.age}
            onChange={(e) => setField('age', e.target.value)}
            aria-invalid={errors.age !== undefined}
          />
          {errors.age && <p className="error" role="alert">{errors.age}</p>}
        </div>

        <div className="field">
          <label htmlFor="gender">Gender</label>
          <select
            id="gender"
            value={values.gender}
            onChange={(e) => setField('gender', e.target.value)}
            aria-invalid={errors.gender !== undefined}
          >
            <option value="">Select gender</option>
            {GENDERS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          {errors.gender && <p className="error" role="alert">{errors.gender}</p>}
        </div>

        <div className="field">
          <label htmlFor="country">Country</label>
          <input
            id="country"
            value={values.country}
            onChange={(e) => setField('country', e.target.value)}
            aria-invalid={errors.country !== undefined}
          />
          {errors.country && <p className="error" role="alert">{errors.country}</p>}
        </div>

        <div className="field">
          <label htmlFor="cityState">City or State</label>
          <input
            id="cityState"
            value={values.cityState}
            onChange={(e) => setField('cityState', e.target.value)}
            aria-invalid={errors.cityState !== undefined}
          />
          {errors.cityState && <p className="error" role="alert">{errors.cityState}</p>}
        </div>

        <div className="field">
          <label htmlFor="bodyShape">Body shape</label>
          <input
            id="bodyShape"
            value={values.bodyShape}
            onChange={(e) => setField('bodyShape', e.target.value)}
            aria-invalid={errors.bodyShape !== undefined}
          />
          {errors.bodyShape && <p className="error" role="alert">{errors.bodyShape}</p>}
        </div>

        <div className="field">
          <label htmlFor="skinColor">Skin color</label>
          <input
            id="skinColor"
            value={values.skinColor}
            onChange={(e) => setField('skinColor', e.target.value)}
            aria-invalid={errors.skinColor !== undefined}
          />
          {errors.skinColor && <p className="error" role="alert">{errors.skinColor}</p>}
        </div>
      </div>

      <fieldset>
        <legend>Cloth measurements</legend>
        <div className="form-grid">
          {MEASUREMENT_FIELDS.map((field) => (
            <div className="field" key={field}>
              <label htmlFor={field}>{MEASUREMENT_LABELS[field]}</label>
              <input
                id={field}
                type="number"
                value={values[field]}
                onChange={(e) => setField(field, e.target.value)}
                aria-invalid={errors[field] !== undefined}
              />
              {errors[field] && <p className="error" role="alert">{errors[field]}</p>}
            </div>
          ))}
        </div>
      </fieldset>

      <div className="form-actions">
        <button type="submit">{submitLabel}</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}