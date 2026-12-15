export const profile = {
  name: 'le_killeur338',
  introduction: '',
  contact: '',
};

type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role?: string;
  contribution?: string;
  robloxUrl?: string;
  image?: { src: string; alt: string };
  video?: { src: string; captions?: string };
  accent: 'blue' | 'lime' | 'pink';
  example?: boolean;
};

// Les fiches ci-dessous servent d'exemples. Remplace-les par tes projets.
export const projects: Project[] = [
  {
    slug: 'systeme-de-jeu',
    title: 'Système de jeu',
    category: 'Scripting · Luau',
    summary: 'Une fiche pour présenter une mécanique ou un système en action.',
    accent: 'blue',
    example: true,
  },
  {
    slug: 'environnement',
    title: 'Environnement',
    category: 'Building · Level design',
    summary: 'Une fiche pour montrer une map et les détails de sa construction.',
    accent: 'lime',
    example: true,
  },
  {
    slug: 'interface-en-jeu',
    title: 'Interface en jeu',
    category: 'UI · UX',
    summary: 'Une fiche pour montrer une interface et la façon dont on l’utilise.',
    accent: 'pink',
    example: true,
  },
];

export const path = (relativePath = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${relativePath}`;

export const mediaPath = (source: string) =>
  source.startsWith('https://') ? source : path(source.replace(/^\//, ''));
