import { beforeEach, expect, it, vi } from 'vitest';

beforeEach(() => {
  vi.resetModules();
  vi.stubGlobal('fetch', vi.fn(async () => new Response('{}')));
});

it.each([
  ['ua', 'uk'],
  ['uk', 'uk'],
  ['en', 'en'],
])('a saved language of %s loads as %s', async (saved, expected) => {
  localStorage.setItem('i18nextLng', saved);
  const { default: i18n } = await import('./i18n');
  await vi.waitFor(() => expect(i18n.language).toBe(expected));
  expect(localStorage.getItem('i18nextLng')).toBe(expected);
});
