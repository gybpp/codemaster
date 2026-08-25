export const MODES = {
  classique: {
    key: 'classique', icon: '🎯', label: 'Classique',
    desc: '40 questions, obtenez le meilleur score possible.',
    questionCount: 40, lives: 3, timerSeconds: null, unlockLevel: 0
  },
  chrono: {
    key: 'chrono', icon: '⏱️', label: 'Chrono',
    desc: '10 secondes par question. Plus vous êtes rapide, plus vous gagnez de points.',
    questionCount: 40, lives: 3, timerSeconds: 10, unlockLevel: 0
  },
  survie: {
    key: 'survie', icon: '💀', label: 'Survie',
    desc: 'Une seule vie. La moindre erreur met fin à la partie.',
    questionCount: 999, lives: 1, timerSeconds: null, unlockLevel: 1
  },
  entrainement: {
    key: 'entrainement', icon: '📖', label: 'Entraînement',
    desc: 'Vies illimitées. Prenez le temps de lire chaque explication.',
    questionCount: 40, lives: Infinity, timerSeconds: null, unlockLevel: 0
  },
  examen: {
    key: 'examen', icon: '📝', label: 'Examen',
    desc: "40 questions dans les conditions proches de l'examen officiel.",
    questionCount: 40, lives: Infinity, timerSeconds: 45, unlockLevel: 2, isExam: true, examPassThreshold: 35
  }
};

export const MODE_ORDER = ['classique', 'chrono', 'survie', 'entrainement', 'examen'];
