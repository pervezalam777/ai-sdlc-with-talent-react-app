import { useState } from 'react';
import type { TalentProfile } from './types/talent';
import { useTalents } from './hooks/useTalents';
import { TalentForm, type TalentFormData } from './components/TalentForm';
import { TalentList } from './components/TalentList';
import { TalentDetail } from './components/TalentDetail';
import './App.css';

type View = { kind: 'list' } | { kind: 'detail'; id: string } | { kind: 'form'; id?: string };

function toProfileData(data: TalentFormData): Omit<TalentProfile, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    name: data.name,
    age: data.age,
    gender: data.gender,
    country: data.country,
    cityState: data.cityState,
    bodyShape: data.bodyShape,
    skinColor: data.skinColor,
    measurements: data.measurements,
  };
}

export default function App() {
  const { talents, addTalent, updateTalent, deleteTalent } = useTalents();
  const [view, setView] = useState<View>({ kind: 'list' });

  const handleFormSubmit = (data: TalentFormData) => {
    if (view.kind === 'form' && view.id) {
      updateTalent(view.id, toProfileData(data));
    } else {
      addTalent(toProfileData(data));
    }
    setView({ kind: 'list' });
  };

  const handleDelete = (id: string) => {
    deleteTalent(id);
    setView({ kind: 'list' });
  };

  if (view.kind === 'form') {
    const editing = view.id ? talents.find((t) => t.id === view.id) : undefined;
    return (
      <main>
        <h1>{editing ? 'Edit talent' : 'Add talent'}</h1>
        <TalentForm
          initial={editing}
          submitLabel={editing ? 'Save changes' : 'Save talent'}
          onSubmit={handleFormSubmit}
          onCancel={() => setView({ kind: 'list' })}
        />
      </main>
    );
  }

  if (view.kind === 'detail') {
    const talent = talents.find((t) => t.id === view.id);
    if (!talent) {
      return (
        <main>
          <p>Talent not found.</p>
          <button type="button" onClick={() => setView({ kind: 'list' })}>Back to list</button>
        </main>
      );
    }
    return (
      <main>
        <TalentDetail
          talent={talent}
          onBack={() => setView({ kind: 'list' })}
          onEdit={() => setView({ kind: 'form', id: talent.id })}
        />
      </main>
    );
  }

  return (
    <main>
      <h1>Talent profiles</h1>
      <TalentList
        talents={talents}
        onAdd={() => setView({ kind: 'form' })}
        onView={(id) => setView({ kind: 'detail', id })}
        onEdit={(id) => setView({ kind: 'form', id })}
        onDelete={handleDelete}
      />
    </main>
  );
}