import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { experienceData } from '../../data/experience';
import RpgNode from '.';

const renderEntry = (id: string) => render(<RpgNode entry={experienceData.find((e) => e.id === id)!} index={0} />);

it('shows and hides details with the keyboard', async () => {
  const user = userEvent.setup();
  renderEntry('wirex');
  expect(screen.queryByRole('list')).toBeNull();

  await user.tab();
  await user.keyboard('{Enter}');
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
  expect(screen.getByRole('button', { name: 'Hide details' }).getAttribute('aria-expanded')).toBe('true');

  await user.keyboard('{Enter}');
  expect(screen.queryByRole('list')).toBeNull();
  expect(screen.getByRole('button', { name: 'Show details' })).toBeTruthy();
});

it('opens details when the card itself is clicked', async () => {
  renderEntry('wirex');
  await userEvent.click(screen.getByRole('heading'));
  expect(screen.getByRole('list')).toBeTruthy();
});

it('shows both company and role when they differ', () => {
  renderEntry('wirex');
  expect(screen.getByText('Wirex')).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Senior System Analyst' })).toBeTruthy();
});

it('shows NDA once and offers no details', () => {
  renderEntry('nda');
  expect(screen.getAllByText('NDA')).toHaveLength(1);
  expect(screen.queryByRole('button')).toBeNull();
});
