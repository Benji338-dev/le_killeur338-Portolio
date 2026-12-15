type Demo = {
  slug: string;
  title: string;
  description: string;
  portrait?: boolean;
};

export const demos: Demo[] = [
  {
    slug: 'prototype-tir',
    title: 'Shooting Prototype',
    description: 'A gameplay test of first-person aiming, reloading, and the ammo counter.',
  },
  {
    slug: 'index-battle-pass-en-jeu',
    title: 'In-Game Index and Battle Pass',
    description: 'A walkthrough of the paginated index, Battle Pass, duel waiting screen, and selection screen.',
  },
  {
    slug: 'inventaire-de-cartes',
    title: 'Card Inventory',
    description: 'A look at the loading screen, in-game controls, and card collection in the Deck Inventory panel.',
  },
  {
    slug: 'hud-format-vertical',
    title: 'HUD in Portrait Format',
    description: 'A portrait gameplay clip showing the side shortcuts and currency counter.',
    portrait: true,
  },
  {
    slug: 'quickui-studio',
    title: 'QuickUi+ in Studio',
    description: 'A walkthrough of the plugin, including the Auto Script and Auto Scale tools.',
  },
  {
    slug: 'dialogue-pnj',
    title: 'NPC Dialogue',
    description: 'Interacting with a nearby NPC opens a dialogue box with a choice of responses.',
  },
  {
    slug: 'systeme-vol',
    title: 'Flight Prototype',
    description: 'A flight test with visible trails behind the character.',
  },
  {
    slug: 'interface-lois',
    title: 'In-Game Law Browser',
    description: 'An in-game panel that lists laws and their descriptions.',
  },
  {
    slug: 'index-et-battle-pass',
    title: 'Card Index and Battle Pass',
    description: 'A recorded walkthrough that switches from a paginated card index to the Battle Pass panel.',
  },
  {
    slug: 'progression-en-jeu',
    title: 'In-Game Progression',
    description: 'A gameplay test showing a progress bar, unlocks, and visual effects.',
  },
];

export type Artwork = {
  slug: string;
  title: string;
  alt: string;
};

export const tradeArtwork: Artwork = {
  slug: 'interface-echange',
  title: 'Trade Interface',
  alt: 'Roblox Studio trade screen with an inventory, four slots per offer, a Waiting status for both players, and Cancel and Confirm buttons.',
};

export const artworkGroups: { id: string; title: string; items: Artwork[] }[] = [
  {
    id: 'quickui',
    title: 'QuickUi+',
    items: [
      { slug: 'quickui-identite', title: 'QuickUi+ Artwork', alt: 'A purple crescent and plus sign above the QuickUi wordmark.' },
      { slug: 'quickui-logo-carre', title: 'QuickUi+ Icon', alt: 'A black square icon with a purple crescent and plus sign.' },
      { slug: 'quickui-preset-style', title: 'Preset Style', alt: 'A style panel with controls for colors, corners, outlines, gradients, and text.' },
      { slug: 'quickui-auto-scale', title: 'Auto Scale', alt: 'A green panel with controls for the anchor point, corners, and aspect ratio.' },
      { slug: 'quickui-auto-tween', title: 'Auto Tween', alt: 'A panel for selecting button hover and click animations.' },
      { slug: 'quickui-vectoriel', title: 'Vector Editor', alt: 'A selected white shape with editing handles and a layer list in Roblox Studio.' },
      { slug: 'quickui-surfacegui', title: 'ScreenGui to SurfaceGui Converter', alt: 'A panel for selecting the interface, target part, and face for conversion.' },
    ],
  },
  {
    id: 'visuels-de-jeu',
    title: 'Game UI and Artwork',
    items: [
      tradeArtwork,
      { slug: 'interface-rebirth', title: 'Rebirth Panel', alt: 'A purple panel with multipliers, requirements, a progress bar, and Rebirth and Skip buttons.' },
      { slug: 'raccourcis-menu', title: 'Menu Shortcuts', alt: 'Six illustrated buttons for Rebirth, Trade, Index, Quest, Codes, and Settings.' },
      { slug: 'recompenses-et-admin', title: 'Rewards and Admin Panels', alt: 'Two panels showing playtime rewards and admin actions.' },
      { slug: 'niveaux-et-rangs', title: 'Levels and Ranks', alt: 'Three purple badges for levels 15, 16, and 17.' },
      { slug: 'movie-td', title: 'Movie TD', alt: 'A purple loading screen with a film clapperboard and a Skip button.' },
      { slug: 'menu-codes', title: 'Codes Menu', alt: 'A dark red panel with a field for entering a code.' },
      { slug: 'port-navire', title: 'Harbor and Ship', alt: 'A sailing ship moored in front of a fortified harbor on turquoise water.' },
      { slug: 'coffre-x2', title: '×2 Treasure Chest', alt: 'A chest full of gold coins with a multiplier on a purple background.' },
      { slug: 'icone-x2-exp', title: '×2 EXP Icon', alt: 'A spellbook and sword on a purple medallion labeled ×2 EXP.' },
      { slug: 'icone-navire', title: 'Ship Icon', alt: 'A gold sailing ship with a lightning bolt and a plus sign.' },
    ],
  },
  {
    id: 'illustrations',
    title: 'Illustrations',
    items: [
      { slug: 'hibou-vert', title: 'Green Owl', alt: 'A muscular green owl in front of a yellow flame.' },
      { slug: 'profil-flammes', title: 'Profile with Flames', alt: 'A blue-haired character in profile against a red and yellow background.' },
      { slug: 'portrait-chapeau', title: 'Portrait with a Hat', alt: 'A stylized bearded character wearing a dark hat.' },
      { slug: 'clown-yoyos', title: 'Clown with Yo-Yos', alt: 'A green-haired clown in a striped costume holding two yo-yos.' },
      { slug: 'iron-sam-en-vol', title: 'Iron Sam in Flight', alt: 'A character in red and gold armor surrounded by blue trails.' },
      { slug: 'planche-iron-sam', title: 'Iron Sam Character Sheet', alt: 'Front, back, and side views of a red and gold suit of armor.' },
      { slug: 'portrait-bonnet', title: 'Portrait with a Beanie', alt: 'A digital portrait of a man wearing a black beanie.' },
      { slug: 'spirale', title: 'Spiral', alt: 'A character surrounded by large blue, pink, and green spirals.' },
      { slug: 'creature-vegetale', title: 'Plant Creature', alt: 'A creature with a yellow mask and leaf-covered shoulders.' },
      { slug: 'epeiste', title: 'Swordsman', alt: 'A character seen from behind in a purple hood, carrying several sabers.' },
      { slug: 'robot-etoile', title: 'Star Robot', alt: 'A red and blue robot with a gold star on its visor.' },
      { slug: 'portrait-masque', title: 'Masked Portrait', alt: 'A character in a dark jacket wearing a blue mask with white patterns.' },
      { slug: 'crane-rouge', title: 'Red Skull', alt: 'A red skull layered over a line drawing of a building.' },
    ],
  },
];
