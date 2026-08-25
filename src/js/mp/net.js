// Couche réseau du mode multijoueur : connexion pair-à-pair via PeerJS (WebRTC).
// L'hôte crée une "salle" avec un code court ; l'invité rejoint avec ce code.
// window.Peer est fourni par src/js/vendor/peerjs.min.js (chargé en <script> classique avant app.js).

const ROOM_PREFIX = 'codemaster-room-';

function randomCode(length = 5) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sans caractères ambigus
  let out = '';
  for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export class MultiplayerConnection {
  constructor() {
    this.peer = null;
    this.conn = null;
    this.role = null; // 'host' | 'guest'
    this.roomCode = null;
    this.onData = null;
    this.onOpen = null;
    this.onClose = null;
    this.onError = null;
  }

  _wireConnection(conn) {
    this.conn = conn;
    conn.on('open', () => { if (this.onOpen) this.onOpen(); });
    conn.on('data', (data) => { if (this.onData) this.onData(data); });
    conn.on('close', () => { if (this.onClose) this.onClose(); });
    conn.on('error', (err) => { if (this.onError) this.onError(err); });
  }

  hostRoom() {
    return new Promise((resolve, reject) => {
      const code = randomCode();
      const peer = new window.Peer(ROOM_PREFIX + code, {
        debug: 0,
        config: {
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' }
          ]
        }
      });
      this.peer = peer;
      this.role = 'host';
      this.roomCode = code;

      const timeout = setTimeout(() => reject(new Error('Délai dépassé pour créer la salle.')), 15000);

      peer.on('open', () => {
        clearTimeout(timeout);
        resolve(code);
      });
      peer.on('connection', (conn) => {
        this._wireConnection(conn);
      });
      peer.on('error', (err) => {
        clearTimeout(timeout);
        if (this.onError) this.onError(err);
        reject(err);
      });
    });
  }

  joinRoom(code) {
    return new Promise((resolve, reject) => {
      const cleanCode = code.trim().toUpperCase();
      const peer = new window.Peer({
        debug: 0,
        config: {
          iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' }
          ]
        }
      });
      this.peer = peer;
      this.role = 'guest';
      this.roomCode = cleanCode;

      const timeout = setTimeout(() => reject(new Error('Délai dépassé pour rejoindre la salle. Vérifiez le code.')), 15000);

      peer.on('open', () => {
        const conn = peer.connect(ROOM_PREFIX + cleanCode, { reliable: true });
        this._wireConnection(conn);
        conn.on('open', () => {
          clearTimeout(timeout);
          resolve();
        });
        conn.on('error', (err) => {
          clearTimeout(timeout);
          reject(err);
        });
      });
      peer.on('error', (err) => {
        clearTimeout(timeout);
        if (this.onError) this.onError(err);
        reject(err);
      });
    });
  }

  send(message) {
    if (this.conn && this.conn.open) {
      this.conn.send(message);
    }
  }

  destroy() {
    try { if (this.conn) this.conn.close(); } catch (e) {}
    try { if (this.peer) this.peer.destroy(); } catch (e) {}
    this.conn = null;
    this.peer = null;
  }
}
