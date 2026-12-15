type Demo = {
  slug: string;
  title: string;
  description: string;
  portrait?: boolean;
};

export const demos: Demo[] = [
  {
    slug: 'prototype-tir',
    title: 'Prototype de tir',
    description: 'Test en jeu du passage en vue subjective, du rechargement et de l’indicateur de munitions.',
  },
  {
    slug: 'index-battle-pass-en-jeu',
    title: 'Index et Battle Pass en jeu',
    description: 'Parcours de plusieurs écrans : index paginé, Battle Pass, attente d’un duel et sélection.',
  },
  {
    slug: 'inventaire-de-cartes',
    title: 'Inventaire de cartes',
    description: 'Aperçu du chargement, des commandes en jeu et de la collection dans le panneau Deck Inventory.',
  },
  {
    slug: 'hud-format-vertical',
    title: 'HUD en format vertical',
    description: 'Aperçu en jeu des raccourcis latéraux et du compteur de monnaie dans un cadrage vertical.',
    portrait: true,
  },
  {
    slug: 'quickui-studio',
    title: 'QuickUi+ dans Studio',
    description: 'Navigation dans le plugin, avec un aperçu des outils Auto Script et Auto Scale.',
  },
  {
    slug: 'dialogue-pnj',
    title: 'Dialogue avec un PNJ',
    description: 'Une interaction de proximité ouvre une boîte de dialogue avec plusieurs réponses.',
  },
  {
    slug: 'systeme-vol',
    title: 'Prototype de vol',
    description: 'Essai de déplacement aérien avec des traînées visibles derrière le personnage.',
  },
  {
    slug: 'interface-lois',
    title: 'Interface de consultation des lois',
    description: 'Aperçu en jeu d’un panneau qui affiche une liste de lois et leurs descriptions.',
  },
  {
    slug: 'index-et-battle-pass',
    title: 'Index de cartes et Battle Pass',
    description: 'Une démo filmée qui passe d’un index paginé de cartes au panneau du Battle Pass.',
  },
  {
    slug: 'progression-en-jeu',
    title: 'Progression en jeu',
    description: 'Test en jeu avec une barre de progression, des déblocages et des effets visuels.',
  },
];

export type Artwork = {
  slug: string;
  title: string;
  alt: string;
};

export const tradeArtwork: Artwork = {
  slug: 'interface-echange',
  title: 'Interface d’échange',
  alt: 'Écran d’échange dans Roblox Studio avec inventaire, quatre emplacements par offre, état Waiting pour les deux joueurs et boutons Cancel et Confirm.',
};

