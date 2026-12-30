import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { store } from '../../store';
import Navbar from '.';

const scrollIntoView = vi.fn();
const menu = () => screen.getByRole('button', { name: 'Menu' });
const isOpen = () => menu().getAttribute('aria-expanded') === 'true';

beforeEach(() => {
  scrollIntoView.mockClear();
  // jsdom has no scrollIntoView
  Element.prototype.scrollIntoView = scrollIntoView;
  document.body.insertAdjacentHTML('beforeend', '<section id="skills"></section>');
  render(
    <Provider store={store}>
      <Navbar />
    </Provider>,
  );
});

afterEach(() => document.getElementById('skills')?.remove());

it('toggles the menu and closes it with Escape', async () => {
  const user = userEvent.setup();
  expect(isOpen()).toBe(false);
  await user.click(menu());
  expect(isOpen()).toBe(true);
  await user.keyboard('{Escape}');
  expect(isOpen()).toBe(false);
});

it('scrolls to the chosen section and closes the menu', async () => {
  const user = userEvent.setup();
  await user.click(menu());
  await user.click(screen.getByRole('button', { name: 'Skills' }));
  expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById('skills'));
  expect(isOpen()).toBe(false);
});

it('switches the language both ways', async () => {
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Toggle language' }));
  expect(await screen.findByRole('button', { name: 'Навички' })).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Toggle language' }));
  expect(await screen.findByRole('button', { name: 'Skills' })).toBeTruthy();
});
