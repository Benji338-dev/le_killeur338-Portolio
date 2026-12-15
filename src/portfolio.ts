import { tradeArtwork } from './gallery';

export const profile = {
  name: 'le_killeur338',
  introduction: 'I build user interfaces, scripts, and plugins for Roblox Studio.',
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
    category: 'Roblox Studio plugin · UI',
    summary: 'A Roblox Studio plugin for building, animating, and resizing interfaces.',
    role: 'I built the plugin and published it on the Creator Store.',
    contribution: 'QuickUi+ includes a tween generator for buttons and text, a UI animator, a vector editor, and automatic scaling.',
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
    category: 'In-game UI · Roblox Studio',
    summary: 'A trade window prototype with an inventory, four slots per offer, and a waiting status for each player.',
    image: {
      src: `media/galerie/${tradeArtwork.slug}.webp`,
      alt: tradeArtwork.alt,
    },
    accent: 'pink',
  },
  {
    slug: 'panneau-parametres',
    title: 'Settings Panel',
    category: 'In-game UI',
    summary: 'A video demo of a settings panel for Roblox.',
    youtubeId: 'YMPzfQdNkDE',
    accent: 'pink',
  },
  {
    slug: 'test-tycoon',
    title: 'Tycoon Playtest',
    category: 'Roblox prototype',
    summary: 'A gameplay clip from a Roblox tycoon playtest.',
    youtubeId: '1B3oKr1wCK0',
    accent: 'lime',
  },
];

export const path = (relativePath = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${relativePath}`;

export const mediaPath = (source: string) =>
  source.startsWith('https://') ? source : path(source.replace(/^\//, ''));
