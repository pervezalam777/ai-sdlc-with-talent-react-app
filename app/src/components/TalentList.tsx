import { useState } from 'react';
import type { TalentProfile } from '../types/talent';
import { filterTalents, uniqueCountries } from '../lib/filter';

interface TalentListProps {
  talents: TalentProfile[];
  onAdd: () => void;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TalentList({ talents, onAdd, onView, onEdit, onDelete }: TalentListProps) {
  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [pendingDelete, setPendingDelete] = useState<TalentProfile | null>(null);

  const visible = filterTalents(talents, query, countryFilter);
  const countries = uniqueCountries(talents);

  return (
    <section aria-label="Talent list">
      <div className="list-toolbar">
        <button type="button" onClick={onAdd}>Add talent</button>
        <label htmlFor="search">Search by name</label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <label htmlFor="country-filter">Filter by country</label>
        <select
          id="country-filter"
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
        >
          <option value="">All countries</option>
          {countries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {talents.length === 0 ? (
        <p className="empty-state">No talent profiles yet. Click "Add talent" to create one.</p>
      ) : visible.length === 0 ? (
        <p className="empty-state">No profiles match your search.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Country</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((t) => (
              <tr key={t.id}>
                <td>
                  <button type="button" onClick={() => onView(t.id)}>{t.name}</button>
                </td>
                <td>{t.age}</td>
                <td>{t.gender}</td>
                <td>{t.country}</td>
                <td>
                  <button type="button" onClick={() => onEdit(t.id)}>Edit</button>
                  <button type="button" onClick={() => setPendingDelete(t)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {pendingDelete && (
        <div role="alertdialog" aria-label={`Delete ${pendingDelete.name}?`} className="confirm-dialog">
          <p>Delete talent "{pendingDelete.name}"? This cannot be undone.</p>
          <button
            type="button"
            onClick={() => {
              onDelete(pendingDelete.id);
              setPendingDelete(null);
            }}
          >
            Confirm delete
          </button>
          <button type="button" onClick={() => setPendingDelete(null)}>Cancel</button>
        </div>
      )}
    </section>
  );
}