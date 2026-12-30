import { describe, expect, it } from 'vitest';
import en from '../../public/locales/en/translation.json';
import uk from '../../public/locales/uk/translation.json';
import { experienceData } from '../data/experience';
import { skillCategories } from '../data/skills';

function keys(value: object, prefix = ''): string[] {
  return Object.entries(value).flatMap(([key, child]) =>
    child && typeof child === 'object' && !Array.isArray(child)
      ? keys(child, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}

describe.each([
  ['en', en],
  ['uk', uk],
])('%s locale', (_, locale) => {
  it('has the same keys as the other locale', () => {
    expect(keys(locale).sort()).toEqual(keys(locale === en ? uk : en).sort());
  });

  it('has exactly the experience entries the app shows', () => {
    expect(Object.keys(locale.experience.entries).sort()).toEqual(experienceData.map((e) => e.id).sort());
  });

  it('names every skill category', () => {
    expect(Object.keys(locale.skills.categories).sort()).toEqual([...skillCategories].sort());
  });
});
