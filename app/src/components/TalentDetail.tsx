import type { TalentProfile } from '../types/talent';

interface TalentDetailProps {
  talent: TalentProfile;
  onBack: () => void;
  onEdit: () => void;
}

export function TalentDetail({ talent, onBack, onEdit }: TalentDetailProps) {
  return (
    <section aria-label={`Details for ${talent.name}`}>
      <h2>{talent.name}</h2>
      <dl className="detail-grid">
        <dt>Age</dt>
        <dd>{talent.age}</dd>
        <dt>Gender</dt>
        <dd>{talent.gender}</dd>
        <dt>Country</dt>
        <dd>{talent.country}</dd>
        <dt>City or State</dt>
        <dd>{talent.cityState}</dd>
        <dt>Body shape</dt>
        <dd>{talent.bodyShape}</dd>
        <dt>Skin color</dt>
        <dd>{talent.skinColor}</dd>
        <dt>Bust</dt>
        <dd>{talent.measurements.bust} cm</dd>
        <dt>Waist</dt>
        <dd>{talent.measurements.waist} cm</dd>
        <dt>Hips</dt>
        <dd>{talent.measurements.hips} cm</dd>
        <dt>Inseam</dt>
        <dd>{talent.measurements.inseam} cm</dd>
        <dt>Shoulder</dt>
        <dd>{talent.measurements.shoulder} cm</dd>
      </dl>
      <div className="form-actions">
        <button type="button" onClick={onEdit}>Edit</button>
        <button type="button" onClick={onBack}>Back to list</button>
      </div>
    </section>
  );
}