export const artworkGroups: { id: string; title: string; items: Artwork[] }[] = [
  {
    id: 'quickui',
    title: 'QuickUi+',
    items: [
      { slug: 'quickui-identite', title: 'Illustration QuickUi+', alt: 'Croissant violet et signe plus au-dessus du lettrage QuickUi.' },
      { slug: 'quickui-logo-carre', title: 'Icône QuickUi+', alt: 'Icône carrée noire avec un croissant et un signe plus violets.' },
      { slug: 'quickui-preset-style', title: 'Preset Style', alt: 'Panneau d’application de styles avec options de couleur, de coins, de contour, de dégradé et de texte.' },
      { slug: 'quickui-auto-scale', title: 'Auto Scale', alt: 'Panneau vert avec réglages du point d’ancrage, des coins et des proportions.' },
      { slug: 'quickui-auto-tween', title: 'Auto Tween', alt: 'Panneau de sélection des animations de survol et de clic pour les boutons.' },
      { slug: 'quickui-vectoriel', title: 'Éditeur vectoriel', alt: 'Forme blanche sélectionnée avec des poignées et une liste de calques dans Roblox Studio.' },
      { slug: 'quickui-surfacegui', title: 'Conversion ScreenGui vers SurfaceGui', alt: 'Panneau de sélection d’une interface, d’une pièce et de sa face pour la conversion.' },
    ],
  },
  {
    id: 'visuels-de-jeu',
    title: 'Interfaces et visuels de jeu',
    items: [
      tradeArtwork,
      { slug: 'interface-rebirth', title: 'Interface Rebirth', alt: 'Panneau violet avec multiplicateurs, prérequis, barre de progression et boutons Rebirth et Skip.' },
      { slug: 'raccourcis-menu', title: 'Raccourcis de menu', alt: 'Six boutons illustrés pour Rebirth, Trade, Index, Quest, Codes et Settings.' },
      { slug: 'recompenses-et-admin', title: 'Récompenses et administration', alt: 'Deux panneaux pour les récompenses de temps de jeu et les actions d’administration.' },
      { slug: 'niveaux-et-rangs', title: 'Niveaux et rangs', alt: 'Trois emblèmes violets pour les niveaux 15, 16 et 17.' },
      { slug: 'movie-td', title: 'Movie TD', alt: 'Écran de chargement violet avec un clap de cinéma et un bouton Skip.' },
      { slug: 'menu-codes', title: 'Menu Codes', alt: 'Panneau sombre et rouge avec un champ de saisie de code.' },
      { slug: 'port-navire', title: 'Port et navire', alt: 'Voilier amarré devant un port fortifié, sur une mer turquoise.' },
      { slug: 'coffre-x2', title: 'Coffre ×2', alt: 'Coffre rempli de pièces d’or avec un multiplicateur sur fond violet.' },
      { slug: 'icone-x2-exp', title: 'Icône ×2 EXP', alt: 'Livre de magie et épée sur un médaillon violet portant la mention ×2 EXP.' },
      { slug: 'icone-navire', title: 'Icône de navire', alt: 'Voilier doré accompagné d’un éclair et d’un signe plus.' },
    ],
  },
  {
    id: 'illustrations',
    title: 'Illustrations',
    items: [
      { slug: 'hibou-vert', title: 'Hibou vert', alt: 'Hibou vert musclé devant une flamme jaune.' },
      { slug: 'profil-flammes', title: 'Profil et flammes', alt: 'Personnage aux cheveux bleus de profil sur un fond rouge et jaune.' },
      { slug: 'portrait-chapeau', title: 'Portrait au chapeau', alt: 'Personnage barbu stylisé portant un chapeau sombre.' },
      { slug: 'clown-yoyos', title: 'Clown aux yoyos', alt: 'Clown aux cheveux verts et au costume rayé tenant deux yoyos.' },
      { slug: 'iron-sam-en-vol', title: 'Iron Sam en vol', alt: 'Personnage en armure rouge et or entouré de traînées bleues.' },
      { slug: 'planche-iron-sam', title: 'Planche Iron Sam', alt: 'Vues de face, de dos et de profil d’une armure rouge et or.' },
      { slug: 'portrait-bonnet', title: 'Portrait au bonnet', alt: 'Portrait numérique d’un homme au bonnet noir.' },
      { slug: 'spirale', title: 'Spirale', alt: 'Personnage au milieu de grandes spirales bleues, roses et vertes.' },
      { slug: 'creature-vegetale', title: 'Créature végétale', alt: 'Créature au masque jaune et aux épaules couvertes de feuilles.' },
      { slug: 'epeiste', title: 'Épéiste', alt: 'Personnage de dos en capuche violette portant plusieurs sabres.' },
      { slug: 'robot-etoile', title: 'Robot à l’étoile', alt: 'Robot rouge et bleu avec une étoile dorée sur sa visière.' },
      { slug: 'portrait-masque', title: 'Portrait masqué', alt: 'Personnage en veste sombre portant un masque bleu à motifs blancs.' },
      { slug: 'crane-rouge', title: 'Crâne rouge', alt: 'Composition superposant un crâne rouge et un bâtiment dessiné au trait.' },
    ],
  },
];
