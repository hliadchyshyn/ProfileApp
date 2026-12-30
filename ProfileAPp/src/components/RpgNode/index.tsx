import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ExperienceEntry } from '../../data/experience';
import Icon from '../Icon';
import s from './styles.module.scss';

interface Props {
  entry: ExperienceEntry;
  index: number;
}

export default function RpgNode({ entry, index }: Props) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const side = index % 2 === 0 ? 'left' : 'right';

  const quests = t(`experience.entries.${entry.id}.quests`, { returnObjects: true }) as string[];
  const hasQuests = Array.isArray(quests) && quests.length > 0;
  const company = t(`experience.entries.${entry.id}.company`);
  const role = t(`experience.entries.${entry.id}.role`);
  const duration = t(`experience.entries.${entry.id}.duration`);

  return (
    <div className={`${s.node} ${s[side]}`} data-rarity={entry.rarity}>
      <div className={s.orb}>
        <Icon name={entry.icon} />
      </div>

      <div
        className={`${s.card} ${!hasQuests ? s.static : ''}`}
        onClick={hasQuests ? () => setExpanded(!expanded) : undefined}
      >
        {company !== role && <p className={s.company}>{company}</p>}
        <h3 className={s.role}>{role}</h3>
        <div className={s.period}>
          <span>{t(`experience.entries.${entry.id}.period`)}</span>
          {duration && <span>{duration}</span>}
          <span>{t(`experience.entries.${entry.id}.location`)}</span>
        </div>

        {entry.techStack.length > 0 && (
          <div className={s.techStack}>
            {entry.techStack.map((tech) => (
              <span key={tech} className={s.tech}>
                {tech}
              </span>
            ))}
          </div>
        )}

        {expanded && hasQuests && (
          <ul className={s.quests}>
            {quests.map((quest, i) => (
              <li key={i}>{quest}</li>
            ))}
          </ul>
        )}

        {hasQuests && (
          <button className={s.expandHint} aria-expanded={expanded}>
            {t(expanded ? 'experience.hideDetails' : 'experience.showDetails')}
            <Icon name="chevron" size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
