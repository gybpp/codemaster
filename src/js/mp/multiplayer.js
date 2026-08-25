import { MultiplayerConnection } from './net.js';
import { getQuestionsForCategory } from '../data/questions.js';

const DIFFICULTY_POINTS = { facile: 80, moyen: 100, difficile: 130 };
const QUESTION_COUNT = 20;
const TEAM_LIVES = 3;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export class MultiplayerGame {
  constructor() {
    this.net = new MultiplayerConnection();
    this.role = null; // 'host' | 'guest'
    this.myName = 'Joueur';
    this.peerName = 'Coéquipier';
    this.state = null;

    this.onStateChange = null;
    this.onPeerReady = null;
    this.onPeerLeft = null;
    this.onError = null;
    this.onRemoteMove = null;

    this.net.onData = (msg) => this._handleMessage(msg);
    this.net.onClose = () => { if (this.onPeerLeft) this.onPeerLeft(); };
    this.net.onError = (err) => { if (this.onError) this.onError(err); };
  }

  async createRoom(name) {
    this.role = 'host';
    this.myName = name || 'Hôte';
    const code = await this.net.hostRoom();
    this.net.onOpen = () => {
      this.net.send({ t: 'hello', name: this.myName });
    };
    return code;
  }

  async joinRoom(code, name) {
    this.role = 'guest';
    this.myName = name || 'Invité';
    await this.net.joinRoom(code);
    this.net.send({ t: 'hello', name: this.myName });
  }

  _handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    switch (msg.t) {
      case 'hello':
        this.peerName = msg.name || this.peerName;
        if (this.onPeerReady) this.onPeerReady(this.peerName);
        break;
      case 'vote':
        if (this.role === 'host') this._applyVote(msg.who, msg.doorIndex);
        break;
      case 'continueRequest':
        if (this.role === 'host') this._advance();
        break;
      case 'move':
        if (this.onRemoteMove) this.onRemoteMove(msg.x, msg.z);
        break;
      case 'state':
        if (this.role === 'guest') {
          this.state = msg.state;
          if (this.onStateChange) this.onStateChange(this.state);
        }
        break;
      default:
        break;
    }
  }

  // --- côté hôte : logique faisant autorité ---
  startGame(categoryKey) {
    if (this.role !== 'host') return;
    const pool = getQuestionsForCategory(categoryKey);
    const shuffled = shuffle(pool);
    const questions = [];
    for (let i = 0; i < QUESTION_COUNT; i++) questions.push(shuffled[i % shuffled.length]);

    this.state = {
      phase: 'voting',
      index: 0,
      total: questions.length,
      category: categoryKey,
      questions,
      question: questions[0],
      votes: { p1: null, p2: null },
      score: 0,
      lives: TEAM_LIVES,
      combo: 0,
      bestCombo: 0,
      correctCount: 0,
      wrongCount: 0,
      lastResult: null,
      hostName: this.myName,
      guestName: this.peerName
    };
    this._broadcast();
  }

  castVote(doorIndex) {
    const who = this.role === 'host' ? 'p1' : 'p2';
    if (this.role === 'host') {
      this._applyVote(who, doorIndex);
    } else {
      this.net.send({ t: 'vote', who, doorIndex });
      // affichage optimiste local en attendant l'écho de l'hôte
      if (this.state) {
        this.state = { ...this.state, votes: { ...this.state.votes, p2: doorIndex } };
        if (this.onStateChange) this.onStateChange(this.state);
      }
    }
  }

  sendMove(x, z) {
    this.net.send({ t: 'move', x, z });
  }

  requestContinue() {
    if (this.role === 'host') {
      this._advance();
    } else {
      this.net.send({ t: 'continueRequest' });
    }
  }

  _applyVote(who, doorIndex) {
    if (!this.state || this.state.phase !== 'voting') return;
    this.state.votes = { ...this.state.votes, [who]: doorIndex };
    const { p1, p2 } = this.state.votes;
    if (p1 != null && p2 != null) {
      if (p1 === p2) {
        this._resolve(p1);
        return;
      }
    }
    this._broadcast();
  }

  _resolve(chosenIndex) {
    const q = this.state.question;
    const isCorrect = chosenIndex === q.correct;
    let pointsEarned = 0;
    if (isCorrect) {
      this.state.combo += 1;
      this.state.bestCombo = Math.max(this.state.bestCombo, this.state.combo);
      const multiplier = Math.min(this.state.combo, 5);
      const base = DIFFICULTY_POINTS[q.difficulty] || 100;
      pointsEarned = base * multiplier;
      this.state.score += pointsEarned;
      this.state.correctCount += 1;
    } else {
      this.state.combo = 0;
      this.state.wrongCount += 1;
      this.state.lives -= 1;
    }
    this.state.phase = 'resolved';
    this.state.lastResult = {
      isCorrect,
      chosenIndex,
      correctIndex: q.correct,
      pointsEarned,
      explanation: q.explanation
    };
    this._broadcast();
  }

  _advance() {
    if (!this.state || this.state.phase !== 'resolved') return;
    if (this.state.lives <= 0 || this.state.index + 1 >= this.state.total) {
      this.state.phase = 'gameover';
      this._broadcast();
      return;
    }
    this.state.index += 1;
    this.state.question = this.state.questions[this.state.index];
    this.state.votes = { p1: null, p2: null };
    this.state.phase = 'voting';
    this.state.lastResult = null;
    this._broadcast();
  }

  _broadcast() {
    this.net.send({ t: 'state', state: this.state });
    if (this.onStateChange) this.onStateChange(this.state);
  }

  leave() {
    this.net.destroy();
  }
}
