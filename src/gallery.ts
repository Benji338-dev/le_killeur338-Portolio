export const demos = [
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
] as const;

export const artworkGroups = [
  {
    id: 'visuels-de-jeu',
    title: 'Interfaces et visuels de jeu',
    items: [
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
