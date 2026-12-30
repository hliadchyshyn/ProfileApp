import type { IconName } from '../components/Icon';

export type QuestRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface ExperienceEntry {
  id: string;
  rarity: QuestRarity;
  techStack: string[];
  icon: IconName;
}

export const experienceData: ExperienceEntry[] = [
  {
    id: 'nda',
    rarity: 'legendary',
    techStack: [],
    icon: 'lock',
  },
  {
    id: 'b2bsoft',
    rarity: 'legendary',
    techStack: ['React', 'TypeScript', 'C#', '.NET', 'MSSQL'],
    icon: 'swords',
  },
  {
    id: 'b2bsoft_early',
    rarity: 'epic',
    techStack: ['React', 'HTML', 'CSS', 'Figma'],
    icon: 'shield',
  },
  {
    id: 'wirex',
    rarity: 'epic',
    techStack: ['BPMN', 'REST API', 'UML'],
    icon: 'card',
  },
  {
    id: 'nullgravity',
    rarity: 'rare',
    techStack: ['REST API', 'JSON', 'Postman', 'UML'],
    icon: 'map',
  },
  {
    id: 'banza',
    rarity: 'rare',
    techStack: ['CRM', 'BPM', 'Axure', 'Figma', 'SQL'],
    icon: 'wrench',
  },
  {
    id: 'teamsoft',
    rarity: 'uncommon',
    techStack: ['SQL', 'QlikView', 'BI'],
    icon: 'chart',
  },
  {
    id: 'oschadbank',
    rarity: 'common',
    techStack: ['Management', 'Banking', 'Training'],
    icon: 'bank',
  },
];
