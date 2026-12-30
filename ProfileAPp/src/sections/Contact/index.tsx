import { useTranslation } from 'react-i18next';
import { profile } from '../../data/profile';
import SectionWrapper from '../../components/SectionWrapper';
import Icon from '../../components/Icon';
import s from './styles.module.scss';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="contact">
      <div className={s.wrapper}>
        <h2 className={s.heading}>{t('contact.heading')}</h2>
        <p className={s.subtitle}>{t('contact.subtitle')}</p>

        <div className={s.links}>
          <a href={`mailto:${profile.email}`} className={s.link}>
            <Icon name="mail" />
            <span>{t('contact.email')}</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={s.link}>
            <Icon name="linkedin" />
            <span>{t('contact.linkedin')}</span>
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={s.link}>
            <Icon name="github" />
            <span>{t('contact.github')}</span>
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
