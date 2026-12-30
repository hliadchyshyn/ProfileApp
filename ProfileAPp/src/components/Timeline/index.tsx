import { useState, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import s from './styles.module.scss';

// Career data — months offset from March 2013
const TOTAL_MONTHS = 156; // Mar 2013 → Feb 2026

interface TEntry {
  id: string;
  roleShort: string;
  months: number;
  startMonth: number;
  rarity: string;
}

const entries: TEntry[] = [
  { id: 'oschadbank',    roleShort: 'Head of Lending', startMonth: 0,   months: 29, rarity: 'common' },
  { id: 'teamsoft',      roleShort: 'System Analyst',  startMonth: 29,  months: 9,  rarity: 'uncommon' },
  { id: 'banza',         roleShort: 'CRM Dev / SA',    startMonth: 38,  months: 22, rarity: 'rare' },
  { id: 'nullgravity',   roleShort: 'Senior SA',       startMonth: 60,  months: 8,  rarity: 'rare' },
  { id: 'wirex',         roleShort: 'Senior SA',       startMonth: 68,  months: 5,  rarity: 'epic' },
  { id: 'b2bsoft_early', roleShort: 'UX BA',           startMonth: 73,  months: 11, rarity: 'epic' },
  { id: 'b2bsoft',       roleShort: 'Fullstack Dev',   startMonth: 84,  months: 51, rarity: 'legendary' },
  { id: 'nda',           roleShort: 'NDA',             startMonth: 135, months: 21, rarity: 'legendary' },
];

const YEAR_MARKS = [2013, 2015, 2017, 2019, 2021, 2023, 2025];
const BASE_YEAR = 2013;
const BASE_MONTH = 3;

function yearToOffset(year: number): number {
  return (year - BASE_YEAR) * 12 - BASE_MONTH + 1;
}

export default function Timeline() {
  const { t } = useTranslation();
  const [activeEntry, setActiveEntry] = useState<TEntry | null>(null);

  const entryText = (e: TEntry, field: 'role' | 'company' | 'duration') =>
    t(`experience.entries.${e.id}.${field}`);

  // Set drops the company when it repeats the role (NDA)
  const entryFacts = (e: TEntry) =>
    [...new Set([entryText(e, 'role'), entryText(e, 'company'), entryText(e, 'duration')])].filter(Boolean);

  const [activeRole, ...activeMeta] = activeEntry ? entryFacts(activeEntry) : [];

  return (
    <div className={s.root}>
      <div className={s.wrapper}>
        {/* Label pins */}
        <div className={s.labelsRow} aria-hidden="true">
          {entries.map((e, i) => {
            const leftPct  = (e.startMonth / TOTAL_MONTHS) * 100;
            const widthPct = (e.months / TOTAL_MONTHS) * 100;
            const isNarrow = widthPct < 6;
            return (
              <div
                key={e.id}
                className={`${s.labelPin} ${i % 2 === 0 ? s.pinHigh : s.pinLow} ${isNarrow ? s.pinNarrow : ''}`}
                style={{ left: `${leftPct + widthPct / 2}%` }}
              >
                <span className={s.pinText}>{isNarrow ? entryText(e, 'company') : e.roleShort}</span>
                <span className={s.pinLine} />
              </div>
            );
          })}
        </div>

        <div className={s.trackWrap}>
          {activeEntry && (
            <div
              className={s.tooltip}
              role="tooltip"
              style={{ '--x': `${((activeEntry.startMonth + activeEntry.months / 2) / TOTAL_MONTHS) * 100}%` } as CSSProperties}
            >
              <span className={s.tooltipRole}>{activeRole}</span>
              {activeMeta.length > 0 && (
                <span className={s.tooltipMeta}>
                  {activeMeta.map((fact) => (
                    <span key={fact}>{fact}</span>
                  ))}
                </span>
              )}
            </div>
          )}

          {/* Segmented track */}
          <div className={s.track} role="list">
            {entries.map((e) => (
              <div
                key={e.id}
                role="listitem"
                aria-label={entryFacts(e).join(', ')}
                className={`${s.segment} ${s[`r_${e.rarity}`]} ${activeEntry === e ? s.segmentActive : ''}`}
                style={{ width: `${(e.months / TOTAL_MONTHS) * 100}%` }}
                onMouseEnter={() => setActiveEntry(e)}
                onMouseLeave={() => setActiveEntry(null)}
                onClick={() => setActiveEntry(e)}
              >
                <span className={s.segLabel}>{entryText(e, 'company')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Year axis */}
        <div className={s.axis} aria-hidden="true">
          {YEAR_MARKS.map((y) => (
            <div
              key={y}
              className={s.yearMark}
              style={{ left: `${(yearToOffset(y) / TOTAL_MONTHS) * 100}%` }}
            >
              {y}
            </div>
          ))}
          <div className={s.yearMark} style={{ left: '100%', transform: 'translateX(-100%)' }}>
            {t('timeline.present', 'Now')}
          </div>
        </div>
      </div>
    </div>
  );
}
