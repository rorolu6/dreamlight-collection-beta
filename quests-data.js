window.DDV_QUESTS = [
  {
    "id": "story-welcome-to-dreamlight-valley",
    "name": "Bienvenue à Dreamlight Valley",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Faire connaissance avec Merlin",
      "Essayer d’entrer dans la maison en retirant les épines nocturnes de la porte",
      "Entrer dans la maison",
      "Demander à Merlin ce qu’il faut faire",
      "Retirer les épines nocturnes à l’intérieur",
      "Examiner l’orbe lumineux",
      "Parler à Merlin du souvenir découvert"
    ],
    "requires": [],
    "description": "Découvrir la Vallée, retrouver sa maison et faire apparaître un premier souvenir.",
    "rewards": [
      "100 points d’amitié",
      "Paquet de bienvenue de Merlin (1 chaise solide, 5 pommes, 5 biscuits aux pépites de chocolat)"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
    ]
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
    ],
    "description": "La pioche est plantée dans un rocher de l’Esplanade ; la pelle et l’arrosoir se trouvent également sur l’Esplanade. La canne à pêche se trouve dans la Prairie tranquille.",
    "rewards": [
      "300 points d’amitié"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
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
      "Réunir 1 000 Dreamlight",
      "Parler à Merlin",
      "Ouvrir l’accès au Château des rêves",
      "Retrouver Merlin devant le Château des rêves et lui parler",
      "Suivre Merlin jusqu’au puits",
      "Accomplir trois missions Dreamlight",
      "Entrer dans le Château des rêves"
    ],
    "requires": [
      "Bienvenue à Dreamlight Valley"
    ],
    "quantities": [
      null,
      1000,
      null,
      null,
      null,
      null,
      3,
      null
    ],
    "description": "La quête est accessible après l’introduction ; la récupération des outils est un objectif de la quête, et non une condition de déclenchement. Les étapes complémentaires de rencontre et de suivi de Merlin précèdent l’ouverture du château.",
    "rewards": [
      "300 points d’amitié"
    ],
    "stepDependencies": {
      "0": [
        "story-the-royal-tools"
      ]
    },
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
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
    "preview": true,
    "stepIds": [
      "s1",
      "s2",
      "s3"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3"
    ]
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
    "preview": true,
    "stepIds": [],
    "legacyStepIds": []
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
      3,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "description": "Rétablir le pilier de l’amitié et lever la malédiction du puits.",
    "rewards": [
      "500 points d’amitié",
      "500 Dreamlight"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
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
      6,
      null,
      null,
      null,
      null
    ],
    "resources": [
      "Éclat de rêve",
      null,
      null,
      null,
      "Pissenlit",
      "Marguerite blanche",
      "Pomme",
      "Banane",
      null,
      null,
      null,
      null
    ],
    "description": "Aider Merlin à étudier les plantes de la vallée et à tester une amélioration temporaire de l’arrosoir.",
    "rewards": [
      "180 points d’amitié"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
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
    "requires": [],
    "manual": [
      "Débloquer la Plage enchantée"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "rewards": [
      "360 points d’amitié"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3"
    ]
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
    "requires": [],
    "manual": [
      "Débloquer la Forêt du courage",
      "Avoir progressé avec Donald (seuil exact non documenté)"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin",
      "Donald"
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
    ],
    "rewards": [
      "540 points d’amitié"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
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
    "requires": [],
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
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6"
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
    "requires": [],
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
      "Chapeau de sorcier de Merlin",
      "900 points d’amitié"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10"
    ]
  },
  {
    "id": "friendship-merlin-secrets-schemes",
    "name": "Secrets et plans",
    "level": null,
    "steps": [
      "Ramasser les notes de Merlin juste au sud du petit étang situé au nord du Bayou de la Confiance",
      "Remettre les notes à Merlin",
      "Attendre le lendemain",
      "Observer Ursula et Mère Gothel au Bayou",
      "Interroger Ursula",
      "Faire un rapport à Merlin"
    ],
    "requires": [],
    "manual": [
      "Ramasser les notes de Merlin au sud du petit étang situé au nord du Bayou de la Confiance"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin",
      "Ursula",
      "Mère Gothel"
    ],
    "unknown": false,
    "rewards": [
      "10 points d’amitié",
      "200 Dreamlight"
    ],
    "quantities": [
      null,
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
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6"
    ]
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
      "Avoir atteint la fin de la quête de Jafar consacrée aux sables du sablier royal"
    ],
    "world": "Île de l’éternité",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "rewards": [
      "1 000 points d’amitié",
      "500 Brume",
      "Table de courbage temporel (remise pendant la quête)"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ]
  },
  {
    "id": "friendship-merlin-timeless-trash",
    "name": "Projet du village : Des déchets intemporels",
    "level": null,
    "steps": [
      "Examiner les débris et parler à Merlin",
      "Fabriquer et utiliser la potion de pelle pour petits gravats (500 Brume et 10 perles)",
      "Fabriquer et utiliser la potion de pioche pour petites stalagmites de verre (500 Brume et 10 verre d’oasis)",
      "Fabriquer et utiliser la potion d’arrosoir pour petites plantes maléfiques (500 Brume et 20 bois tropical)",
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
      "1 000 points d’amitié",
      "1 000 Brume",
      "Améliorations des outils pour les petits débris"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ]
  },
  {
    "id": "friendship-merlin-timeless-tools",
    "name": "Projet du village : Des outils intemporels",
    "level": null,
    "steps": [
      "Parler à Merlin",
      "Fabriquer et utiliser la potion de sablier pour grands sables tourbillonnants (1 noyau antique (niveau 1), 1 000 Brume)",
      "Fabriquer et utiliser la potion de pioche pour gros rochers cuivrés (1 noyau antique (niveau 1), 40 cuivre, 1 000 Brume)",
      "Fabriquer et utiliser la potion de pelle pour gros gravats (1 noyau antique (niveau 1), 20 perles, 1 000 Brume)",
      "Fabriquer et utiliser la potion de pioche pour grandes stalagmites de verre (1 noyau antique (niveau 1), 20 verres d’oasis, 1 000 Brume)",
      "Fabriquer et utiliser la potion d’arrosoir pour grandes plantes maléfiques (1 noyau antique (niveau 1), 40 bois tropicaux, 500 Brume)",
      "Retrouver Merlin"
    ],
    "requires": [
      "Projet du village : Des déchets intemporels"
    ],
    "manual": [
      "Avoir amélioré le sablier royal (niveau 2 nécessaire pour la potion des grands sables tourbillonnants)"
    ],
    "world": "Île de l’éternité",
    "category": "Quêtes amitié",
    "villager": "Merlin",
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "rewards": [
      "1 000 points d’amitié",
      "2 000 Brume"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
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
      "Replacer l’orbe dans son pilier",
      "Parler à Merlin avant l’exploration",
      "Retourner voir Ursula après avoir restauré le pilier",
      "Annoncer à Merlin qu’Ursula est libre"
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
    "unknown": false,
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
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "1 000 points d’amitié",
      "1 000 Dreamlight"
    ],
    "description": "Restaurer le pilier du pouvoir en résolvant les trois énigmes de la grotte mystique et libérer Ursula. Le dialogue initial avec Merlin précède l’exploration.",
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14",
      "s15",
      "s16",
      "s17"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14",
      "s15",
      "s16",
      "s17"
    ]
  },
  {
    "id": "friendship-merlin-golden-doorknob",
    "name": "La poignée de porte dorée",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Ramasser la poignée dorée dans l’est de la Prairie tranquille",
      "Montrer la poignée à Merlin",
      "Prendre des photos avec trois villageois différents",
      "Offrir leur cadeau favori à deux villageois",
      "Avoir une discussion quotidienne avec deux villageois",
      "Revoir Merlin",
      "Réunir 500 Dreamlight",
      "Remettre les 500 Dreamlight à Merlin",
      "Placer Mini-Casita dans la Vallée",
      "Accueillir Mirabel",
      "Parler à Mirabel"
    ],
    "requires": [],
    "manual": [
      "Ramasser la poignée dorée à l’est de la Prairie tranquille"
    ],
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "quantities": [
      null,
      null,
      3,
      2,
      2,
      null,
      500,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "500 points d’amitié",
      "Déblocage de Mirabel et de Mini-Casita"
    ],
    "resources": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s9",
      "s8",
      "s10",
      "s11"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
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
      "Parler à Jack après son arrivée, avant la construction de sa maison",
      "Placer sa maison puis payer sa construction (5 000 pièces étoile)",
      "Parler à Jack"
    ],
    "requires": [],
    "manual": [
      "Avoir trouvé une poupée russe",
      "Accéder aux Terres oubliées",
      "Avoir terminé Les miracles demandent du temps (Marraine la Fée)"
    ],
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "quantities": [
      null,
      null,
      4,
      null,
      4,
      null,
      null,
      5000,
      null
    ],
    "rewards": [
      "500 points d’amitié",
      "Déblocage de Jack Skellington",
      "Déblocage de la maison de Jack Skellington"
    ],
    "resources": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s9",
      "s7",
      "s8"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ]
  },
  {
    "id": "friendship-merlin-between-a-skull-rock-and-a-hard-place",
    "name": "Entre le Rocher du Crâne et l’enclume",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Récupérer l’orbe de l’Unité au Château ténébreux",
      "Placer l’orbe dans le pilier de l’île du Crâne",
      "En mode mobilier, placer les sept piliers restaurés sur leurs symboles. Depuis le radeau, dans le sens horaire : Amitié, Confiance, Soin, Souvenir, Amour, Courage, Pouvoir.",
      "Faire le point avec Merlin"
    ],
    "requires": [
      "Le Château ténébreux"
    ],
    "manual": [
      "Terminer Le Château ténébreux, récupérer l’orbe de l’Unité puis l’insérer dans le pilier de l’Unité près du Rocher du Crâne"
    ],
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "quantities": [
      null,
      null,
      7,
      null
    ],
    "rewards": [
      "500 points d’amitié"
    ],
    "resources": [
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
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
      "Élaborer un plan avec Timon et Pumbaa",
      "Parler à Merlin dans la bibliothèque"
    ],
    "requires": [],
    "manual": [
      "Timon — niveau 9",
      "Pumbaa — niveau 10",
      "Avoir terminé leurs quêtes de niveau 7, dont Terre à terre",
      "Avoir ramassé un hanneton nocturne"
    ],
    "characters": [
      "Merlin",
      "Timon",
      "Pumbaa"
    ],
    "unknown": false,
    "rewards": [],
    "quantities": [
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
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ],
    "noRewardConfirmed": true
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
      "Remettre la reine des hannetons nocturnes à Merlin",
      "Installer le buffet de hannetons neutralisés",
      "Prendre une photo",
      "Parler à Timon et Pumbaa"
    ],
    "requires": [
      "Un mystère grouillant et effrayant"
    ],
    "manual": [
      "Avoir éliminé les hannetons du Château ténébreux pendant la troisième partie de l’infestation et être revenu dans la Vallée (sans attendre la fin de la quête)"
    ],
    "characters": [
      "Merlin",
      "Timon",
      "Pumbaa"
    ],
    "unknown": false,
    "quantities": [
      null,
      32,
      14,
      1,
      null,
      null,
      null,
      null
    ],
    "resources": [
      null,
      "Hanneton nocturne",
      "Méga hanneton nocturne",
      "Reine des hannetons nocturnes",
      null,
      null,
      null,
      null
    ],
    "rewards": [],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ],
    "noRewardConfirmed": true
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
    "unknown": false,
    "event": true,
    "stepIds": [
      "s1",
      "s2",
      "s3"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3"
    ],
    "noRewardConfirmed": true
  },
  {
    "id": "friendship-merlin-tangled-thread",
    "name": "Un tissu emmêlé",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Présenter à Merlin la lettre du Tisserand des royaumes ou le fil de Dreamlight",
      "Chercher la porte mystérieuse à gauche de l’entrée du Château des rêves",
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
    "unknown": false,
    "quantities": [
      null,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ],
    "noRewardConfirmed": true
  },
  {
    "id": "story-merlin-making-miracles",
    "name": "Faire des miracles",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Parler à Merlin après la quête de Scar",
      "Recevoir les potions d’amélioration temporaire des outils (remises par Merlin, sans fabrication obligatoire)"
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
      "Déblocage des recettes d’appât de pêche miraculeux, de cirage pour pioche miraculeux et de vernis de pelle miraculeux",
      "Déblocage des trois variantes renforcées de ces recettes"
    ],
    "description": "Merlin explique ses découvertes sur les cristaux de Vitalys et remet des potions pour la pêche, le minage et le creusement. La fabrication des potions n’est pas obligatoire pour terminer cette quête.",
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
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
      "Parler à Merlin sur l’île volante avant de la décorer",
      "Retourner sur l’île volante pour y installer la décoration",
      "Déplacer la bibliothèque de Dreamlight sur l’île",
      "Décorer l’île avec cinq meubles",
      "Retourner voir Merlin"
    ],
    "requires": [],
    "manual": [
      "Avoir reçu le courrier de Merlin",
      "Avoir terminé Ce qu’on laisse derrière (Marraine la Fée)"
    ],
    "characters": [
      "Merlin"
    ],
    "unknown": false,
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      5,
      null
    ],
    "rewards": [
      "300 points d’amitié",
      "Accès aux îles volantes"
    ],
    "description": "Rejoindre l’île volante de l’Esplanade via un puits, retrouver Merlin sur place puis y déplacer sa bibliothèque et disposer cinq meubles. Les deux objectifs complémentaires précèdent la décoration.",
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s7",
      "s8",
      "s4",
      "s5",
      "s6"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ]
  },
  {
    "id": "story-merlin-forgotten-relics",
    "name": "Les Reliques oubliées",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Parler à Merlin et le suivre chez Mickey",
      "Ramasser le livre sur la table basse",
      "Présenter le livre à Merlin",
      "Terminer les quatre quêtes de reliques"
    ],
    "requires": [],
    "manual": [
      "Terminer Les miracles demandent du temps et Ce qu’on laisse derrière (Marraine la Fée)",
      "Attendre une journée après ces quêtes"
    ],
    "characters": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ],
    "noRewardConfirmed": true,
    "rewards": []
  },
  {
    "id": "story-forgotten-relics-storybook",
    "name": "Reliques oubliées : Livre d’histoires",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Mickey",
    "steps": [
      "Récupérer le livre chez Mickey",
      "Parler à Mickey de son origine"
    ],
    "requires": [],
    "manual": [
      "Avoir commencé Les Reliques oubliées"
    ],
    "characters": [
      "Mickey"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
    ]
  },
  {
    "id": "story-forgotten-relics-beach-toys",
    "name": "Reliques oubliées : Jouets de plage",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Ursula",
    "steps": [
      "Ramasser les jouets dans la grotte maudite de la Plage enchantée",
      "Interroger Ursula",
      "Discuter avec Vaiana"
    ],
    "requires": [],
    "manual": [
      "Avoir commencé Les Reliques oubliées"
    ],
    "characters": [
      "Ursula",
      "Vaiana"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3"
    ]
  },
  {
    "id": "story-forgotten-relics-blanket",
    "name": "Reliques oubliées : Couverture",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Olaf",
    "steps": [
      "Trouver la couverture dans la chambre secrète des Hauteurs glacées",
      "Parler à Olaf",
      "Parler à Elsa"
    ],
    "requires": [],
    "manual": [
      "Avoir commencé Les Reliques oubliées"
    ],
    "characters": [
      "Olaf",
      "Elsa"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3"
    ]
  },
  {
    "id": "story-forgotten-relics-drawing",
    "name": "Reliques oubliées : Le dessin",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Scar",
    "steps": [
      "Récupérer le dessin dans la grotte de Scar au Plateau ensoleillé",
      "Montrer le dessin à Scar"
    ],
    "requires": [],
    "manual": [
      "Avoir commencé Les Reliques oubliées"
    ],
    "characters": [
      "Scar"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
    ]
  },
  {
    "id": "story-merlin-dark-castle",
    "name": "Le Château ténébreux",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Remettre les quatre reliques à Merlin",
      "Suivre Merlin au puits de l’Esplanade et entrer dans le portail",
      "Éliminer les épines qui gênent le passage",
      "Enfiler une couronne et des ailes (ou récupérer les accessoires en carton dans les armoires)",
      "Franchir la première porte",
      "Prendre la laitue, le sel et les pousses disponibles dans le château",
      "Préparer la salade de pousses d’épines nocturnes et la donner à Frédégonde",
      "Photographier la porte invisible pour la révéler",
      "Briser les pics de glace et récupérer les quatre torches",
      "Placer les torches autour du puits en suivant les symboles lunaires",
      "Pêcher la clé dans le cercle orange du puits",
      "Ouvrir la porte verrouillée",
      "Rejoindre l’Oublié",
      "Utiliser la magie sur le bac à sable, le lit, le bureau et la bibliothèque en parlant à l’Oublié"
    ],
    "requires": [
      "Les Reliques oubliées",
      "Reliques oubliées : Livre d’histoires",
      "Reliques oubliées : Jouets de plage",
      "Reliques oubliées : Couverture",
      "Reliques oubliées : Le dessin"
    ],
    "manual": [],
    "characters": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ],
    "noRewardConfirmed": true
  },
  {
    "id": "story-merlin-odds-and-ends",
    "name": "Deux, trois choses à régler",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Discuter avec l’Oublié pour recevoir l’orbe du Souvenir",
      "Placer l’orbe dans le pilier des Terres oubliées",
      "Retourner voir Merlin"
    ],
    "requires": [
      "Le Remémoré"
    ],
    "manual": [],
    "characters": [],
    "unknown": false,
    "rewards": [
      "1 000 points d’amitié",
      "10 000 Dreamlight"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3"
    ]
  },
  {
    "id": "story-merlin-port-of-many-worlds",
    "name": "Le Port des mondes multiples",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Merlin",
    "steps": [
      "Parler à Merlin au sujet du port",
      "Rejoindre Merlin au Château des rêves",
      "Suivre Merlin au deuxième étage jusqu’au portail",
      "Franchir le portail vers le Port de la poussière d’étoiles",
      "Parler à Merlin dans le port"
    ],
    "requires": [
      "Le Château des rêves",
      "Par ici la monnaie",
      "Excursion de pêche",
      "Grande réouverture de Picsou"
    ],
    "manual": [
      "Posséder au moins une extension donnant accès au port"
    ],
    "characters": [],
    "unknown": false,
    "rewards": [
      "500 points d’amitié"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ]
  },
  {
    "id": "story-merlin-sunken-ruins",
    "name": "Les ruines submergées",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Merlin",
    "steps": [
      "Attendre la fin des recherches de Merlin, puis lui parler dans sa bibliothèque",
      "Trouver 3 flammèches dans les royaumes de Vaiana, Ratatouille ou WALL-E",
      "Trouver 4 flammèches près du puits de l’Esplanade",
      "Trouver 4 flammèches près du puits des Quais du Port antique",
      "Vérifier que les 12 flammèches sont dans l’inventaire (dont celle remise par Merlin), puis les lui apporter",
      "Suivre Merlin jusqu’aux Ruines antiques et ouvrir l’accès",
      "Entrer puis parler à Merlin",
      "Photographier le piédestal de la salle ouest",
      "Photographier le terminal de la salle nord",
      "Photographier les notes de musique de la salle est",
      "Retourner voir Merlin"
    ],
    "requires": [],
    "manual": [
      "Terminer Ton éternelle récompense (Jafar)",
      "Terminer la première quête d’amitié d’EVE",
      "Terminer la première quête d’amitié de Gaston",
      "Terminer la première quête d’amitié de Raiponce"
    ],
    "characters": [
      "EVE",
      "Gaston",
      "Raiponce"
    ],
    "unknown": false,
    "quantities": [
      null,
      3,
      4,
      4,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "1 000 points d’amitié",
      "500 Brume"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ]
  },
  {
    "id": "story-does-not-compute",
    "name": "Incompatible",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "EVE",
    "steps": [
      "Parler à EVE et examiner sa carte",
      "Pêcher la dalle antique près du jardin secret de WALL-E et EVE",
      "Extraire le dictionnaire antique près du camp de Gaston",
      "Trouver le plan du processeur derrière la cascade avec le sablier",
      "Déterrer le cristal du processeur sur la plage de la Cour",
      "Déterrer la sphère énergétique près de la statue des Prés",
      "Fabriquer le processeur antique à la table de courbage temporel et le donner à EVE",
      "Photographier la table basse, le lit et la lampe chez EVE",
      "Collecter 10 verres d’oasis",
      "Collecter 15 morceaux de plastique",
      "Collecter 15 cuivres",
      "Fabriquer 3 pièces mécaniques",
      "Fabriquer 2 lingots de laiton",
      "Fabriquer l’adaptateur universel et le remettre à EVE"
    ],
    "requires": [
      "Les ruines submergées"
    ],
    "manual": [],
    "characters": [],
    "unknown": false,
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      10,
      15,
      15,
      3,
      2,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      "Verre d’oasis",
      "Morceau de plastique",
      "Cuivre",
      "Pièces mécaniques",
      "Lingot de laiton",
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ]
  },
  {
    "id": "story-hero-pose",
    "name": "Pose de héros",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Gaston",
    "steps": [
      "Parler à Gaston",
      "Récupérer les œufs dorés, le fromage précieux, le gibier vieilli, le lait doré et le poivron doré dans la grotte",
      "Cuisiner une omelette dorée et la donner à Gaston",
      "Fabriquer 5 lingots de bronze",
      "Réunir 3 jades",
      "Réunir 1 miellite",
      "Réunir 1 alexandrite",
      "Réunir 1 spinelle",
      "Ramasser la peinture près du chevalet de Raiponce",
      "Fabriquer LeFou Brillant et le remettre à Gaston"
    ],
    "requires": [
      "Les ruines submergées"
    ],
    "manual": [],
    "characters": [],
    "unknown": false,
    "quantities": [
      null,
      null,
      null,
      5,
      3,
      1,
      1,
      1,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      "Lingot de bronze",
      "Jade",
      "Miellite",
      "Alexandrite",
      "Spinelle",
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10"
    ]
  },
  {
    "id": "story-all-right-notes",
    "name": "Les notes justes",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Raiponce",
    "steps": [
      "Parler à Raiponce",
      "Récupérer la recette de Mère Gothel dans sa tour et la lire",
      "Retourner voir Raiponce",
      "Déterrer les graines violettes sur la Promenade, les planter et les arroser",
      "Attendre 20 minutes puis récolter",
      "Réunir 2 majesthés",
      "Réunir 1 paprika",
      "Réunir 1 igname",
      "Réunir 1 navet",
      "Réunir 1 agave",
      "Préparer la soupe et la tisane de Mère Gothel",
      "Donner les préparations à Raiponce",
      "Attendre environ 5 minutes et lui reparler"
    ],
    "requires": [
      "Les ruines submergées"
    ],
    "manual": [],
    "characters": [],
    "unknown": false,
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      2,
      1,
      1,
      1,
      1,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null,
      null,
      "Majesthé",
      "Paprika",
      "Igname",
      "Navet",
      "Agave",
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ]
  },
  {
    "id": "story-merlin-bit-of-help",
    "name": "Un peu d’aide de tes amis",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Merlin",
    "steps": [
      "Retrouver EVE, Gaston et Raiponce, puis terminer Incompatible, Pose de héros et Les notes justes avant de résoudre les salles des ruines",
      "Dans la salle nord, récupérer les trois bobines en brisant les rochers dans les salles nord, centrale et immergée",
      "Installer les bobines dans les niches et monter sur la dalle derrière la console",
      "Parler à EVE",
      "Dans la salle ouest, dégager le piédestal et parler à Gaston",
      "Placer LeFou Brillant à droite et se tenir sur le piédestal gauche",
      "Dans la salle est, retirer les débris et lire l’indice",
      "Monter les trois notes respectivement de 2, 5 et 4 crans",
      "Se placer sur la dalle à gauche et parler à Raiponce",
      "Se placer sur la dalle face à l’entrée pour ouvrir la trappe",
      "Descendre et rejoindre Oswald"
    ],
    "requires": [
      "Les ruines submergées"
    ],
    "manual": [],
    "characters": [
      "EVE",
      "Gaston",
      "Raiponce"
    ],
    "unknown": false,
    "quantities": [
      null,
      3,
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "1 000 points d’amitié",
      "500 Brume"
    ],
    "stepDependencies": {
      "0": [
        "story-does-not-compute",
        "story-hero-pose",
        "story-all-right-notes"
      ]
    },
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ]
  },
  {
    "id": "story-merlin-monochrome-mystery",
    "name": "Le mystère monochrome",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Merlin",
    "steps": [
      "Parler à Merlin",
      "Parler à EVE",
      "Parler à Gaston",
      "Parler à Raiponce",
      "Photographier les livres noirs et blancs dans la chambre secrète derrière la cascade des Quais",
      "Photographier les caisses monochromes près de l’épave de Gaston au Désert",
      "Photographier le bateau monochrome dans les arbres du Bosquet",
      "Faire le point avec Merlin"
    ],
    "requires": [],
    "manual": [
      "Terminer L’Étincelle de l’imagination (Oswald)"
    ],
    "characters": [],
    "unknown": false,
    "rewards": [
      "2 000 points d’amitié",
      "500 Brume"
    ],
    "stepIds": [
      "s1",
      "s1-part2",
      "s1-part3",
      "s1-part4",
      "s2",
      "s3",
      "s4",
      "s5"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ],
    "stepAliases": {
      "s1-part2": "s1",
      "s1-part3": "s1",
      "s1-part4": "s1"
    }
  },
  {
    "id": "friendship-minnie-language-flowers",
    "name": "Le langage des fleurs",
    "villager": "Minnie",
    "level": 2,
    "steps": [
      "Accompagner Minnie dans la forêt",
      "Réunir 6 × Lys étoilé bleu",
      "Remettre les lys à Minnie",
      "Réunir 1 × Hydrangée blanche et rouge",
      "Réunir 4 × Campanule rouge",
      "Utiliser le pot spécial fourni par Minnie pour fabriquer la composition florale",
      "Présenter la composition à Minnie",
      "Offrir la composition à Mickey",
      "Retrouver Minnie"
    ],
    "requires": [],
    "manual": [
      "Débloquer la Forêt du courage",
      "Débloquer la Plage enchantée",
      "Progresser avec Merlin et Mickey"
    ],
    "characters": [
      "Minnie",
      "Mickey",
      "Merlin"
    ],
    "rewards": [
      "260 points d’amitié"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "unknown": false,
    "quantities": [
      null,
      6,
      null,
      1,
      4,
      null,
      null,
      null,
      null
    ],
    "resources": [
      null,
      "Lys étoilé bleu",
      null,
      "Hydrangée blanche et rouge",
      "Campanule rouge",
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ]
  },
  {
    "id": "friendship-minnie-memory-trail",
    "name": "Sur la trace du souvenir de Minnie",
    "villager": "Minnie",
    "level": 4,
    "steps": [
      "Accompagner Minnie près de l’étang de la Prairie tranquille",
      "Discuter avec Minnie",
      "Emprunter l’amplificateur de Dreamlight à Mickey",
      "Examiner la canne à pêche scintillante dans la Prairie",
      "Parler à Minnie",
      "Examiner le chapeau scintillant sur la plage",
      "Parler à Minnie",
      "Examiner le paquet scintillant dans la forêt",
      "Parler à Minnie",
      "Accompagner Minnie auprès de Mickey",
      "Écouter leur échange",
      "Parler à Mickey",
      "Parler à Minnie"
    ],
    "requires": [],
    "manual": [
      "Débloquer la Forêt du courage",
      "Débloquer la Plage enchantée"
    ],
    "characters": [
      "Minnie"
    ],
    "rewards": [
      "530 points d’amitié"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "unknown": false,
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ]
  },
  {
    "id": "friendship-minnie-old-times",
    "name": "En souvenir du bon vieux temps",
    "villager": "Minnie",
    "level": 7,
    "steps": [
      "Réunir 10 × Pierre",
      "Réunir 10 × Bois dur",
      "Réunir 10 × Lingot de fer",
      "Réunir 10 × Argile",
      "Discuter avec Minnie",
      "Construire une horloge rustique",
      "Installer l’horloge dans la Vallée",
      "Retrouver Minnie"
    ],
    "requires": [],
    "manual": [
      "Débloquer le Bayou de la Confiance",
      "Débloquer le Plateau ensoleillé"
    ],
    "characters": [
      "Minnie"
    ],
    "rewards": [
      "1320 points d’amitié",
      "Chapeau de paille",
      "Salopette en jean"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "unknown": false,
    "quantities": [
      10,
      10,
      10,
      10,
      null,
      null,
      null,
      null
    ],
    "resources": [
      "Pierre",
      "Bois dur",
      "Lingot de fer",
      "Argile",
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ]
  },
  {
    "id": "friendship-minnie-club-renewal",
    "name": "Le renouveau du comité",
    "villager": "Minnie",
    "level": 10,
    "steps": [
      "Chercher la vieille bannière au pied d’un arbre à gauche de la maison de Mère Gothel",
      "La montrer à Minnie",
      "Réunir 20 × Tissu",
      "Réunir 10 × Pépite d’or",
      "Fabriquer la teinture rouge",
      "Créer la nouvelle bannière",
      "Installer la bannière chez soi",
      "Organiser la réunion du comité",
      "Discuter avec Minnie"
    ],
    "requires": [],
    "manual": [
      "Débloquer le Bayou de la Confiance",
      "Débloquer le Plateau ensoleillé",
      "Débloquer les Hauteurs glacées"
    ],
    "characters": [
      "Minnie",
      "Anna",
      "Woody"
    ],
    "rewards": [
      "1850 points d’amitié",
      "Robe de soirée de Minnie"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "unknown": false,
    "quantities": [
      null,
      null,
      20,
      10,
      null,
      null,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      "Tissu",
      "Pépite d’or",
      null,
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ]
  },
  {
    "id": "friendship-minnie-very-magical",
    "name": "Une Minnie très magique",
    "villager": "Minnie",
    "level": null,
    "steps": [
      "Trouver le livre jaune près du puits de l’Esplanade",
      "Remettre le livre à Minnie",
      "Consulter Merlin",
      "Parler à Vaiana, Anna et Elsa",
      "Réunir 6 × Éclat de rêve",
      "Remettre les éclats à Merlin",
      "Rassurer Minnie"
    ],
    "requires": [
      "Sur la trace du souvenir de Minnie"
    ],
    "manual": [],
    "characters": [
      "Minnie",
      "Merlin",
      "Vaiana",
      "Anna",
      "Elsa"
    ],
    "rewards": [
      "50 argiles",
      "500 pièces étoiles"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "unknown": false,
    "quantities": [
      null,
      null,
      null,
      null,
      6,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null,
      "Éclat de rêve",
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
    ]
  },
  {
    "id": "friendship-mickey-memory-magnification",
    "name": "Amplification de souvenirs",
    "villager": "Mickey",
    "level": 8,
    "steps": [
      "Réunir 1 × Émeraude",
      "Réunir 2 × Bois dur",
      "Réunir 6 × Pièce de bricolage",
      "Fabriquer l’amplificateur de Dreamlight",
      "Parler à Mickey",
      "Trouver Minnie et lui parler",
      "Retourner auprès de Mickey",
      "Placer la maison de Minnie",
      "Financer sa construction (5 000 pièces étoiles)",
      "Accueillir Minnie",
      "Faire le point avec Mickey"
    ],
    "requires": [],
    "manual": [
      "Débloquer la Forêt du courage"
    ],
    "characters": [
      "Mickey"
    ],
    "rewards": [
      "770 points d’amitié",
      "Déblocage de Minnie et de sa maison"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "unknown": false,
    "quantities": [
      1,
      2,
      6,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "resources": [
      "Émeraude",
      "Bois dur",
      "Pièce de bricolage",
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ]
  },
  {
    "id": "friendship-mickey-you-have-mail",
    "name": "Tu as du courrier !",
    "villager": "Mickey",
    "level": null,
    "steps": [
      "Parler à Mickey",
      "Placer la maison de Daisy",
      "Financer la construction (20 000 pièces étoiles)",
      "Accueillir Daisy",
      "Parler à Daisy chez elle",
      "Réunir 3 × Éclat de rêve",
      "Réunir 5 × Carotte",
      "Réunir 3 × Topaze",
      "Réunir 3 × Marguerite blanche",
      "Fabriquer et utiliser l’élixir d’amplification",
      "Arroser la boutique miniature",
      "Ramasser la boutique puis la placer dans la Vallée",
      "Entrer dans la boutique et parler à Daisy",
      "Exposer une création personnalisée",
      "Parler à Daisy",
      "Réaliser un défi de la boutique avec des vêtements et meubles non personnalisés",
      "Faire le point avec Daisy"
    ],
    "requires": [],
    "manual": [
      "Terminer Foi, confiance et poussière de pixels (Vanellope)",
      "Placer la station de visite de la Vallée"
    ],
    "characters": [
      "Mickey"
    ],
    "rewards": [
      "500 points d’amitié",
      "Déblocage de Daisy, de sa maison et de la boutique"
    ],
    "world": "Vallée",
    "category": "Quêtes amitié",
    "unknown": false,
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      3,
      5,
      3,
      3,
      null,
      null,
      null,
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
      null,
      null,
      "Éclat de rêve",
      "Carotte",
      "Topaze",
      "Marguerite blanche",
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14",
      "s15",
      "s16",
      "s17"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14",
      "s15",
      "s16",
      "s17"
    ]
  },
  {
    "id": "story-goofy-fishing-expedition",
    "name": "Excursion de pêche",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Dingo",
    "level": null,
    "characters": [
      "Dingo"
    ],
    "requires": [
      "Bienvenue à Dreamlight Valley"
    ],
    "manual": [],
    "steps": [
      "Ramasser la canne abîmée dans la Prairie tranquille",
      "Rapporter la canne à Dingo",
      "Accompagner Dingo au bord de l’eau",
      "Pêcher une prise",
      "Montrer le poisson à Dingo",
      "Rejoindre son stand",
      "Discuter avec Dingo",
      "Rénover gratuitement le stand via le panneau de Picsou",
      "Reparler à Dingo"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "300 points d’amitié",
      "2 graines de carotte",
      "2 graines de laitue",
      "2 graines de blé",
      "Chapeau de pêche vert pâle"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ]
  },
  {
    "id": "friendship-goofy-warm-welcome",
    "name": "Un accueil chaleureux",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Dingo",
    "level": null,
    "characters": [
      "Dingo",
      "Mickey",
      "Merlin"
    ],
    "requires": [],
    "manual": [
      "Progresser avec Mickey et Merlin"
    ],
    "steps": [
      "Cueillir 3 basilics",
      "Cueillir 3 origans",
      "Retrouver Dingo",
      "Préparer un plat contenant du basilic ou de l’origan",
      "Présenter le plat à Dingo"
    ],
    "quantities": [
      3,
      3,
      null,
      null,
      null
    ],
    "resources": [
      "Basilic",
      "Origan",
      null,
      null,
      null
    ],
    "rewards": [
      "180 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ]
  },
  {
    "id": "friendship-goofy-photographic-memory",
    "name": "Souvenir photographique",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Dingo",
    "level": 4,
    "characters": [
      "Dingo"
    ],
    "requires": [],
    "manual": [],
    "steps": [
      "Photographier un pommier chargé de fruits",
      "Photographier un framboisier chargé de fruits",
      "Photographier un bananier chargé de fruits",
      "Montrer les clichés à Dingo",
      "Photographier un écureuil",
      "Photographier un lapin",
      "Reparler à Dingo",
      "Photographier une marguerite rouge",
      "Photographier un penstemon montant vert",
      "Photographier un penstemon tombant blanc et rose",
      "Photographier un pissenlit",
      "Présenter les photos à Dingo"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "360 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
    ]
  },
  {
    "id": "friendship-goofy-mysterious-wreck",
    "name": "L’épave mystérieuse",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Dingo",
    "level": null,
    "characters": [
      "Dingo"
    ],
    "requires": [],
    "manual": [
      "Débloquer la Plage enchantée",
      "Ramasser la rame mystérieuse"
    ],
    "steps": [
      "Trouver la rame près du Rocher du Crâne",
      "Demander de l’aide à Dingo",
      "Réunir 30 bois durs",
      "Réunir 7 cordes",
      "Réunir 25 argiles",
      "Réunir 10 lingots de fer",
      "Revoir Dingo",
      "Fabriquer le kit de réparation du radeau",
      "Consulter Dingo",
      "Réparer le radeau de la Plage enchantée",
      "Reparler à Dingo"
    ],
    "quantities": [
      null,
      null,
      30,
      7,
      25,
      10,
      null,
      null,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      "Bois dur",
      "Corde",
      "Argile",
      "Lingot de fer",
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "500 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ]
  },
  {
    "id": "friendship-goofy-dinner-with-a-friend",
    "name": "Dîner entre amis",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Dingo",
    "level": 6,
    "characters": [
      "Dingo"
    ],
    "requires": [],
    "manual": [
      "Débloquer la Plage enchantée"
    ],
    "steps": [
      "Pêcher 2 crevettes avec Dingo",
      "Ramasser 2 palourdes",
      "Ramasser 2 coquilles Saint-Jacques",
      "Retrouver Dingo",
      "Cuisiner 2 bouillabaisses",
      "Remettre les deux plats à Dingo"
    ],
    "quantities": [
      2,
      2,
      2,
      null,
      2,
      null
    ],
    "resources": [
      "Crevette",
      "Palourde",
      "Coquille Saint-Jacques",
      null,
      "Bouillabaisse",
      null
    ],
    "rewards": [
      "540 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6"
    ]
  },
  {
    "id": "friendship-goofy-photo-fervor",
    "name": "Ferveur photographique",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Dingo",
    "level": 8,
    "characters": [
      "Dingo",
      "Rémy",
      "Picsou"
    ],
    "requires": [],
    "manual": [
      "Progresser avec Rémy et Picsou",
      "Débloquer le Plateau ensoleillé",
      "Débloquer la Forêt du courage",
      "Débloquer le Bayou de la confiance"
    ],
    "steps": [
      "Photographier le saule géant du Bayou",
      "Photographier le cimetière des éléphants",
      "Photographier le magasin de Picsou",
      "Photographier le restaurant de Rémy",
      "Photographier le Château des rêves",
      "Revoir Dingo",
      "Photographier le pilier de l’amitié",
      "Photographier le pilier du pouvoir",
      "Photographier le pilier du courage",
      "Photographier le pilier de la confiance",
      "Discuter avec Dingo",
      "Mettre un chapeau",
      "Prendre un selfie avec Dingo",
      "Montrer le selfie à Dingo"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "720 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ]
  },
  {
    "id": "friendship-goofy-scrapbook-blitz",
    "name": "Blitz du scrapbook",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Dingo",
    "level": 10,
    "characters": [
      "Dingo",
      "Mickey",
      "Donald"
    ],
    "requires": [],
    "manual": [],
    "steps": [
      "Photographier 6 villageois, dont Mickey et Donald",
      "Retrouver Dingo",
      "Installer l’album dans la Vallée",
      "Lancer la fête avec les villageois"
    ],
    "quantities": [
      6,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "810 points d’amitié",
      "Chapeau distinctif de Dingo"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ]
  },
  {
    "id": "story-goofy-give-me-a-sign",
    "name": "En plein dans le panneau",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Dingo",
    "level": null,
    "characters": [
      "Dingo"
    ],
    "requires": [],
    "manual": [
      "Trouver le panneau du stand sur les quais du Port antique"
    ],
    "steps": [
      "Récupérer le panneau du stand sur les quais",
      "Apporter le panneau à Dingo",
      "Suivre Dingo jusqu’au stand",
      "Discuter avec lui",
      "Pêcher 12 morceaux de plastique hors des cercles",
      "Miner 25 cuivres",
      "Donner les matériaux à Dingo",
      "Rouvrir le stand via le panneau de Picsou",
      "Reparler à Dingo"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      12,
      25,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null,
      "Morceau de plastique",
      "Cuivre",
      null,
      null,
      null
    ],
    "rewards": [
      "500 points d’amitié",
      "5 graines de raisin",
      "5 graines de céleri",
      "5 graines d’igname"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ]
  },
  {
    "id": "story-scrooge-making-cents",
    "name": "Par ici la monnaie",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Picsou",
    "level": null,
    "characters": [
      "Picsou"
    ],
    "requires": [
      "Bienvenue à Dreamlight Valley"
    ],
    "manual": [],
    "steps": [
      "Rencontrer Dingo dans la Prairie tranquille",
      "Aider Dingo à rouvrir son stand",
      "Retrouver Picsou",
      "Gagner 1 000 pièces étoiles",
      "Rénover le magasin en utilisant son panneau",
      "Parler à Picsou",
      "Acheter un article en boutique",
      "Revoir Picsou"
    ],
    "quantities": [
      null,
      null,
      null,
      1000,
      null,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "300 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ]
  },
  {
    "id": "story-scrooge-grand-reopening",
    "name": "Grande réouverture de Picsou",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Picsou",
    "level": null,
    "characters": [
      "Picsou"
    ],
    "requires": [
      "Par ici la monnaie"
    ],
    "manual": [],
    "steps": [
      "Discuter avec Picsou",
      "Enfiler son t-shirt publicitaire",
      "Montrer la tenue à Picsou",
      "Collecter 12 bois tendres",
      "Retourner auprès de Picsou",
      "Fabriquer 4 panneaux publicitaires",
      "Installer les 4 panneaux dans la Vallée",
      "Revoir Picsou",
      "Cueillir 2 pissenlits",
      "Cueillir 2 penstemons montants violets",
      "Fabriquer 2 pots de fleurs demandés",
      "Installer les pots près du magasin",
      "Faire le bilan avec Picsou"
    ],
    "quantities": [
      null,
      null,
      null,
      12,
      null,
      4,
      4,
      null,
      2,
      2,
      2,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      "Bois tendre",
      null,
      null,
      null,
      null,
      "Pissenlit",
      "Penstemon montant violet",
      null,
      null,
      null
    ],
    "rewards": [
      "500 points d’amitié",
      "Panneau mural du magasin de Picsou",
      "Station d’artisanat en fer"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ]
  },
  {
    "id": "friendship-scrooge-economy-101",
    "name": "Cours d’économie de Dreamlight Valley",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Picsou",
    "level": null,
    "characters": [
      "Picsou",
      "Dingo"
    ],
    "requires": [],
    "manual": [
      "Débloquer la pioche",
      "Progresser avec Dingo"
    ],
    "steps": [
      "Vendre 7 gemmes au stand de Dingo",
      "Consulter Picsou",
      "Agrandir sa maison grâce à l’ascenseur intérieur (1 000 pièces étoiles)",
      "Informer Picsou de l’investissement"
    ],
    "quantities": [
      7,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "110 points d’amitié",
      "Accès aux améliorations de maison"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ]
  },
  {
    "id": "friendship-scrooge-customers-know-best",
    "name": "Le client est roi",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Picsou",
    "level": 2,
    "characters": [
      "Picsou",
      "Merlin"
    ],
    "requires": [],
    "manual": [],
    "steps": [
      "Acheter un meuble bleu destiné au bureau de Merlin",
      "Livrer le meuble à Merlin",
      "Revenir auprès de Picsou"
    ],
    "quantities": [
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null
    ],
    "rewards": [
      "210 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3"
    ]
  },
  {
    "id": "friendship-scrooge-forgotten-combination",
    "name": "La combinaison oubliée",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Picsou",
    "level": 4,
    "characters": [
      "Picsou"
    ],
    "requires": [],
    "manual": [],
    "steps": [
      "Demander à Dingo sa date préférée (25 mai)",
      "Compter les étangs de la Prairie tranquille (3)",
      "Trouver le nombre de télescopes nécessaires à Merlin (1)",
      "Donner les réponses à Picsou"
    ],
    "quantities": [
      null,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "320 points d’amitié",
      "500 pièces étoiles"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ]
  },
  {
    "id": "friendship-scrooge-haunting",
    "name": "La hantise de Dreamlight Valley",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Picsou",
    "level": 5,
    "characters": [
      "Picsou"
    ],
    "requires": [],
    "manual": [],
    "steps": [
      "Aller voir Picsou",
      "Chercher le spectre près de la fontaine en haut des escaliers du Château des rêves",
      "Discuter avec Vanellope"
    ],
    "quantities": [
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null
    ],
    "rewards": [
      "500 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3"
    ]
  },
  {
    "id": "friendship-scrooge-bad-business",
    "name": "Pas bon pour les affaires",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Picsou",
    "level": 6,
    "characters": [
      "Picsou",
      "Ursula",
      "Merlin"
    ],
    "requires": [],
    "manual": [
      "Progresser avec Merlin et Ursula",
      "Débloquer la Plage enchantée"
    ],
    "steps": [
      "Négocier avec Ursula",
      "Cueillir un hortensia blanc et rouge",
      "Donner la fleur à Ursula",
      "Recevoir son poisson-chat",
      "Présenter le poisson à Picsou",
      "Accompagner Picsou auprès d’Ursula",
      "Écouter leur conversation",
      "Reparler à Picsou"
    ],
    "quantities": [
      null,
      1,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "resources": [
      null,
      "Hortensia blanc et rouge",
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "420 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ]
  },
  {
    "id": "friendship-scrooge-treasure-hunt",
    "name": "La chasse au trésor",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Picsou",
    "level": 8,
    "characters": [
      "Picsou"
    ],
    "requires": [],
    "manual": [
      "Débloquer la Plage enchantée",
      "Débloquer le Bayou de la confiance"
    ],
    "steps": [
      "Examiner la pièce d’or dans le sac",
      "Discuter du souvenir avec Picsou",
      "Déterrer l’indice près du lac nord du Bayou",
      "Ramasser l’indice devant le bureau de Merlin",
      "Déterrer l’indice sur la plage près de l’entrée de la Forêt du courage",
      "Apporter les indices à Picsou",
      "Faire le point avec Picsou"
    ],
    "quantities": [
      null,
      null,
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
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "790 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
    ]
  },
  {
    "id": "friendship-scrooge-treasure-hunt-2",
    "name": "La chasse au trésor, 2e partie",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Picsou",
    "level": 10,
    "characters": [
      "Picsou"
    ],
    "requires": [
      "La chasse au trésor"
    ],
    "manual": [
      "Débloquer la Forêt du courage",
      "Débloquer les Hauteurs glacées",
      "Débloquer le Bayou de la confiance",
      "Débloquer les Terres oubliées"
    ],
    "steps": [
      "Recevoir la carte de Picsou",
      "Faire déchiffrer la carte par Merlin",
      "Examiner la carte dans le sac",
      "Observer le souvenir",
      "Demander les Verres des ténèbres à Picsou",
      "Porter les lunettes",
      "Déterrer le coffre aux Hauteurs glacées",
      "Déterrer les 2 morceaux de clé dans le Bayou et la Forêt du courage",
      "Retrouver Picsou",
      "Réunir 2 lingots d’or",
      "Réparer la clé à l’atelier",
      "Livrer la clé et le coffre à Picsou"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      2,
      null,
      2,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      "Lingot d’or",
      null,
      null
    ],
    "rewards": [
      "790 points d’amitié",
      "2 000 pièces étoiles",
      "Coffre-fort de secours de Picsou",
      "Verres des ténèbres"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
    ]
  },
  {
    "id": "friendship-donald-house",
    "name": "Une maison digne d’un canard",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Donald",
    "level": 1,
    "requires": [],
    "characters": [
      "Donald",
      "Picsou"
    ],
    "manual": [
      "Avancer avec Kristoff",
      "Ouvrir la Plage enchantée"
    ],
    "steps": [
      "Consulter Picsou au sujet du bateau",
      "Réunir 16 × Bois tendre",
      "Réunir 8 × Bois dur",
      "Réunir 2 × Lingot de fer",
      "Réunir 4 × Corde",
      "Fabriquer le kit de réparation",
      "Remettre le kit à Donald",
      "Réparer le bateau via le panneau de Picsou",
      "Ramasser les trophées",
      "Ramasser les cruches",
      "Ramasser le livre et le bric-à-brac",
      "Remettre les objets à Donald",
      "Examiner la capsule rouillée",
      "Discuter du souvenir avec Donald"
    ],
    "quantities": [
      null,
      16,
      8,
      2,
      4,
      null,
      null,
      null,
      2,
      2,
      null,
      null,
      null,
      null
    ],
    "resources": [
      null,
      "Bois tendre",
      "Bois dur",
      "Lingot de fer",
      "Corde",
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ]
  },
  {
    "id": "friendship-donald-fishy-dispute",
    "name": "Une dispute qui sent le poisson",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Donald",
    "level": 4,
    "requires": [
      "Une maison digne d’un canard"
    ],
    "characters": [
      "Donald"
    ],
    "manual": [
      "Ouvrir le Plateau ensoleillé"
    ],
    "steps": [
      "Porter les cuissardes vertes",
      "Pêcher en mer sur la Plage enchantée",
      "Retrouver Donald",
      "Pêcher au cercle orange indiqué",
      "Examiner la capsule trouvée",
      "Discuter du souvenir",
      "Creuser au sud du puits du Plateau",
      "Remettre la capsule scellée à Donald"
    ],
    "quantities": [
      null,
      10,
      null,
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
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ]
  },
  {
    "id": "friendship-donald-forgotten-project",
    "name": "Le projet oublié",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Donald",
    "level": 6,
    "requires": [
      "Une dispute qui sent le poisson"
    ],
    "characters": [
      "Donald",
      "Merlin",
      "Mickey"
    ],
    "manual": [
      "Avancer avec Mickey",
      "Ouvrir le Bayou de la confiance"
    ],
    "steps": [
      "Consulter Merlin",
      "Réunir 2 × Bromélie jaune",
      "Réunir 3 × Joubarbe rose",
      "Réunir 2 × Asclépiade blanche",
      "Réunir 3 × Hydrangée bleue",
      "Réunir 1 × Fiole vide",
      "Fabriquer Odorous Magnificus",
      "Remettre le mélange à Merlin",
      "Ouvrir la capsule et consulter Donald",
      "Repérer les caisses au Plateau ensoleillé",
      "Emprunter l’amplificateur de Mickey",
      "Extraire les caisses avec l’amplificateur",
      "Rendre les caisses à Donald"
    ],
    "quantities": [
      null,
      2,
      3,
      2,
      3,
      1,
      null,
      null,
      null,
      null,
      null,
      3,
      null
    ],
    "resources": [
      null,
      "Bromélie jaune",
      "Joubarbe rose",
      "Asclépiade blanche",
      "Hydrangée bleue",
      "Fiole vide",
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ]
  },
  {
    "id": "friendship-donald-fountain",
    "name": "La fontaine de Dreamlight",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Donald",
    "level": 10,
    "requires": [
      "Le projet oublié"
    ],
    "characters": [
      "Donald"
    ],
    "manual": [
      "Ouvrir les Terres oubliées"
    ],
    "steps": [
      "Inspecter le camp du Plateau avec Donald",
      "Lui remettre les trouvailles",
      "Déterrer les plans au camp des Terres oubliées",
      "Examiner le souvenir et consulter Donald",
      "Réunir 35 × Pierre",
      "Réunir 5 × Lingot de fer",
      "Réunir 18 × Terre",
      "Réunir 8 × Bois dur",
      "Réunir 10 × Argile",
      "Construire la fontaine",
      "Remettre la fontaine à Donald",
      "Installer le ruban et célébrer l’inauguration"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      35,
      5,
      18,
      8,
      10,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null,
      "Pierre",
      "Lingot de fer",
      "Terre",
      "Bois dur",
      "Argile",
      null,
      null,
      null
    ],
    "rewards": [
      "Veste de marin de Donald"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
    ]
  },
  {
    "id": "friendship-donald-stolen-socks",
    "name": "Le mystère des chaussettes volées",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Donald",
    "level": null,
    "requires": [
      "Une maison digne d’un canard"
    ],
    "characters": [
      "Donald"
    ],
    "manual": [
      "Trouver la chaussette gluante sur la Plage enchantée"
    ],
    "steps": [
      "Identifier le propriétaire de la chaussette",
      "Enlever les déchets du bateau",
      "Récupérer l’appareil inconnu",
      "Présenter l’appareil à Donald"
    ],
    "quantities": [
      null,
      5,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4"
    ]
  },
  {
    "id": "friendship-daisy-trouble",
    "name": "Prise de bec",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Daisy",
    "level": 2,
    "requires": [
      "Tu as du courrier !"
    ],
    "characters": [
      "Daisy",
      "Donald",
      "Kristoff",
      "Rémy"
    ],
    "manual": [
      "Avancer avec Kristoff et Rémy",
      "Ouvrir la Plage enchantée"
    ],
    "steps": [
      "Récupérer les mochas chez Rémy",
      "Livrer les boissons et consulter le couple",
      "Nettoyer les taches",
      "Ramasser les pots brisés",
      "Discuter avec Daisy puis Donald",
      "Réunir 5 × Éclat de rêve",
      "Réunir 25 × Bois dur",
      "Réunir 6 × Pièce de bricolage",
      "Réunir 4 × Lingot de fer",
      "Cultiver puis récolter du blé, des carottes et de la canne à sucre (quantités à vérifier en jeu)",
      "Livrer les légumes à Daisy",
      "Assister à la surprise de Donald",
      "Parler à Daisy"
    ],
    "quantities": [
      2,
      null,
      4,
      3,
      null,
      5,
      25,
      6,
      4,
      null,
      null,
      null,
      null
    ],
    "resources": [
      "Mocha",
      null,
      null,
      null,
      null,
      "Éclat de rêve",
      "Bois dur",
      "Pièce de bricolage",
      "Lingot de fer",
      null,
      null,
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ]
  },
  {
    "id": "friendship-daisy-bowtique",
    "name": "Maison des nœuds",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Daisy",
    "level": 4,
    "requires": [
      "Prise de bec"
    ],
    "characters": [
      "Daisy",
      "Minnie",
      "Mirabel",
      "Anna",
      "Picsou",
      "Ursula",
      "Rémy"
    ],
    "manual": [
      "Avancer avec Mickey et Merlin"
    ],
    "steps": [
      "Réunir 30 × Fibre",
      "Réunir 30 × Bois tendre",
      "Réunir 3 × Hydrangée bleue",
      "Réunir 5 × Penstemon tombant rouge",
      "Emprunter la machine à coudre de Mirabel",
      "Livrer le matériel à Minnie",
      "Proposer la collection à Picsou",
      "Porter la chemise et prendre des clichés",
      "Installer des meubles amusants sur la plage",
      "Photographier la tenue décontractée sur la plage",
      "Photographier la tenue élégante violette au château",
      "Distribuer les cartes à Ursula, Anna et Rémy en tenue de la marque",
      "Assister à la discussion avec Picsou",
      "Retrouver Daisy"
    ],
    "quantities": [
      30,
      30,
      3,
      5,
      null,
      null,
      null,
      3,
      4,
      3,
      3,
      null,
      null,
      null
    ],
    "resources": [
      "Fibre",
      "Bois tendre",
      "Hydrangée bleue",
      "Penstemon tombant rouge",
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "Chemise Maison des nœuds"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ]
  },
  {
    "id": "friendship-daisy-ask",
    "name": "Questions à Daisy",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Daisy",
    "level": 7,
    "requires": [
      "Maison des nœuds"
    ],
    "characters": [
      "Daisy",
      "Anna",
      "Merlin",
      "Minnie",
      "Vanellope",
      "Kristoff",
      "Mère Gothel"
    ],
    "manual": [
      "Ouvrir les Hauteurs glacées et le Plateau ensoleillé"
    ],
    "steps": [
      "Réunir 15 × Bois dur",
      "Réunir 3 × Lingot de fer",
      "Réunir 5 × Améthyste",
      "Construire et livrer la boîte à conseils",
      "Photographier le Saule géant",
      "Photographier le pilier de l’Amitié",
      "Photographier une statue de la Grotte mystique",
      "Remettre les photos à Minnie",
      "Consulter le courrier",
      "Réunir 10 × Tissu",
      "Réunir 3 × Lingot d’or",
      "Réunir 10 × Bromélie",
      "Aider Vanellope",
      "Terminer Kristoff : un romantique en devenir",
      "Remettre la lettre suivante à Daisy",
      "Installer un siège extérieur dans le Bayou",
      "Installer une table extérieure dans le Bayou",
      "Installer des décorations décontractées dans le Bayou",
      "Consulter Mère Gothel puis Daisy"
    ],
    "quantities": [
      15,
      3,
      5,
      null,
      null,
      null,
      null,
      null,
      null,
      10,
      3,
      10,
      null,
      null,
      null,
      1,
      1,
      3,
      null
    ],
    "resources": [
      "Bois dur",
      "Lingot de fer",
      "Améthyste",
      null,
      null,
      null,
      null,
      null,
      null,
      "Tissu",
      "Lingot d’or",
      "Bromélie",
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "Boîte à conseils de Daisy"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14",
      "s15",
      "s16",
      "s17",
      "s18",
      "s19"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14",
      "s15",
      "s16",
      "s17",
      "s18",
      "s19"
    ]
  },
  {
    "id": "friendship-daisy-glitter",
    "name": "Le gala pailleté",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Daisy",
    "level": 10,
    "requires": [
      "Questions à Daisy"
    ],
    "characters": [
      "Daisy",
      "Stitch",
      "Rémy",
      "Minnie",
      "Vanellope",
      "Kristoff",
      "Picsou"
    ],
    "manual": [],
    "steps": [
      "Récupérer le banquet chez Rémy",
      "Porter la chemise de la marque et trois vêtements élégants",
      "Participer au gala au château",
      "Photographier les invités",
      "Interroger Vanellope puis Kristoff",
      "Informer Daisy et questionner Picsou",
      "Suivre les paillettes jusqu’à la plage",
      "Inspecter la Grotte maudite",
      "Présenter l’indice à Daisy",
      "Interroger Stitch puis retrouver Daisy",
      "Assister à la discussion dans la grotte"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "Robe Maison des nœuds"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ]
  },
  {
    "id": "story-mickey-memories",
    "name": "Souvenirs de Mickey",
    "villager": "Mickey",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "level": null,
    "requires": [
      "Les Outils Royaux"
    ],
    "manual": [],
    "characters": [
      "Mickey"
    ],
    "steps": [
      "Entrer chez Mickey et retirer les épines nocturnes",
      "Examiner le souvenir apparu",
      "Discuter avec Mickey",
      "Déterrer la recette près du restaurant de Rémy",
      "Apprendre la recette de salade de fruits",
      "Retrouver Mickey"
    ],
    "quantities": [
      null,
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
      null,
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6"
    ]
  },
  {
    "id": "story-mickey-foodception",
    "name": "Passion culinaire",
    "villager": "Mickey",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "level": null,
    "requires": [
      "Souvenirs de Mickey"
    ],
    "manual": [],
    "characters": [
      "Mickey"
    ],
    "steps": [
      "Rejoindre Mickey au jardin",
      "Retirer les épines nocturnes",
      "Apprendre la recette des crackers",
      "Planter et arroser le blé puis le récolter",
      "Cueillir des pommes",
      "Retrouver Mickey chez toi",
      "Installer la cuisinière",
      "Préparer des crackers et une salade de fruits",
      "Parler à Mickey"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "Cuisinière"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ]
  },
  {
    "id": "friendship-mickey-hangin",
    "name": "Sortir avec Mickey",
    "villager": "Mickey",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "level": 2,
    "requires": [],
    "manual": [
      "Progresser avec Picsou"
    ],
    "characters": [
      "Mickey"
    ],
    "steps": [
      "Réunir des marguerites blanches",
      "Réunir des penstemons tombants bleus",
      "Réunir du bois tendre",
      "Construire un grand nichoir à un établi",
      "Installer le nichoir dans la vallée",
      "Retrouver Mickey"
    ],
    "quantities": [
      3,
      3,
      8,
      null,
      null,
      null
    ],
    "resources": [
      "Marguerite blanche",
      "Penstemon tombant bleu",
      "Bois tendre",
      null,
      null,
      null
    ],
    "rewards": [
      "150 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6"
    ]
  },
  {
    "id": "friendship-mickey-missing-minnie",
    "name": "Minnie a disparu",
    "villager": "Mickey",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "level": 3,
    "requires": [
      "Sortir avec Mickey"
    ],
    "manual": [],
    "characters": [
      "Mickey"
    ],
    "steps": [
      "Cuisiner des sandwichs au poisson",
      "Préparer des crudités",
      "Remettre les plats à Mickey",
      "Accompagner Mickey au lieu du pique-nique dans la Prairie tranquille",
      "Discuter avec Mickey"
    ],
    "quantities": [
      2,
      5,
      null,
      null,
      null
    ],
    "resources": [
      "Sandwich au poisson",
      "Crudités",
      null,
      null,
      null
    ],
    "rewards": [
      "310 points d’amitié"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ]
  },
  {
    "id": "friendship-mickey-shadows-bows",
    "name": "Ombre et Nœuds",
    "villager": "Mickey",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "level": 6,
    "requires": [
      "Minnie a disparu"
    ],
    "manual": [],
    "characters": [
      "Mickey",
      "Dingo",
      "Picsou"
    ],
    "steps": [
      "Récupérer le nœud enchanté auprès de Mickey",
      "Évoquer Minnie avec Dingo",
      "Évoquer Minnie avec Picsou",
      "Retrouver Mickey",
      "Rejoindre le puits de l’Esplanade avec Mickey",
      "Discuter avec Minnie",
      "Assister à leurs retrouvailles"
    ],
    "quantities": [
      null,
      null,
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
      null,
      null,
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
    ]
  },
  {
    "id": "friendship-mickey-secret-door",
    "name": "La porte secrète",
    "villager": "Mickey",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "level": 10,
    "requires": [
      "Amplification de souvenirs"
    ],
    "manual": [
      "Débloquer le Plateau ensoleillé"
    ],
    "characters": [
      "Mickey"
    ],
    "steps": [
      "Ouvrir le coffre magique de Mickey et examiner le souvenir",
      "Repérer le rideau cachant la porte dans le Château des rêves",
      "Parler à Mickey",
      "Trouver une aigue-marine",
      "Trouver un grenat",
      "Trouver une citrine",
      "Trouver une tourmaline",
      "Insérer les gemmes dans les emplacements de la porte",
      "Entrer et retrouver Mickey"
    ],
    "quantities": [
      null,
      null,
      null,
      1,
      1,
      1,
      1,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      "Aigue-marine",
      "Grenat",
      "Citrine",
      "Tourmaline",
      null,
      null
    ],
    "rewards": [
      "Fontaine féérique"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ]
  },
  {
    "id": "friendship-mickey-flower-power",
    "name": "Le pouvoir des fleurs",
    "villager": "Mickey",
    "category": "Quêtes amitié",
    "world": "Île de l’éternité",
    "level": null,
    "requires": [],
    "manual": [
      "Débloquer la Promenade dans les Méandres sauvages"
    ],
    "characters": [
      "Mickey"
    ],
    "steps": [
      "Cueillir des fleurs de verre bleues",
      "Cueillir des oiseaux de paradis oranges",
      "Cueillir des attrape-mouches vertes",
      "Remettre les fleurs à Mickey",
      "Offrir les fleurs à Merlin ou Ursula"
    ],
    "quantities": [
      6,
      6,
      6,
      null,
      null
    ],
    "resources": [
      "Fleur de verre bleue",
      "Oiseau de paradis orange",
      "Attrape-mouche verte",
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ]
  },
  {
    "id": "story-scrooge-rebuild-meadow",
    "name": "Reconstruction de la vallée : Prairie tranquille",
    "villager": "Picsou",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "level": null,
    "requires": [
      "L’amitié avant tout"
    ],
    "manual": [],
    "characters": [
      "Picsou"
    ],
    "steps": [
      "Décorer le biome Prairie tranquille avec des meubles",
      "Retrouver Picsou"
    ],
    "quantities": [
      10,
      null
    ],
    "resources": [
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
    ]
  },
  {
    "id": "story-scrooge-rebuild-beach",
    "name": "Reconstruction de la vallée : Plage enchantée",
    "villager": "Picsou",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "level": null,
    "requires": [
      "Avec de grands pouvoirs"
    ],
    "manual": [],
    "characters": [
      "Picsou"
    ],
    "steps": [
      "Décorer le biome Plage enchantée avec des meubles",
      "Retrouver Picsou"
    ],
    "quantities": [
      10,
      null
    ],
    "resources": [
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
    ]
  },
  {
    "id": "story-scrooge-rebuild-forest",
    "name": "Reconstruction de la vallée : Forêt du Courage",
    "villager": "Picsou",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "level": null,
    "requires": [],
    "manual": [
      "Terminer la quête Perdu dans le bosquet ténébreux"
    ],
    "characters": [
      "Picsou"
    ],
    "steps": [
      "Décorer le biome Forêt du Courage avec des meubles",
      "Retrouver Picsou"
    ],
    "quantities": [
      10,
      null
    ],
    "resources": [
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
    ]
  },
  {
    "id": "story-scrooge-rebuild-glade",
    "name": "Reconstruction de la vallée : Bayou de la Confiance",
    "villager": "Picsou",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "level": null,
    "requires": [],
    "manual": [
      "Terminer la quête La malédiction"
    ],
    "characters": [
      "Picsou"
    ],
    "steps": [
      "Décorer le biome Bayou de la Confiance avec des meubles",
      "Retrouver Picsou"
    ],
    "quantities": [
      10,
      null
    ],
    "resources": [
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
    ]
  },
  {
    "id": "story-scrooge-rebuild-plateau",
    "name": "Reconstruction de la vallée : Plateau ensoleillé",
    "villager": "Picsou",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "level": null,
    "requires": [],
    "manual": [
      "Terminer la quête Nature et soin"
    ],
    "characters": [
      "Picsou"
    ],
    "steps": [
      "Décorer le biome Plateau ensoleillé avec des meubles",
      "Retrouver Picsou"
    ],
    "quantities": [
      10,
      null
    ],
    "resources": [
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
    ]
  },
  {
    "id": "story-scrooge-rebuild-heights",
    "name": "Reconstruction de la vallée : Hauteurs glacées",
    "villager": "Picsou",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "level": null,
    "requires": [],
    "manual": [
      "Terminer la quête Le grand blizzard"
    ],
    "characters": [
      "Picsou"
    ],
    "steps": [
      "Décorer le biome Hauteurs glacées avec des meubles",
      "Retrouver Picsou"
    ],
    "quantities": [
      10,
      null
    ],
    "resources": [
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
    ]
  },
  {
    "id": "story-scrooge-rebuild-forgotten",
    "name": "Reconstruction de la vallée : Terres oubliées",
    "villager": "Picsou",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "level": null,
    "requires": [
      "Deux, trois choses à régler"
    ],
    "manual": [],
    "characters": [
      "Picsou"
    ],
    "steps": [
      "Décorer le biome Terres oubliées avec des meubles",
      "Retrouver Picsou"
    ],
    "quantities": [
      10,
      null
    ],
    "resources": [
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
    ]
  },
  {
    "id": "story-scrooge-new-adventures",
    "name": "C’est parti pour de nouvelles aventures",
    "villager": "Picsou",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "level": null,
    "requires": [],
    "manual": [
      "Accéder au Port antique"
    ],
    "characters": [
      "Picsou"
    ],
    "steps": [
      "Ramasser le panneau du magasin abandonné au Port antique",
      "Présenter le panneau à Picsou",
      "Extraire du quartz",
      "Extraire du cuivre",
      "Déterrer des perles",
      "Livrer les matériaux à Picsou",
      "Activer le panneau du magasin",
      "Parler à Picsou"
    ],
    "quantities": [
      null,
      null,
      15,
      25,
      24,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      "Quartz",
      "Cuivre",
      "Perle",
      null,
      null,
      null
    ],
    "rewards": [
      "Magasin de Picsou sur l’Île de l’éternité"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8"
    ]
  },
  {
    "id": "friendship-donald-sock-thief",
    "name": "Le voleur de chaussettes extraterrestre frappe encore !",
    "villager": "Donald",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "level": null,
    "requires": [
      "Le mystère des chaussettes volées"
    ],
    "manual": [
      "Attendre cinq jours après la première quête et trouver la deuxième chaussette"
    ],
    "characters": [
      "Donald",
      "Dingo"
    ],
    "steps": [
      "Ramasser la deuxième chaussette dans la Prairie tranquille",
      "Rapporter la chaussette à Dingo",
      "Enlever les déchets chez Dingo",
      "Récupérer la fourrure bleue",
      "Confier la fourrure à Donald"
    ],
    "quantities": [
      null,
      null,
      5,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5"
    ]
  },
  {
    "id": "friendship-donald-built-to-destroy",
    "name": "Fait pour tout détruire !",
    "villager": "Donald",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "level": null,
    "requires": [
      "Le voleur de chaussettes extraterrestre frappe encore !"
    ],
    "manual": [
      "Attendre cinq jours après la deuxième quête et trouver la troisième chaussette"
    ],
    "characters": [
      "Donald",
      "Mickey",
      "Kristoff",
      "Merlin"
    ],
    "steps": [
      "Ramasser la troisième chaussette",
      "Interroger Mickey",
      "Interroger Kristoff",
      "Rendre la chaussette à Merlin",
      "Débarrasser la bibliothèque de Merlin",
      "Ramasser la griffe mystérieuse",
      "Remettre la griffe à Donald",
      "Installer la balise sur le Rocher du Crâne",
      "Rencontrer Stitch",
      "Retourner voir Donald",
      "Placer la maison de Stitch",
      "Payer la construction de la maison",
      "Retrouver Stitch"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      5,
      null,
      null,
      null,
      null,
      null,
      null,
      10000,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "Stitch",
      "Réserve de chaussettes de Stitch"
    ],
    "unknown": false,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ]
  },
  {
    "id": "story-merlin-the-remembered",
    "name": "Le Remémoré",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "level": null,
    "requires": [
      "Le Château ténébreux"
    ],
    "manual": [],
    "characters": [],
    "unknown": false,
    "steps": [
      "Se diriger vers la lumière",
      "Échanger avec l’Oublié près du bac à sable",
      "Utiliser sa magie près du bac à sable",
      "Échanger avec l’Oublié sur le souvenir du bac à sable",
      "Rejoindre le lit",
      "Parler à l’Oublié près du lit",
      "Y concentrer sa magie",
      "Évoquer le souvenir du lit avec l’Oublié",
      "Rejoindre le bureau",
      "Parler à l’Oublié près du bureau",
      "Y concentrer sa magie",
      "Évoquer le souvenir du bureau avec l’Oublié",
      "Rejoindre la bibliothèque",
      "Parler à l’Oublié près de la bibliothèque",
      "Y concentrer sa magie",
      "Parler à l’Oublié"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "Fin de l’intrigue principale et générique"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s2-part2",
      "sandbox-after",
      "s3",
      "bed-before",
      "s3-part2",
      "bed-after",
      "s4",
      "desk-before",
      "s4-part2",
      "desk-after",
      "s5",
      "books-before",
      "s5-part2",
      "s6"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6"
    ],
    "stepAliases": {
      "s2-part2": "s2",
      "s3-part2": "s3",
      "s4-part2": "s4",
      "s5-part2": "s5"
    }
  },
  {
    "id": "story-merlin-the-memento",
    "name": "L’objet souvenir",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "level": null,
    "requires": [],
    "manual": [
      "Avoir obtenu un objet souvenir"
    ],
    "characters": [],
    "unknown": false,
    "steps": [
      "Avoir obtenu un premier objet souvenir (condition de déclenchement déjà remplie si la quête est disponible)",
      "Présenter cet objet à Merlin"
    ],
    "quantities": [
      null,
      null
    ],
    "resources": [
      null,
      null
    ],
    "rewards": [],
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
    ],
    "noRewardConfirmed": true
  },
  {
    "id": "story-merlin-the-moose-hunt",
    "name": "La Chasse à l’élan",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "level": null,
    "requires": [
      "L’objet souvenir"
    ],
    "manual": [
      "Avoir terminé les six quêtes d’origine des souvenirs (dont A Curious Dish de Lady)"
    ],
    "characters": [],
    "unknown": false,
    "steps": [
      "Discuter des objets souvenirs avec Merlin",
      "Réunir les six objets souvenirs (compteur global)",
      "Préparer : Machine à coudre de la peluche spéciale (Tristesse)",
      "Préparer : Journal secret (Jasmine)",
      "Préparer : Kaléidoscope (Alice)",
      "Préparer : Invitation d’anniversaire (La Belle et la Bête)",
      "Préparer : Photos instantanées nostalgiques (Cendrillon)",
      "Préparer : Collier de Pluto (Lady)",
      "Réunir des pierres",
      "Réunir des cristaux de Vitalys",
      "Retrouver Merlin dans les mines de Vitalys",
      "Suivre Mickey vers le portail",
      "Choisir Pluto comme compagnon actif",
      "Faire le point avec Merlin",
      "Installer l’étagère d’exposition dans la Vallée",
      "Terminer la discussion avec Merlin"
    ],
    "quantities": [
      null,
      6,
      null,
      null,
      null,
      null,
      null,
      null,
      15,
      10,
      null,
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
      null,
      null,
      null,
      null,
      null,
      "Pierre",
      "Cristal de Vitalys",
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "Pluto (compagnon)",
      "Étagère d’exposition"
    ],
    "stepIds": [
      "s1",
      "s2",
      "memento-1",
      "memento-2",
      "memento-3",
      "memento-4",
      "memento-5",
      "memento-6",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10"
    ],
    "stepAliases": {
      "memento-1": "s2",
      "memento-2": "s2",
      "memento-3": "s2",
      "memento-4": "s2",
      "memento-5": "s2",
      "memento-6": "s2"
    }
  },
  {
    "id": "story-merlin-on-the-path-of-stars",
    "name": "Sur la voie des étoiles",
    "category": "Quêtes histoires",
    "world": "Vallée",
    "villager": "Merlin",
    "level": null,
    "requires": [],
    "manual": [
      "Avoir accès à la quête dans le jeu"
    ],
    "characters": [
      "Mickey",
      "Dingo",
      "Picsou"
    ],
    "unknown": false,
    "steps": [
      "Discuter avec Merlin du Tableau des événements",
      "Installer le tableau dans la Vallée",
      "Revoir Merlin",
      "Consulter le Voyage de l’astronome depuis le tableau",
      "Récupérer les jetons du devoir d’installation",
      "Échanger des jetons contre une première récompense",
      "Discuter avec Merlin des fragments stellaires",
      "Obtenir quatre récompenses de la première page",
      "Revoir Merlin",
      "Porter un vêtement du Voyage de l’astronome",
      "Accomplir trois devoirs de routine",
      "Obtenir toutes les récompenses de cette voie",
      "Parler une dernière fois à Merlin"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      4,
      null,
      null,
      3,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "rewards": [
      "Accès au Tableau des événements"
    ],
    "description": "Cette quête concerne le Voyage de l’astronome, distinct des voies des étoiles saisonnières.",
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13"
    ]
  },
  {
    "id": "story-merlin-mysterious-mickey",
    "name": "Mickey mystérieux",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Merlin",
    "steps": [
      "Consulter Merlin au sujet des anomalies temporelles",
      "Interroger Mickey sur sa transformation",
      "Revenir auprès de Merlin",
      "Suivre Merlin jusqu’à la trappe de la Promenade, puis parler à Merlin",
      "Demander conseil à Oswald",
      "Consulter Raiponce",
      "Consulter Gaston",
      "Consulter EVE",
      "Consulter Mickey",
      "Refermer la faille de Raiponce (Utiliser ton imagination)",
      "Refermer la faille de Gaston (Utiliser ton imagination)",
      "Refermer la faille d’EVE (Utiliser ton imagination)",
      "Refermer la faille de Mickey (Utiliser ton imagination)",
      "Rejoindre Merlin",
      "Suivre Merlin jusqu’à l’entrée secrète du palais dans la Promenade",
      "Parler à Merlin"
    ],
    "requires": [
      "Le mystère monochrome"
    ],
    "manual": [
      "Terminer Une nouvelle directive (quête d’amitié d’EVE, niveau 2)",
      "Terminer Au centre de l’attention (quête d’amitié de Gaston, niveau 2)",
      "Terminer Les nombreuses dimensions d’Oswald",
      "Ouvrir la Promenade, le Bosquet et le Lagon"
    ],
    "characters": [
      "Rémy",
      "Oswald",
      "Mickey",
      "EVE",
      "Gaston",
      "Raiponce"
    ],
    "unknown": false,
    "rewards": [
      "500 Brume"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s3-part2",
      "s4",
      "s5",
      "s5-part2",
      "s5-part3",
      "s5-part4",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s10-part2",
      "s11"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11"
    ],
    "stepAliases": {
      "s3-part2": "s3",
      "s5-part2": "s5",
      "s5-part3": "s5",
      "s5-part4": "s5",
      "s10-part2": "s10"
    },
    "stepDependencies": {
      "9": [
        "story-imagination-rapunzel"
      ],
      "10": [
        "story-imagination-gaston"
      ],
      "11": [
        "story-imagination-eve"
      ],
      "12": [
        "story-imagination-mickey"
      ]
    }
  },
  {
    "id": "story-merlin-palace-of-time",
    "name": "Le Palais du Temps",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Merlin",
    "steps": [
      "Passer par la trappe de la Promenade",
      "Rétablir le pont grâce au premier sablier",
      "Ouvrir la première porte avec le second sablier",
      "Dans la pièce suivante, passer dans le passé et rétablir le circuit au sol",
      "Orienter le miroir deux fois, puis repasser au présent",
      "Franchir la porte et gagner la salle du trône en utilisant le dernier sablier",
      "Examiner la grille fermée pour déclencher Laboratoire de Jafar",
      "Récupérer la clé dans le laboratoire",
      "Ouvrir la grille et emprunter la faille temporelle"
    ],
    "requires": [
      "Mickey mystérieux"
    ],
    "manual": [],
    "characters": [],
    "unknown": false,
    "rewards": [
      "500 Brume"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "stepDependencies": {
      "7": [
        "story-merlin-jafar-laboratory"
      ]
    },
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9"
    ]
  },
  {
    "id": "story-merlin-jafar-laboratory",
    "name": "Laboratoire de Jafar",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Merlin",
    "steps": [
      "Chercher la clé dans l’aile ouest du palais",
      "Monter jusqu’au corbeau et lire les indications près de lui",
      "Prendre une carotte et une tomate mûres dans le passé",
      "Prendre un poisson et une palourde avariés dans le présent",
      "Préparer le repas du corbeau et le lui apporter",
      "Installer la bobine récupérée sur le socle inférieur",
      "Faire tourner le support du circuit au sol",
      "Dans le passé, orienter le miroir deux fois",
      "Repasser au présent et récupérer la clé derrière la porte",
      "Déverrouiller la grille de la salle du trône"
    ],
    "requires": [
      "Mickey mystérieux"
    ],
    "manual": [
      "Avoir atteint la grille verrouillée pendant Le Palais du Temps"
    ],
    "characters": [],
    "unknown": false,
    "rewards": [
      "500 Brume"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10"
    ]
  },
  {
    "id": "story-merlin-now-and-then",
    "name": "Le passé et le présent",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Merlin",
    "steps": [
      "Explorer l’île monochrome et retrouver Mickey",
      "Ramasser le projecteur près de Mickey et le lui remettre",
      "Briser le rocher de la plage pour obtenir la lanterne de Raiponce",
      "Pêcher la clé du coffre près de la plage",
      "Dégager la grotte et récupérer le bateau de Gaston dans le coffre",
      "Briser le rocher en haut de l’île et creuser pour retrouver le chariot de Mickey",
      "Remettre les trois objets à Mickey",
      "Rejoindre la salle du trône et confronter Jafar",
      "Échanger avec Mickey",
      "Ramasser la lampe de Jafar",
      "Récupérer l’Étincelle de l’imagination",
      "Parler à Merlin dans le palais puis à l’extérieur"
    ],
    "requires": [
      "Le Palais du Temps",
      "Laboratoire de Jafar"
    ],
    "manual": [],
    "characters": [],
    "unknown": false,
    "rewards": [
      "1 000 Brume",
      "Bateau à vapeur de Mickey",
      "Style de rêve de Mickey (bateau à vapeur)",
      "Lampe de Jafar"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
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
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
    ]
  },
  {
    "id": "friendship-merlin-magic-of-friendship",
    "name": "La magie de l’amitié",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Parler à Merlin",
      "Demander à un villageois de niveau 7 ou plus de récupérer une ressource",
      "Le lendemain, récupérer la ressource auprès de ce villageois",
      "Retourner voir Merlin",
      "Atteindre le niveau 10 avec un villageois",
      "Remplir la jauge de meilleur ami par des interactions (cadeaux favoris, discussion), puis passer du temps avec ce villageois lorsque son aura est active",
      "Revenir auprès de Merlin"
    ],
    "requires": [],
    "characters": [
      "Merlin"
    ],
    "manual": [],
    "unknown": false,
    "rewards": [],
    "quantities": [
      null,
      null,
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
      null,
      null,
      null,
      null
    ],
    "unknown_title": true,
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7"
    ],
    "noRewardConfirmed": true,
    "description": "Cette quête présente les avantages de l’amitié : déplacement rapide, collecte par les villageois, aura de meilleur ami et énergie quotidienne illimitée."
  },
  {
    "id": "daily-merlin-valley-valentines",
    "name": "Valentins de la Vallée : Merlin",
    "category": "Quêtes quotidiennes",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Réunir 5 éclats de rêve",
      "Réunir 5 fioles vides",
      "Remettre le matériel de recherche à Merlin"
    ],
    "requires": [],
    "characters": [
      "Merlin"
    ],
    "manual": [
      "L’événement Valentins de la Vallée est actif et cette mission est proposée aujourd’hui"
    ],
    "unknown": false,
    "rewards": [
      "Chocolats en forme de cœur"
    ],
    "quantities": [
      5,
      5,
      null
    ],
    "resources": [
      "Éclat de rêve",
      "Fiole vide",
      null
    ],
    "event": true,
    "recurring": true,
    "stepIds": [
      "s1",
      "s2",
      "s3"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3"
    ]
  },
  {
    "id": "event-merlin-picture-pursuit",
    "name": "Chasse aux photos : Merlin",
    "category": "Quêtes amitié",
    "world": "Vallée",
    "villager": "Merlin",
    "steps": [
      "Photographier les 4 motifs de morse dans le Château des rêves : pilier à gauche de l’entrée, près de la porte secrète de Mickey, au-dessus de l’accès au port de poussière d’étoile côté gauche, pilier à droite de l’escalier au dernier étage",
      "Retourner voir Merlin"
    ],
    "requires": [],
    "characters": [
      "Merlin"
    ],
    "manual": [
      "L’événement Chasse aux photos est actif et la quête est proposée"
    ],
    "unknown": false,
    "rewards": [
      "Sac de motif (motif de Merlin en morse)"
    ],
    "quantities": [
      4,
      null
    ],
    "resources": [
      null,
      null
    ],
    "event": true,
    "stepIds": [
      "s1",
      "s2"
    ],
    "legacyStepIds": [
      "s1",
      "s2"
    ]
  },
  {
    "id": "story-imagination-rapunzel",
    "name": "Utilise ton imagination : Raiponce",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Raiponce",
    "steps": [
      "Suivre Raiponce vers la faille près de l’île du cadran solaire",
      "Récolter du bois tropical",
      "Récolter du bambou",
      "Préparer des cordes",
      "Fabriquer une lanterne flottante",
      "Avoir la lanterne dans son inventaire",
      "Remettre la lanterne à Raiponce",
      "Demander son souhait à Mickey",
      "Demander son souhait à Gaston",
      "Demander son souhait à Oswald",
      "Demander son souhait à EVE",
      "Retourner voir Raiponce",
      "La suivre jusqu’à la faille",
      "Parler à Raiponce"
    ],
    "quantities": [
      null,
      25,
      10,
      3,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "resources": [
      null,
      "Bois tropical",
      "Bambou",
      "Corde",
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "requires": [],
    "characters": [
      "Raiponce"
    ],
    "unknown": false,
    "rewards": [
      "500 points d’amitié",
      "500 Brume"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14"
    ],
    "startedRequires": [
      "story-merlin-mysterious-mickey"
    ]
  },
  {
    "id": "story-imagination-gaston",
    "name": "Utilise ton imagination : Gaston",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Gaston",
    "steps": [
      "Suivre Gaston vers la faille de son camp",
      "Parler à Oswald",
      "Retourner voir Gaston",
      "Suivre Gaston vers le lieu de son naufrage",
      "Parler à Gaston",
      "Suivre Gaston vers les hauteurs",
      "Parler à Gaston",
      "Récolter du bois tendre",
      "Préparer du verre",
      "Remettre les matériaux à Gaston",
      "Le suivre jusqu’à la faille du camp",
      "Parler à Gaston"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      20,
      8,
      null,
      null,
      null
    ],
    "resources": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      "Bois tendre",
      "Verre",
      null,
      null,
      null
    ],
    "requires": [],
    "characters": [
      "Gaston"
    ],
    "unknown": false,
    "rewards": [
      "500 points d’amitié",
      "500 Brume"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12"
    ],
    "startedRequires": [
      "story-merlin-mysterious-mickey"
    ]
  },
  {
    "id": "story-imagination-eve",
    "name": "Utilise ton imagination : EVE",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "EVE",
    "steps": [
      "Entrer dans les ruines antiques des quais",
      "Suivre EVE jusqu’à la faille",
      "Parler à WALL-E",
      "Avoir le projecteur dans son inventaire",
      "Apporter le projecteur à EVE",
      "Photographier EVE et WALL-E ensemble dans les ruines antiques",
      "Photographier EVE et WALL-E ensemble chez WALL-E",
      "Photographier EVE et WALL-E ensemble chez EVE",
      "Récolter des débris de plastique",
      "Préparer des pièces mécaniques",
      "Fabriquer la bobine de film",
      "Avoir la bobine dans son inventaire",
      "Remettre la bobine à EVE",
      "Retrouver les deux robots près de la faille",
      "Parler à EVE"
    ],
    "quantities": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      8,
      3,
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
      null,
      null,
      null,
      null,
      null,
      "Débris de plastique",
      "Pièces mécaniques",
      null,
      null,
      null,
      null,
      null
    ],
    "requires": [],
    "characters": [
      "EVE"
    ],
    "unknown": false,
    "rewards": [
      "500 points d’amitié",
      "500 Brume"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14",
      "s15"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14",
      "s15"
    ],
    "startedRequires": [
      "story-merlin-mysterious-mickey"
    ]
  },
  {
    "id": "story-imagination-mickey",
    "name": "Utilise ton imagination : Mickey",
    "category": "Quêtes histoires",
    "world": "Île de l’éternité",
    "villager": "Mickey",
    "steps": [
      "Suivre Mickey vers la faille de la plage isolée",
      "Préparer des lingots de laiton",
      "Préparer des lingots de bronze",
      "Fabriquer le chariot à hot-dogs",
      "Avoir le chariot dans son inventaire",
      "Remettre le chariot à Mickey",
      "Rassembler Gibier",
      "Rassembler Volaille",
      "Rassembler Porc",
      "Rassembler Blé",
      "Rassembler Sauce Toon",
      "Cuisiner des hot-dogs",
      "Avoir les hot-dogs dans son inventaire",
      "Apporter les hot-dogs à Mickey",
      "Suivre Mickey jusqu’à la faille",
      "Parler à Mickey"
    ],
    "quantities": [
      null,
      8,
      8,
      null,
      null,
      null,
      2,
      2,
      2,
      2,
      2,
      2,
      2,
      null,
      null,
      null
    ],
    "resources": [
      null,
      "Lingot de laiton",
      "Lingot de bronze",
      null,
      null,
      null,
      "Gibier",
      "Volaille",
      "Porc",
      "Blé",
      "Sauce Toon",
      null,
      null,
      null,
      null,
      null
    ],
    "requires": [],
    "characters": [
      "Mickey"
    ],
    "unknown": false,
    "rewards": [
      "500 points d’amitié",
      "500 Brume"
    ],
    "stepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14",
      "s15",
      "s16"
    ],
    "legacyStepIds": [
      "s1",
      "s2",
      "s3",
      "s4",
      "s5",
      "s6",
      "s7",
      "s8",
      "s9",
      "s10",
      "s11",
      "s12",
      "s13",
      "s14",
      "s15",
      "s16"
    ],
    "startedRequires": [
      "story-merlin-mysterious-mickey"
    ]
  }
];
