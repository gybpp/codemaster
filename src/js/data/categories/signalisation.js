export default [
  {
    id: 'sig-01', category: 'signalisation', difficulty: 'facile',
    question: "Vous arrivez devant un panneau STOP. Que devez-vous faire ?",
    image: 'stop',
    answers: ["Ralentir fortement puis passer si la voie semble libre", "Marquer un arrêt total, puis céder le passage à toute la circulation", "Accélérer pour dégager rapidement le carrefour"],
    correct: 1,
    explanation: "Le panneau STOP impose un arrêt complet, même si la voie paraît libre. Vous devez ensuite céder le passage à tous les usagers avant de repartir."
  },
  {
    id: 'sig-02', category: 'signalisation', difficulty: 'facile',
    question: "Que signifie un panneau triangulaire à bordure rouge ?",
    image: 'danger',
    answers: ["Une interdiction", "Un danger à proximité", "Une indication utile"],
    correct: 1,
    explanation: "Les panneaux triangulaires à bordure rouge sont des panneaux de danger : ils annoncent un risque particulier sur la route à venir (virage, chaussée glissante, animaux, etc.)."
  },
  {
    id: 'sig-03', category: 'signalisation', difficulty: 'moyen',
    question: "Devant un panneau « Cédez le passage », vous devez :",
    image: 'yield',
    answers: ["Vous arrêter obligatoirement, même sans véhicule en approche", "Ralentir et laisser passer les véhicules prioritaires, sans arrêt obligatoire si la voie est libre", "Accélérer pour vous insérer avant les autres véhicules"],
    correct: 1,
    explanation: "Contrairement au STOP, le panneau « Cédez le passage » n'impose pas d'arrêt obligatoire : il faut ralentir et laisser la priorité aux véhicules déjà engagés, en s'arrêtant seulement si nécessaire."
  },
  {
    id: 'sig-04', category: 'signalisation', difficulty: 'facile',
    question: "Un panneau rond à fond blanc bordé de rouge avec un chiffre indique :",
    answers: ["Une vitesse conseillée", "Une vitesse maximale autorisée", "Une distance jusqu'à la prochaine ville"],
    correct: 1,
    explanation: "Les panneaux ronds à fond blanc et liseré rouge sont des panneaux d'interdiction. Avec un chiffre, ils indiquent la vitesse maximale autorisée à ne pas dépasser."
  },
  {
    id: 'sig-05', category: 'signalisation', difficulty: 'moyen',
    question: "Un panneau rond bleu avec une flèche blanche signifie généralement :",
    answers: ["Une obligation à suivre (ex : direction obligatoire)", "Une interdiction de circuler", "Un simple conseil sans caractère obligatoire"],
    correct: 0,
    explanation: "Les panneaux ronds à fond bleu sont des panneaux d'obligation. Une flèche blanche impose par exemple la direction à suivre au carrefour."
  },
  {
    id: 'sig-06', category: 'signalisation', difficulty: 'facile',
    question: "Une ligne continue au sol sur votre voie signifie :",
    answers: ["Vous pouvez dépasser si la voie est dégagée", "Il est interdit de la franchir ou de la chevaucher", "Elle indique uniquement une zone de stationnement"],
    correct: 1,
    explanation: "Une ligne continue ne doit jamais être franchie ni chevauchée, sauf cas exceptionnel (accès à une propriété par exemple). Elle interdit notamment le dépassement."
  },
  {
    id: 'sig-07', category: 'signalisation', difficulty: 'moyen',
    question: "Une ligne discontinue séparant deux voies de circulation en sens inverse signifie :",
    answers: ["Le dépassement est interdit en toutes circonstances", "Le dépassement est autorisé si la visibilité et la sécurité le permettent", "Elle n'a qu'une valeur décorative"],
    correct: 1,
    explanation: "La ligne discontinue autorise le franchissement, notamment pour dépasser, à condition que la visibilité soit suffisante et que la manœuvre ne mette personne en danger."
  },
  {
    id: 'sig-08', category: 'signalisation', difficulty: 'facile',
    question: "Un panneau rond à fond blanc barré d'une diagonale grise/noire signifie :",
    answers: ["Début d'une nouvelle interdiction", "Fin d'une interdiction ou prescription précédente", "Obligation de s'arrêter"],
    correct: 1,
    explanation: "Un panneau barré en diagonale indique la fin de la prescription précédemment signalée (ex : fin de limitation de vitesse)."
  },
  {
    id: 'sig-09', category: 'signalisation', difficulty: 'moyen',
    question: "Un panneau rond rouge avec une barre horizontale blanche au centre signifie :",
    answers: ["Sens interdit à tous les véhicules", "Sens unique autorisé", "Stationnement interdit"],
    correct: 0,
    explanation: "Ce panneau signale une voie en sens interdit : il est formellement interdit de s'y engager, quel que soit le véhicule."
  },
  {
    id: 'sig-10', category: 'signalisation', difficulty: 'difficile',
    question: "Un panneau carré ou rectangulaire à fond bleu (hors autoroute) sert généralement à :",
    answers: ["Signaler un danger imminent", "Donner une indication utile (parking, hôpital, direction...)", "Imposer un arrêt obligatoire"],
    correct: 1,
    explanation: "Les panneaux carrés ou rectangulaires bleus sont des panneaux d'indication : ils informent l'usager (parking, sens giratoire, service d'urgence, etc.) sans imposer d'obligation stricte de comportement."
  }
];
