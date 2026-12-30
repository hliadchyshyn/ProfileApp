import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import Portrait from '.';

it('switches between the pixel portrait and the photo with the keyboard', async () => {
  const user = userEvent.setup();
  render(<Portrait />);
  const portrait = screen.getByRole('button', { name: 'Ihor Hliadchyshyn, show photo' });
  expect(portrait.getAttribute('aria-pressed')).toBe('false');

  await user.tab();
  await user.keyboard('{Enter}');
  expect(portrait.getAttribute('aria-pressed')).toBe('true');

  await user.keyboard('{Enter}');
  expect(portrait.getAttribute('aria-pressed')).toBe('false');
});
