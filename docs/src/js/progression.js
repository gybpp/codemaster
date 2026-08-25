// Système de niveaux et d'XP.
export const LEVELS = [
  { level: 1, title: 'Élève conducteur', xpRequired: 0 },
  { level: 2, title: 'Apprenti',         xpRequired: 150 },
  { level: 3, title: 'Conducteur',       xpRequired: 400 },
  { level: 4, title: 'Conducteur confirmé', xpRequired: 900 },
  { level: 5, title: 'Expert',           xpRequired: 1800 }
];

export function getLevelInfo(xp) {
  let current = LEVELS[0];
  let next = LEVELS[1] || null;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].xpRequired) {
      current = LEVELS[i];
      next = LEVELS[i + 1] || null;
    }
  }
  const xpIntoLevel = xp - current.xpRequired;
  const xpForNext = next ? next.xpRequired - current.xpRequired : 0;
  const progress = next ? Math.min(1, xpIntoLevel / xpForNext) : 1;
  return {
    level: current.level,
    title: current.title,
    xp,
    xpIntoLevel,
    xpForNext,
    progress,
    isMax: !next
  };
}

export function computeXpGain({ score, correctCount, totalQuestions, bestCombo }) {
  const base = Math.round(score * 0.12);
  const accuracyBonus = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 40) : 0;
  const comboBonus = Math.min(bestCombo * 4, 40);
  return Math.max(5, base + accuracyBonus + comboBonus);
}

export function isCategoryUnlocked(unlockLevel, playerLevel) {
  return playerLevel - 1 >= unlockLevel;
}
