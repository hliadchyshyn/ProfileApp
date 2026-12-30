import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import en from '../../public/locales/en/translation.json';
import uk from '../../public/locales/uk/translation.json';

// Node 25+ has its own empty localStorage global that hides jsdom's
const { jsdom } = globalThis as unknown as { jsdom: { window: Window } };
Object.defineProperty(globalThis, 'localStorage', { value: jsdom.window.localStorage, configurable: true });

await i18n.use(initReactI18next).init({
  fallbackLng: false,
  resources: { en: { translation: en }, uk: { translation: uk } },
  interpolation: { escapeValue: false },
});

beforeEach(async () => {
  localStorage.clear();
  await i18n.changeLanguage('en');
});

afterEach(cleanup);
