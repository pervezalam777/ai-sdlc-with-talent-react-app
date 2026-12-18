import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

async function fillForm(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: 'Add talent' }));
  await user.type(screen.getByLabelText('Name'), 'Ada');
  await user.type(screen.getByLabelText('Age'), '30');
  await user.selectOptions(screen.getByLabelText('Gender'), 'Female');
  await user.type(screen.getByLabelText('Country'), 'India');
  await user.type(screen.getByLabelText('City or State'), 'Kolkata');
  await user.type(screen.getByLabelText('Body shape'), 'Athletic');
  await user.type(screen.getByLabelText('Skin color'), 'Brown');
  await user.type(screen.getByLabelText('Bust (cm)'), '90');
  await user.type(screen.getByLabelText('Waist (cm)'), '70');
  await user.type(screen.getByLabelText('Hips (cm)'), '95');
  await user.type(screen.getByLabelText('Inseam (cm)'), '78');
  await user.type(screen.getByLabelText('Shoulder (cm)'), '40');
}

describe('App integration', () => {
  it('shows the empty state when no profiles exist (AC-6)', () => {
    render(<App />);
    expect(screen.getByText(/No talent profiles yet/i)).toBeInTheDocument();
  });

  it('creates a profile and shows it in the list (AC-1, AC-5)', async () => {
    const user = userEvent.setup();
    render(<App />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: 'Save talent' }));

    const row = screen.getByRole('button', { name: 'Ada' }).closest('tr');
    expect(row).not.toBeNull();
    expect(row).toHaveTextContent('30');
    expect(row).toHaveTextContent('Female');
    expect(row).toHaveTextContent('India');
  });

  it('shows inline errors and saves nothing when required fields are missing (AC-2)', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Add talent' }));
    await user.click(screen.getByRole('button', { name: 'Save talent' }));

    expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(12);
    expect(screen.queryByRole('button', { name: 'Ada' })).toBeNull();
  });

  it('rejects invalid age and negative measurements (AC-3, AC-4)', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Add talent' }));
    await user.type(screen.getByLabelText('Name'), 'Ada');
    await user.type(screen.getByLabelText('Age'), '200');
    await user.type(screen.getByLabelText('Waist (cm)'), '-5');
    await user.click(screen.getByRole('button', { name: 'Save talent' }));

    expect(screen.getByText('Age must be between 0 and 120.')).toBeInTheDocument();
    expect(screen.getByText('Measurement cannot be negative.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Ada' })).toBeNull();
  });

  it('shows all fields including measurements in the detail view (AC-7)', async () => {
    const user = userEvent.setup();
    render(<App />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: 'Save talent' }));
    await user.click(screen.getByRole('button', { name: 'Ada' }));

    expect(screen.getByRole('heading', { name: 'Ada' })).toBeInTheDocument();
    expect(screen.getByText('90 cm')).toBeInTheDocument();
    expect(screen.getByText('70 cm')).toBeInTheDocument();
    expect(screen.getByText('Kolkata')).toBeInTheDocument();
    expect(screen.getByText('Brown')).toBeInTheDocument();
  });

  it('edits a profile and reflects the change in the list (AC-8)', async () => {
    const user = userEvent.setup();
    render(<App />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: 'Save talent' }));

    const row = screen.getByRole('button', { name: 'Ada' }).closest('tr');
    await user.click(within(row!).getByRole('button', { name: 'Edit' }));
    await user.clear(screen.getByLabelText('Name'));
    await user.type(screen.getByLabelText('Name'), 'Ada L');
    await user.click(screen.getByRole('button', { name: 'Save changes' }));

    expect(screen.getByRole('button', { name: 'Ada L' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Ada$/ })).toBeNull();
  });

  it('deletes a profile after confirmation and keeps it when cancelled (AC-9)', async () => {
    const user = userEvent.setup();
    render(<App />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: 'Save talent' }));

    const row = screen.getByRole('button', { name: 'Ada' }).closest('tr');
    await user.click(within(row!).getByRole('button', { name: 'Delete' }));
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.getByRole('button', { name: 'Ada' })).toBeInTheDocument();

    await user.click(within(row!).getByRole('button', { name: 'Delete' }));
    await user.click(screen.getByRole('button', { name: 'Confirm delete' }));
    expect(screen.queryByRole('button', { name: 'Ada' })).toBeNull();
    expect(screen.getByText(/No talent profiles yet/i)).toBeInTheDocument();
  });

  it('persists profiles across a remount (AC-10)', async () => {
    const user = userEvent.setup();
    const first = render(<App />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: 'Save talent' }));
    first.unmount();

    render(<App />);
    expect(screen.getByRole('button', { name: 'Ada' })).toBeInTheDocument();
  });

  it('searches by name and filters by country (AC-11)', async () => {
    const user = userEvent.setup();
    render(<App />);
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: 'Save talent' }));

    // Add a second profile from a different country.
    await user.click(screen.getByRole('button', { name: 'Add talent' }));
    await user.type(screen.getByLabelText('Name'), 'Aaron');
    await user.type(screen.getByLabelText('Age'), '40');
    await user.selectOptions(screen.getByLabelText('Gender'), 'Male');
    await user.type(screen.getByLabelText('Country'), 'USA');
    await user.type(screen.getByLabelText('City or State'), 'New York');
    await user.type(screen.getByLabelText('Body shape'), 'Slim');
    await user.type(screen.getByLabelText('Skin color'), 'Fair');
    await user.type(screen.getByLabelText('Bust (cm)'), '80');
    await user.type(screen.getByLabelText('Waist (cm)'), '60');
    await user.type(screen.getByLabelText('Hips (cm)'), '85');
    await user.type(screen.getByLabelText('Inseam (cm)'), '70');
    await user.type(screen.getByLabelText('Shoulder (cm)'), '35');
    await user.click(screen.getByRole('button', { name: 'Save talent' }));

    // Search by name narrows the list.
    await user.type(screen.getByLabelText('Search by name'), 'zzz');
    expect(screen.getByText(/No profiles match your search/i)).toBeInTheDocument();
    await user.clear(screen.getByLabelText('Search by name'));
    expect(screen.getByRole('button', { name: 'Ada' })).toBeInTheDocument();

    // Country filter narrows the list.
    await user.selectOptions(screen.getByLabelText('Filter by country'), 'USA');
    expect(screen.queryByRole('button', { name: 'Ada' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Aaron' })).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText('Filter by country'), 'India');
    expect(screen.getByRole('button', { name: 'Ada' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Aaron' })).toBeNull();
  });
});