import { getQuestionsForCategory } from './data/questions.js';
import { MODES } from './modes.js';

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const DIFFICULTY_POINTS = { facile: 80, moyen: 100, difficile: 130 };

export class GameSession {
  constructor(modeKey, categoryKey) {
    this.mode = MODES[modeKey];
    this.modeKey = modeKey;
    this.categoryKey = categoryKey;

    const pool = getQuestionsForCategory(categoryKey);
    this.pool = pool;
    this.queue = shuffle(pool);
    this.queueIndex = 0;

    this.effectiveTotal = this.mode.key === 'survie' ? Infinity : this.mode.questionCount;

    this.currentIndex = 0; // nombre de questions déjà posées
    this.score = 0;
    this.lives = this.mode.lives;
    this.combo = 0;
    this.bestCombo = 0;
    this.correctCount = 0;
    this.wrongCount = 0;
    this.perCategoryDelta = {};
    this.responseTimes = [];
    this.finished = false;
    this.currentQuestion = null;
  }

  hasNext() {
    if (this.mode.key === 'survie') return this.lives > 0 && this.pool.length > 0;
    return this.currentIndex < this.effectiveTotal && this.lives > 0;
  }

  nextQuestion() {
    if (this.pool.length === 0) return null;
    if (this.queueIndex >= this.queue.length) {
      this.queue = shuffle(this.pool);
      this.queueIndex = 0;
    }
    const q = this.queue[this.queueIndex];
    this.queueIndex++;
    this.currentIndex++;
    this.currentQuestion = q;
    this.questionStartedAt = performance.now();
    return q;
  }

  answer(choiceIndex, timeRemainingRatio = 1) {
    const q = this.currentQuestion;
    const isCorrect = choiceIndex === q.correct;
    const responseMs = performance.now() - this.questionStartedAt;
    this.responseTimes.push(responseMs);

    if (!this.perCategoryDelta[q.category]) this.perCategoryDelta[q.category] = { correct: 0, total: 0 };
    this.perCategoryDelta[q.category].total += 1;

    let pointsEarned = 0;
    if (isCorrect) {
      this.combo += 1;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      const multiplier = Math.min(this.combo, 5);
      const base = DIFFICULTY_POINTS[q.difficulty] || 100;
      let speedBonus = 0;
      if (this.mode.timerSeconds) {
        speedBonus = Math.round(base * 0.5 * Math.max(0, timeRemainingRatio));
      }
      pointsEarned = base * multiplier + speedBonus;
      this.score += pointsEarned;
      this.correctCount += 1;
      this.perCategoryDelta[q.category].correct += 1;
    } else {
      this.combo = 0;
      this.wrongCount += 1;
      if (this.lives !== Infinity) this.lives -= 1;
    }

    if (this.currentIndex >= this.effectiveTotal || this.lives <= 0) {
      this.finished = true;
    }

    return { isCorrect, pointsEarned, combo: this.combo, lives: this.lives, gameOver: this.lives <= 0 };
  }

  isGameOver() {
    return this.lives <= 0;
  }

  getAvgResponseMs() {
    if (this.responseTimes.length === 0) return 0;
    return this.responseTimes.reduce((a, b) => a + b, 0) / this.responseTimes.length;
  }

  getAccuracy() {
    const total = this.correctCount + this.wrongCount;
    return total === 0 ? 0 : Math.round((this.correctCount / total) * 100);
  }
}
