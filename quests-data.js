/* Catalogue des quêtes — identifiants et ordre des objectifs conservés. */
window.DDV_QUESTS = [
  {
    "id": "story-welcome-to-dreamlight-valley",
    "name": "Bienvenue à Dreamlight Valley",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Faire connaissance avec Merlin"
    ],
    "requires": []
  },
  {
    "id": "story-the-royal-tools",
    "name": "Les Outils Royaux",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Trouver la pioche",
      "Trouver la pelle",
      "Trouver l’arrosoir",
      "Trouver la canne à pêche",
      "Parler à Merlin"
    ],
    "requires": [
      "Bienvenue à Dreamlight Valley"
    ]
  },
  {
    "id": "story-the-dream-castle",
    "name": "Le Château des rêves",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Terminer la quête Les Outils Royaux",
      "Réunir 2 000 Dreamlight",
      "Parler à Merlin",
      "Ouvrir l’accès au Château des rêves"
    ],
    "requires": [
      "Les Outils Royaux"
    ]
  },
  {
    "id": "daily-remy-kitchen-problem",
    "name": "Bon appétit ! : Un problème dans la cuisine",
    "category": "Quêtes quotidiennes",
    "world": "Vallée",
    "villager": "Rémy",
    "steps": [
      "Collecter 2 brochets",
      "Collecter 2 baudroies",
      "Collecter 2 espadons"
    ],
    "quantities": [
      2,
      2,
      2
    ],
    "resources": [
      "Brochet",
      "Baudroie",
      "Espadon"
    ],
    "requires": [],
    "unknown": true,
    "recurring": true,
    "preview": true
  },
  {
    "id": "friendship-snow-white-next-level7",
    "name": "Quête de Blanche-Neige (niveau 7)",
    "category": "Quêtes amitié",
    "world": "Montagnes de Florespérance",
    "villager": "Blanche-Neige",
    "steps": [],
    "requires": [],
    "level": 7,
    "characters": [
      "Blanche-Neige",
      "WALL-E",
      "Olaf",
      "Dingo",
      "Cruella"
    ],
    "manual": [
      "Progresser avec Cruella"
    ],
    "unknown": true,
    "preview": true
  },
  {
    "id": "story-friendship-is-everything",
    "name": "L’amitié avant tout",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "requires": [
      "Les Outils Royaux",
      "Le Château des rêves"
    ],
    "steps": [
      "Suivre Merlin au pilier de la Prairie tranquille",
      "Discuter avec Merlin",
      "Atteindre le niveau 5 avec trois villageois",
      "Reparler à Merlin",
      "Revenir au pilier",
      "Récupérer l’orbe de l’amitié",
      "Installer l’orbe dans le pilier",
      "Examiner le puits de la Prairie tranquille",
      "Discuter du puits avec Merlin",
      "Ouvrir un nouveau biome",
      "Retrouver Merlin"
    ],
    "quantities": [
      null,
      null,
      3
    ],
    "description": "Rétablir le pilier de l’amitié et lever la malédiction du puits.",
    "rewards": [
      "500 points d’amitié",
      "500 Dreamlight"
    ]
  },
  {
    "id": "friendship-merlin-a-new-enchantment",
    "name": "Un nouvel enchantement",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "level": 2,
    "characters": [
      "Merlin",
      "Picsou"
    ],
    "manual": [
      "Avoir suffisamment progressé avec Picsou (seuil exact non documenté)"
    ],
    "requires": [],
    "steps": [
      "Réunir 10 éclats de rêve",
      "Remettre les éclats à Merlin",
      "Fabriquer du Dreamlight avec les éclats",
      "Retrouver Merlin",
      "Réunir 4 pissenlits",
      "Réunir 4 marguerites blanches",
      "Réunir 6 pommes",
      "Réunir 6 bananes",
      "Donner les plantes et fruits à Merlin",
      "Suivre Merlin vers les champignons près du Bayou de la Confiance",
      "Tester l’arrosoir enchanté sur les champignons",
      "Reparler à Merlin"
    ],
    "quantities": [
      10,
      null,
      null,
      null,
      4,
      4,
      6,
      6
    ],
    "resources": [
      "Éclat de rêve",
      null,
      null,
      null,
      "Pissenlit",
      "Marguerite blanche",
      "Pomme",
      "Banane"
    ],
    "description": "Aider Merlin à étudier les plantes de la vallée et à tester une amélioration temporaire de l’arrosoir.",
    "rewards": [
      "180 points d’amitié"
    ]
  },
  {
    "id": "friendship-merlin-lesson-frustration",
    "name": "Une leçon de frustration",
    "level": 4,
    "steps": [
      "Parler à Merlin",
      "Préparer un plat de deux étoiles ou plus",
      "Offrir le plat à Merlin"
    ],
    "requires": [
      "Un nouvel enchantement"
    ],
    "manual": [
      "Débloquer la Plage enchantée"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin"
    ],
    "unknown": false
  },
  {
    "id": "friendship-merlin-crystal-mystery",
    "name": "Mystère du cristal",
    "level": 6,
    "steps": [
      "Explorer la Forêt du courage avec Merlin",
      "Ramasser le fragment mystérieux près de l’ancien portail",
      "Montrer le fragment à Merlin",
      "Collecter 5 éclats nocturnes",
      "Retourner auprès de Merlin",
      "Fabriquer un éclat nocturne purifié",
      "Montrer le résultat à Merlin",
      "Offrir l’éclat à un villageois"
    ],
    "requires": [
      "Une leçon de frustration"
    ],
    "manual": [
      "Débloquer la Forêt du courage",
      "Terminer Perdu dans le bosquet ténébreux (Kristoff)"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "quantities": [
      null,
      null,
      null,
      5,
      null,
      1,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      "Éclat nocturne",
      null,
      "Éclat nocturne purifié",
      null,
      null
    ]
  },
  {
    "id": "friendship-merlin-dark-experiment",
    "name": "Une expérience ténébreuse",
    "level": 8,
    "steps": [
      "Collecter 10 champignons",
      "Collecter 5 émeraudes",
      "Fabriquer 3 éclats nocturnes purifiés",
      "Remettre les ingrédients à Merlin",
      "Arroser 3 petits groupes de champignons",
      "Parler à Merlin"
    ],
    "requires": [
      "Mystère du cristal"
    ],
    "manual": [
      "Débloquer le Bayou de la Confiance"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "quantities": [
      10,
      5,
      3,
      null,
      3,
      null
    ],
    "resources": [
      "Champignon",
      "Émeraude",
      "Éclat nocturne purifié",
      null,
      null,
      null
    ],
    "rewards": [
      "Amélioration de l’arrosoir : petits champignons",
      "720 points d’amitié"
    ]
  },
  {
    "id": "friendship-merlin-final-trial",
    "name": "L’épreuve finale",
    "level": 10,
    "steps": [
      "Fabriquer 5 éclats nocturnes purifiés",
      "Les faire réduire en poudre par WALL-E",
      "Retrouver Merlin",
      "Récupérer de l’eau au pied de la cascade du Bayou de la Confiance",
      "Planter et arroser la graine de glace puis récolter le cœur de glace",
      "Réunir 15 champignons",
      "Fabriquer le baume d’amélioration de l’arrosoir royal",
      "Donner le baume à Merlin",
      "Arroser un grand groupe de champignons",
      "Parler à Merlin"
    ],
    "requires": [
      "Une expérience ténébreuse"
    ],
    "manual": [],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin",
      "WALL-E"
    ],
    "unknown": false,
    "quantities": [
      5,
      null,
      null,
      null,
      null,
      15,
      null,
      null,
      null,
      null
    ],
    "resources": [
      "Éclat nocturne purifié",
      null,
      null,
      null,
      null,
      "Champignon",
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "Amélioration de l’arrosoir : grands champignons",
      "Chapeau de sorcier de Merlin"
    ]
  },
  {
    "id": "friendship-merlin-secrets-schemes",
    "name": "Secrets et plans",
    "level": null,
    "steps": [
      "Ramasser les notes de Merlin près de l’étang au nord du Bayou",
      "Remettre les notes à Merlin",
      "Attendre le lendemain",
      "Observer Ursula et Mère Gothel au Bayou",
      "Interroger Ursula",
      "Faire un rapport à Merlin"
    ],
    "requires": [],
    "manual": [
      "Avoir trouvé les notes de Merlin"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin",
      "Ursula",
      "Mère Gothel"
    ],
    "unknown": true
  },
  {
    "id": "friendship-merlin-timeless-treasures",
    "name": "Projet du village : Des trésors intemporels",
    "level": null,
    "steps": [
      "Discuter du sablier royal avec Merlin",
      "Installer la table de courbage temporel sur l’île",
      "Fabriquer un meuble avec la table",
      "Retourner voir Merlin"
    ],
    "requires": [],
    "manual": [
      "Avoir obtenu le sablier royal"
    ],
    "world": "Île de l’éternité",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "rewards": [
      "Table de courbage temporel",
      "Brume (quantité à vérifier)"
    ]
  },
  {
    "id": "friendship-merlin-timeless-trash",
    "name": "Projet du village : Des déchets intemporels",
    "level": null,
    "steps": [
      "Examiner les débris et parler à Merlin",
      "Fabriquer et utiliser la potion de pelle pour petits gravats",
      "Fabriquer et utiliser la potion de pioche pour petites stalagmites de verre",
      "Fabriquer et utiliser la potion d’arrosoir pour plantes maléfiques",
      "Retrouver Merlin"
    ],
    "requires": [
      "Projet du village : Des trésors intemporels"
    ],
    "manual": [],
    "world": "Île de l’éternité",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "rewards": [
      "Améliorations des outils pour les petits débris"
    ]
  },
  {
    "id": "friendship-merlin-timeless-tools",
    "name": "Projet du village : Des outils intemporels",
    "level": null,
    "steps": [
      "Parler à Merlin",
      "Fabriquer et utiliser la potion de sablier pour grands tourbillons",
      "Fabriquer et utiliser la potion de pioche pour grands rochers de cuivre",
      "Fabriquer et utiliser la potion de pelle pour grands gravats",
      "Fabriquer et utiliser la potion de pioche pour grandes stalagmites de verre",
      "Fabriquer et utiliser la potion d’arrosoir pour grandes plantes maléfiques",
      "Retrouver Merlin"
    ],
    "requires": [
      "Projet du village : Des déchets intemporels"
    ],
    "manual": [
      "Avoir amélioré le sablier royal au moins une fois"
    ],
    "world": "Île de l’éternité",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "rewards": [
      "Brume (quantité à vérifier)"
    ]
  },
  {
    "id": "story-merlin-with-great-power",
    "name": "Avec de grands pouvoirs",
    "level": null,
    "steps": [
      "Explorer la grotte maudite de la Plage enchantée",
      "Obtenir la clé de cristal auprès d’Ursula",
      "Ouvrir la grotte mystique",
      "Placer un grenat sur la statue rouge",
      "Placer une aigue-marine sur la statue bleue",
      "Placer un péridot sur la statue verte",
      "Planter une graine de carotte",
      "Planter une graine de blé",
      "Planter une graine de tomate",
      "Arroser et attendre la pousse des trois plants",
      "Récolter les légumes et cuisiner les pâtes végétariennes",
      "Manger le plat",
      "Pêcher l’orbe du pouvoir",
      "Replacer l’orbe dans son pilier"
    ],
    "requires": [
      "L’amitié avant tout"
    ],
    "manual": [
      "Débloquer la Plage enchantée"
    ],
    "world": "Vallée",
    "category": "Quêtes histoires",
    "villager": "Merlin",
    "characters": [
      "Merlin"
    ],
    "unknown": true,
    "quantities": [
      null,
      null,
      null,
      1,
      1,
      1,
      1,
      1,
      1,
      null,
      null,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      "Grenat",
      "Aigue-marine",
      "Péridot",
      "Graine de carotte",
      "Graine de blé",
      "Graine de tomate",
      null,
      null,
      null,
      null,
      null
    ]
  },
  {
    "id": "friendship-merlin-golden-doorknob",
    "name": "La poignée de porte dorée",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Ramasser la poignée dorée",
      "Montrer la poignée à Merlin",
      "Prendre des photos avec trois villageois différents",
      "Offrir leur cadeau favori à deux villageois",
      "Avoir une discussion quotidienne avec deux villageois",
      "Revoir Merlin",
      "Réunir 500 Dreamlight",
      "Placer Mini-Casita dans la Vallée"
    ],
    "requires": [],
    "manual": [
      "Avoir trouvé la poignée dorée"
    ],
    "characters": [
      "Merlin"
    ],
    "unknown": true,
    "quantities": [
      null,
      null,
      3,
      2,
      2,
      null,
      500
    ],
    "rewards": [
      "Déblocage de Mirabel et de Mini-Casita"
    ]
  },
  {
    "id": "friendship-merlin-something-comes-a-knocking",
    "name": "Quelque chose vient frapper",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Trouver une poupée russe",
      "Interroger Merlin",
      "Rassembler les quatre poupées russes",
      "Repérer l’arbre marqué d’une citrouille dans les Terres oubliées",
      "Déposer les quatre poupées dans l’arbre",
      "Accueillir Jack Skellington",
      "Installer sa maison (5 000 pièces étoile)",
      "Parler à Jack"
    ],
    "requires": [],
    "manual": [
      "Avoir trouvé une poupée russe",
      "Accéder aux Terres oubliées"
    ],
    "characters": [
      "Merlin"
    ],
    "unknown": true,
    "quantities": [
      null,
      null,
      4,
      null,
      4,
      null,
      5000
    ],
    "rewards": [
      "Déblocage de Jack Skellington"
    ]
  },
  {
    "id": "friendship-merlin-between-a-skull-rock-and-a-hard-place",
    "name": "Entre le Rocher du Crâne et l’enclume",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Récupérer l’orbe de l’Unité au Château ténébreux",
      "Placer l’orbe dans le pilier de l’île du Crâne",
      "Disposer les sept piliers sur leurs symboles : Amitié, Confiance, Soin, Souvenir, Amour, Courage, Pouvoir",
      "Faire le point avec Merlin"
    ],
    "requires": [],
    "manual": [
      "Avoir accès au Château ténébreux et récupéré l’orbe de l’Unité"
    ],
    "characters": [
      "Merlin"
    ],
    "unknown": true,
    "quantities": [
      null,
      null,
      7
    ]
  },
  {
    "id": "friendship-merlin-creepy-crawly-mystery",
    "name": "Un mystère grouillant et effrayant",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Apporter un hanneton nocturne à Merlin",
      "Recruter Timon et Pumbaa",
      "Retrouver les trois personnages dans la bibliothèque",
      "Élaborer un plan avec Timon et Pumbaa"
    ],
    "requires": [],
    "manual": [
      "Timon — niveau 9",
      "Pumbaa — niveau 10",
      "Avoir terminé leurs quêtes de niveau 7, dont Terre à terre"
    ],
    "characters": [
      "Merlin",
      "Timon",
      "Pumbaa"
    ],
    "unknown": true,
    "rewards": [
      "Accès à L’infestation, partie 1"
    ]
  },
  {
    "id": "friendship-merlin-end-of-the-infestation",
    "name": "La fin de l’infestation",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Retrouver Merlin dans sa bibliothèque",
      "Réunir 32 hannetons nocturnes",
      "Réunir 14 méga hannetons nocturnes",
      "Réunir une reine des hannetons nocturnes",
      "Remettre les insectes à Merlin",
      "Installer le buffet de hannetons neutralisés",
      "Prendre une photo",
      "Parler à Timon et Pumbaa"
    ],
    "requires": [
      "Un mystère grouillant et effrayant"
    ],
    "manual": [
      "Avoir terminé les quêtes de l’infestation de Timon et Pumbaa"
    ],
    "characters": [
      "Merlin",
      "Timon",
      "Pumbaa"
    ],
    "unknown": true,
    "quantities": [
      null,
      32,
      14,
      1
    ],
    "resources": [
      null,
      "Hanneton nocturne",
      "Méga hanneton nocturne",
      "Reine des hannetons nocturnes"
    ],
    "rewards": [
      "Récompenses de niveau 10 de Timon et Pumbaa"
    ]
  },
  {
    "id": "friendship-merlin-flying-festival",
    "name": "Le Festival volant !",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Parler à Merlin",
      "Le suivre jusqu’au portail du Festival volant",
      "Parler à Merlin près du portail ou entrer dans le portail"
    ],
    "requires": [],
    "manual": [
      "Un Festival volant saisonnier est actif"
    ],
    "characters": [
      "Merlin"
    ],
    "unknown": true
  },
  {
    "id": "friendship-merlin-tangled-thread",
    "name": "Un tissu emmêlé",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Présenter à Merlin la lettre du Tisserand des royaumes ou le fil de Dreamlight",
      "Chercher la porte fissurée au rez-de-chaussée du Château des rêves",
      "Photographier la porte",
      "Montrer la photo à Merlin"
    ],
    "requires": [],
    "manual": [
      "Avoir terminé Le retour d’un raton laveur (Pocahontas) OU Une vraie pagaille divine (royaume d’Hercule)"
    ],
    "characters": [
      "Merlin"
    ],
    "unknown": true
  },
  {
    "id": "story-merlin-making-miracles",
    "name": "Faire des miracles",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Parler à Merlin après la quête de Scar",
      "Recevoir les potions d’amélioration temporaire des outils"
    ],
    "requires": [],
    "manual": [
      "Avoir terminé Nature et soin (Scar)"
    ],
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "rewards": [
      "Appât de pêche miraculeux",
      "Cirage pour pioche miraculeux",
      "Élixir de croissance miraculeux",
      "Vernis de pelle miraculeux"
    ]
  },
  {
    "id": "story-merlin-islands-in-the-sky",
    "name": "Des îles dans le ciel",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Lire le courrier de Merlin",
      "Parler à Merlin",
      "Utiliser un puits à vœux pour rejoindre l’île volante de l’Esplanade",
      "Déplacer la bibliothèque de Dreamlight sur l’île",
      "Décorer l’île avec cinq meubles",
      "Retourner voir Merlin"
    ],
    "requires": [],
    "manual": [
      "Avoir reçu le courrier de Merlin"
    ],
    "characters": [
      "Merlin"
    ],
    "unknown": true,
    "quantities": [
      null,
      null,
      null,
      null,
      5
    ]
  }
];
