export default [
  {
    id: 'pri-01', category: 'priorites', difficulty: 'facile',
    question: "Dans un carrefour sans panneau ni marquage au sol, qui est prioritaire ?",
    answers: ["Le véhicule venant de la gauche", "Le véhicule venant de la droite", "Le véhicule le plus rapide"],
    correct: 1,
    explanation: "En l'absence de toute signalisation, la règle de la priorité à droite s'applique : le véhicule arrivant de la droite est prioritaire."
  },
  {
    id: 'pri-02', category: 'priorites', difficulty: 'moyen',
    question: "En France, dans un rond-point (giratoire) classique, qui est prioritaire ?",
    answers: ["Les véhicules qui entrent dans le giratoire", "Les véhicules déjà engagés dans l'anneau", "Cela dépend uniquement de la vitesse de chacun"],
    correct: 1,
    explanation: "Sauf signalisation contraire, les véhicules circulant déjà dans l'anneau du giratoire sont prioritaires sur ceux qui souhaitent y entrer."
  },
  {
    id: 'pri-03', category: 'priorites', difficulty: 'moyen',
    question: "Un panneau losange jaune signifie :",
    answers: ["Vous circulez sur une route à caractère prioritaire", "Vous devez céder le passage à droite", "Fin de chaussée à sens unique"],
    correct: 0,
    explanation: "Le losange jaune indique que vous êtes sur une route bénéficiant d'une priorité sur les intersections rencontrées, tant que ce panneau n'est pas annulé."
  },
  {
    id: 'pri-04', category: 'priorites', difficulty: 'moyen',
    question: "Le panneau losange jaune barré d'une diagonale noire signifie :",
    answers: ["Début de la priorité", "Fin de la priorité : retour à la règle de la priorité à droite", "Interdiction de tourner à gauche"],
    correct: 1,
    explanation: "Ce panneau annule la priorité accordée précédemment : à la prochaine intersection non signalée, la priorité à droite s'applique de nouveau."
  },
  {
    id: 'pri-05', category: 'priorites', difficulty: 'facile',
    question: "Vous sortez d'un chemin privé ou d'un parking pour rejoindre une route. Vous devez :",
    answers: ["Céder le passage à tous les usagers de la route", "Avoir la priorité car vous rejoignez la circulation", "Klaxonner puis vous insérer"],
    correct: 0,
    explanation: "En sortant d'un accès privé, d'un chemin ou d'un parking, vous devez impérativement céder le passage à tous les usagers circulant déjà sur la route."
  },
  {
    id: 'pri-06', category: 'priorites', difficulty: 'moyen',
    question: "Vous souhaitez tourner à gauche à une intersection avec un feu vert. Un véhicule arrive en face et continue tout droit. Qui est prioritaire ?",
    answers: ["Vous, car vous êtes arrivé le premier", "Le véhicule qui vient en face et continue tout droit", "Celui qui klaxonne en premier"],
    correct: 1,
    explanation: "Même au feu vert, un véhicule qui tourne à gauche doit céder le passage aux véhicules venant en sens inverse et continuant tout droit."
  },
  {
    id: 'pri-07', category: 'priorites', difficulty: 'facile',
    question: "À un croisement avec une voie de tramway, la règle générale est :",
    answers: ["Le tramway est prioritaire", "Le tramway doit céder le passage aux véhicules", "Le premier arrivé est prioritaire"],
    correct: 0,
    explanation: "Le tramway bénéficie d'une priorité générale sur les autres usagers, sauf signalisation spécifique contraire (feu, stop, etc.)."
  },
  {
    id: 'pri-08', category: 'priorites', difficulty: 'facile',
    question: "Au feu vert, le carrefour que vous devez traverser est déjà encombré par d'autres véhicules. Vous devez :",
    answers: ["Vous engager quand même car le feu est vert", "Ne pas vous engager pour éviter de bloquer le carrefour", "Klaxonner pour faire avancer les autres"],
    correct: 1,
    explanation: "Même au feu vert, il ne faut jamais s'engager dans un carrefour si cela risque d'y immobiliser votre véhicule et de bloquer la circulation transversale."
  },
  {
    id: 'pri-09', category: 'priorites', difficulty: 'difficile',
    question: "Deux véhicules arrivent en même temps à une intersection non prioritaire en forme de T, l'un sur la route qui se termine, l'autre sur la route continue. Qui est prioritaire ?",
    answers: ["Le véhicule circulant sur la voie qui continue", "Le véhicule circulant sur la voie qui se termine", "Celui venant de la droite dans tous les cas"],
    correct: 0,
    explanation: "Sur une intersection en T sans signalisation, l'usager circulant sur la voie qui se poursuit est prioritaire sur celui circulant sur la voie qui se termine (celui-ci est considéré comme débouchant)."
  },
  {
    id: 'pri-10', category: 'priorites', difficulty: 'moyen',
    question: "Un panneau STOP est implanté à une intersection où la priorité à droite s'appliquerait normalement. Vous devez :",
    answers: ["Respecter la priorité à droite et ignorer le panneau", "Respecter le panneau STOP : arrêt obligatoire", "Choisir la règle la plus simple à appliquer"],
    correct: 1,
    explanation: "La signalisation verticale (comme un STOP) prime toujours sur la règle générale de la priorité à droite."
  },
  {
    id: 'pri-11', category: 'priorites', difficulty: 'moyen',
    image: 'crossroad-priority',
    question: "Sur cette intersection sans signalisation, votre véhicule (bleu) arrive en même temps que le véhicule rouge situé à votre droite. Quel véhicule doit passer en premier ?",
    answers: ["Le véhicule bleu (vous)", "Le véhicule rouge, venant de la droite", "Celui qui klaxonne en premier"],
    correct: 1,
    explanation: "En l'absence de signalisation, la priorité à droite s'applique : le véhicule rouge, arrivant de votre droite, doit passer en premier."
  },
  {
    id: 'pri-12', category: 'priorites', difficulty: 'moyen',
    image: 'roundabout',
    question: "Vous vous apprêtez à entrer dans ce giratoire. Un véhicule (orange) circule déjà dans l'anneau. Que devez-vous faire ?",
    answers: ["Entrer directement, vous êtes prioritaire", "Céder le passage au véhicule déjà engagé dans l'anneau", "Klaxonner pour qu'il vous laisse entrer"],
    correct: 1,
    explanation: "Sauf signalisation contraire, les véhicules déjà engagés dans l'anneau d'un giratoire sont prioritaires sur ceux qui souhaitent y entrer."
  }
];
