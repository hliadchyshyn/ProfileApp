import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18n from 'i18next';
import { expect, it } from 'vitest';
import { experienceData } from '../../data/experience';
import Timeline from '.';

it('shows one segment per experience entry, all with translated text', () => {
  render(<Timeline />);
  const segments = screen.getAllByRole('listitem');
  expect(segments).toHaveLength(experienceData.length);
  segments.forEach((segment) => expect(segment.getAttribute('aria-label')).not.toContain('experience.'));
});

it('shows the tooltip on hover and hides it on leave', async () => {
  const user = userEvent.setup();
  render(<Timeline />);
  const segment = screen.getByRole('listitem', { name: /Nullgravity/ });

  await user.hover(segment);
  const tooltip = screen.getByRole('tooltip').textContent;
  expect(tooltip).toContain('Senior System Analyst');
  expect(tooltip).toContain('Nullgravity');
  expect(tooltip).toContain('9 months');

  await user.unhover(segment);
  expect(screen.queryByRole('tooltip')).toBeNull();
});

it('opens and stays open on repeated taps', () => {
  render(<Timeline />);
  const segment = screen.getByRole('listitem', { name: /Wirex/ });
  fireEvent.click(segment);
  fireEvent.click(segment);
  expect(screen.getByRole('tooltip').textContent).toContain('Wirex');
});

it('shows NDA once', async () => {
  render(<Timeline />);
  await userEvent.hover(screen.getByRole('listitem', { name: 'NDA' }));
  expect(screen.getByRole('tooltip').textContent).toBe('NDA');
});

it('follows the selected language', async () => {
  render(<Timeline />);
  await act(() => i18n.changeLanguage('uk'));
  expect(screen.getByRole('listitem', { name: /Ощадбанк, 2 роки 6 місяців/ })).toBeTruthy();
  expect(screen.getByText('Зараз')).toBeTruthy();
});
