import { tradeArtwork } from './gallery';

export const profile = {
  name: 'le_killeur338',
  introduction: 'Je crée des interfaces, des scripts et des plugins pour Roblox Studio.',
  contact: '',
  youtube: 'https://www.youtube.com/@Nebi_338',
};

type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role?: string;
  contribution?: string;
  robloxUrl?: string;
  storeUrl?: string;
  statsUrl?: string;
  youtubeId?: string;
  demoSlug?: string;
  artworkGroupId?: string;
  image?: { src: string; alt: string };
  video?: { src: string; captions?: string };
  accent: 'blue' | 'lime' | 'pink';
};

export const projects: Project[] = [
  {
    slug: 'quickui',
    title: 'QuickUi+',
    category: 'Plugin Roblox Studio · UI',
    summary: 'Un plugin pour créer, animer et redimensionner des interfaces dans Roblox Studio.',
    role: 'Création et publication du plugin sur le Creator Store.',
    contribution: 'QuickUi+ réunit un générateur de tweens pour les boutons et les textes, un animateur d’interfaces, un outil vectoriel et la mise à l’échelle automatique.',
    storeUrl: 'https://create.roblox.com/store/asset/70548097894276/Quickui',
    statsUrl: 'https://quickui-stats.lekilleur338.workers.dev/',
    youtubeId: 'gbvQhPKFvH4',
    demoSlug: 'quickui-studio',
    artworkGroupId: 'quickui',
    image: {
      src: 'media/galerie/quickui-identite-apercu.webp',
      alt: '',
    },
    accent: 'blue',
  },
  {
    slug: tradeArtwork.slug,
    title: tradeArtwork.title,
    category: 'Interface en jeu · Roblox Studio',
    summary: 'Un prototype de fenêtre d’échange avec inventaire, quatre emplacements par offre et un statut d’attente pour chaque joueur.',
    image: {
      src: `media/galerie/${tradeArtwork.slug}.webp`,
      alt: tradeArtwork.alt,
    },
    accent: 'pink',
  },
  {
    slug: 'panneau-parametres',
    title: 'Panneau de paramètres',
    category: 'Interface en jeu',
    summary: 'Une démonstration vidéo d’un panneau de paramètres pour Roblox.',
    youtubeId: 'YMPzfQdNkDE',
    accent: 'pink',
  },
  {
    slug: 'test-tycoon',
    title: 'Test de tycoon',
    category: 'Prototype Roblox',
    summary: 'Un aperçu en vidéo d’un test de tycoon dans Roblox.',
    youtubeId: '1B3oKr1wCK0',
    accent: 'lime',
  },
];

export const path = (relativePath = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${relativePath}`;

export const mediaPath = (source: string) =>
  source.startsWith('https://') ? source : path(source.replace(/^\//, ''));
