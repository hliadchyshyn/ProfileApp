import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '../Icon';
import s from './styles.module.scss';

export default function Portrait() {
  const { t } = useTranslation();
  const [showPhoto, setShowPhoto] = useState(false);

  return (
    <button
      className={s.portrait}
      onClick={() => setShowPhoto((v) => !v)}
      aria-pressed={showPhoto}
      aria-label={`${t('hero.name')}, ${t('hero.showPhoto')}`}
    >
      <img src="/avatar-pixel.png" alt="" className={s.pixel} width={300} height={342} />
      <img src="/avatar-photo.jpg" alt="" className={s.photo} width={300} height={342} />
      <span className={s.hint}>
        <Icon name="image" />
      </span>
    </button>
  );
}
