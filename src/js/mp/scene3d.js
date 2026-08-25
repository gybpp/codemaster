import * as THREE from '../vendor/three.module.js';
import { drawDoorIcon } from './doorIcons.js';

const DOOR_X = [-2.6, 0, 2.6];
const DOOR_Z = -3.2;
const START_POS = { p1: new THREE.Vector3(-0.55, 0, 3.4), p2: new THREE.Vector3(0.55, 0, 3.4) };
const CHAIN_LINKS = 22;
const MAX_CHAIN_LENGTH = 4.6;
const MOVE_SPEED = 3.4;
const VOTE_RADIUS = 1.6;
const BOUNDS = { minX: -5.6, maxX: 5.6, minZ: DOOR_Z + 0.75, maxZ: 5.4 };

function makeCanvasTexture(draw, width = 512, height = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function doorTexture(number, label, color, imageKey, categoryKey) {
  return makeCanvasTexture((ctx, w, h) => {
    // planches de bois vieilli cerclees de fer, dans l'esprit "donjon" plutot que neon
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#332214');
    grad.addColorStop(1, '#1e140b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 3;
    for (let x = 40; x < w; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }

    ctx.strokeStyle = color;
    ctx.lineWidth = 10;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    // plaque illustree : un pictogramme dessine (panneau precis si la question en fournit un,
    // sinon symbole de la categorie), en "exemple visuel" sur la porte
    const plateY = 122;
    ctx.fillStyle = 'rgba(10,6,3,0.55)';
    roundRect(ctx, w / 2 - 110, plateY - 100, 220, 200, 18);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    roundRect(ctx, w / 2 - 110, plateY - 100, 220, 200, 18);
    ctx.stroke();
    drawDoorIcon(ctx, imageKey, w / 2, plateY, 78, categoryKey);

    // pastille numero, bien contrastee
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(w / 2, 252, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000000';
    ctx.font = '900 38px Georgia, serif';
    ctx.fillText(String(number), w / 2, 256);

    // plaque de texte opaque tres contrastee (fond uni, aucun bruit derriere le texte) pour rester lisible
    const textPlateTop = 296;
    ctx.fillStyle = 'rgba(8,5,2,0.85)';
    roundRect(ctx, 12, textPlateTop, w - 24, h - textPlateTop - 12, 10);
    ctx.fill();

    ctx.fillStyle = '#fff6e6';
    ctx.font = '800 36px Segoe UI, Arial, sans-serif';
    ctx.textAlign = 'center';
    const lines = wrapText(ctx, label, w - 56);
    const lineHeight = 42;
    const startY = textPlateTop + (h - textPlateTop) / 2 - ((lines.length - 1) * lineHeight) / 2;
    lines.slice(0, 3).forEach((l, i) => ctx.fillText(l, w / 2, startY + i * lineHeight));
  }, 512, 384);
}

function bannerTexture(text) {
  return makeCanvasTexture((ctx, w, h) => {
    ctx.fillStyle = 'rgba(6,4,2,0.96)';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c47a34';
    ctx.lineWidth = 8;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.strokeStyle = 'rgba(255,170,90,0.3)';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, w - 32, h - 32);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 50px Segoe UI, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lines = wrapText(ctx, text, w - 110);
    const lineHeight = 62;
    const startY = h / 2 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((l, i) => ctx.fillText(l, w / 2, startY + i * lineHeight));
  }, 1400, 320);
}

function nameTagTexture(text, color) {
  return makeCanvasTexture((ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(16,10,6,0.7)';
    roundRect(ctx, 10, 30, w - 20, h - 60, 16);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.font = '800 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2);
  }, 320, 160);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function makeCharacter(color, skinColor, hairColor, name, tagColor) {
  const group = new THREE.Group();

  // tenue de prisonnier (tissu terne, roche/rouille) : quasiment aucune emissivite, aspect matiere brute
  const clothMat = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0.02 });
  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.75, metalness: 0.02 });
  const darkClothMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.6), roughness: 0.92, metalness: 0.02 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x1c140c, roughness: 0.75, metalness: 0.1 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.85, metalness: 0.02 });

  // jambes articulees (pivot a la hanche pour l'animation de marche)
  const legPivotL = new THREE.Group();
  legPivotL.position.set(-0.12, 0.55, 0);
  const legL = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.34, 4, 8), darkClothMat);
  legL.position.y = -0.22;
  legPivotL.add(legL);
  const bootL = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.08, 3, 6), bootMat);
  bootL.position.set(0, -0.44, 0.03);
  bootL.scale.set(1, 0.8, 1.5);
  legPivotL.add(bootL);
  group.add(legPivotL);

  const legPivotR = legPivotL.clone(true);
  legPivotR.position.x = 0.12;
  group.add(legPivotR);

  // torse (tunique)
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.34, 6, 12), clothMat);
  torso.position.y = 0.82;
  torso.scale.set(1, 1.05, 0.85);
  group.add(torso);

  // ceinture
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.035, 6, 16), darkClothMat);
  belt.position.y = 0.58;
  belt.rotation.x = Math.PI / 2;
  belt.scale.set(1, 1, 0.85);
  group.add(belt);

  // bras articules (pivot a l'epaule)
  const armPivotL = new THREE.Group();
  armPivotL.position.set(-0.33, 1.02, 0);
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.4, 4, 8), clothMat);
  armL.position.y = -0.24;
  armPivotL.add(armL);
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), skinMat);
  handL.position.y = -0.46;
  armPivotL.add(handL);
  group.add(armPivotL);

  const armPivotR = armPivotL.clone(true);
  armPivotR.position.x = 0.33;
  group.add(armPivotR);

  // cou + tete
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.1, 10), skinMat);
  neck.position.y = 1.06;
  group.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 16), skinMat);
  head.position.y = 1.26;
  head.scale.set(0.9, 1.05, 0.95);
  group.add(head);

  // cheveux courts + machoire legerement marquee, pour casser le look "boule" trop simple
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.225, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat);
  hair.position.y = 1.33;
  hair.scale.set(0.95, 1, 1);
  group.add(hair);

  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), skinMat);
  jaw.position.set(0, 1.15, 0.05);
  jaw.scale.set(0.9, 0.7, 0.85);
  group.add(jaw);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x140b06 });
  const eyeGeo = new THREE.SphereGeometry(0.026, 8, 8);
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
  eyeL.position.set(-0.075, 1.27, 0.19);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.075;
  group.add(eyeL, eyeR);

  const browMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.9 });
  const browGeo = new THREE.BoxGeometry(0.075, 0.018, 0.02);
  const browL = new THREE.Mesh(browGeo, browMat);
  browL.position.set(-0.075, 1.31, 0.195);
  const browR = browL.clone();
  browR.position.x = 0.075;
  group.add(browL, browR);

  // manchette de fer rouillee a la ceinture, reliant la chaine (comme des chaines de prisonnier)
  const cuffMat = new THREE.MeshStandardMaterial({ color: 0x4a4238, metalness: 0.75, roughness: 0.45 });
  const chainAnchor = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 8, 16), cuffMat);
  chainAnchor.position.set(0, 0.58, 0.26);
  chainAnchor.rotation.x = Math.PI / 2;
  group.add(chainAnchor);

  const tagTex = nameTagTexture(name, tagColor);
  const tagMat = new THREE.SpriteMaterial({ map: tagTex, depthTest: true, transparent: true });
  const tag = new THREE.Sprite(tagMat);
  tag.scale.set(0.7, 0.35, 1);
  tag.position.y = 1.7;
  tag.renderOrder = 10;
  group.add(tag);

  group.userData.chainAnchor = chainAnchor;
  group.userData.body = torso;
  group.userData.legs = [legPivotL, legPivotR];
  group.userData.arms = [armPivotL, armPivotR];
  group.userData.baseColor = color;
  return group;
}

export class MultiplayerScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.timer = new THREE.Timer();
    this.doorMeshes = [];
    this.doorGroups = [];
    this.voteRings = [];
    this.chainLinks = [];
    this.state = { mismatchTension: 0 };

    this.localRole = 'p1';
    this.remoteTarget = START_POS.p2.clone();
    this._lastLocalVote = null;
    this._localVoteHandler = null;
    this._localMoveHandler = null;
    this._moveSendTimer = 0;
    this._lastSentPos = START_POS.p1.clone();
    this._prevPos = { p1: START_POS.p1.clone(), p2: START_POS.p2.clone() };
    this._keys = { forward: false, back: false, left: false, right: false };

    this._raf = null;
    this._onResize = () => this.resize();
    this._onKeyDown = (ev) => this._setKey(ev.code, true);
    this._onKeyUp = (ev) => this._setKey(ev.code, false);
    this._buildScene();
    window.addEventListener('resize', this._onResize);
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
  }

  setLocalRole(role) {
    this.localRole = role;
  }

  onLocalVote(cb) {
    this._localVoteHandler = cb;
  }

  onLocalMove(cb) {
    this._localMoveHandler = cb;
  }

  setRemotePosition(x, z) {
    this.remoteTarget.set(x, 0, z);
  }

  _setKey(code, down) {
    if (code === 'KeyW' || code === 'ArrowUp') this._keys.forward = down;
    else if (code === 'KeyS' || code === 'ArrowDown') this._keys.back = down;
    else if (code === 'KeyA' || code === 'ArrowLeft') this._keys.left = down;
    else if (code === 'KeyD' || code === 'ArrowRight') this._keys.right = down;
  }

  get localChar() { return this.localRole === 'p1' ? this.p1 : this.p2; }
  get remoteChar() { return this.localRole === 'p1' ? this.p2 : this.p1; }

  _buildScene() {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0705);
    scene.fog = new THREE.Fog(0x140a06, 8, 20);
    this.scene = scene;

    const camera = new THREE.PerspectiveCamera(50, 2, 0.1, 100);
    camera.position.set(0, 3.1, 9.4);
    camera.lookAt(0, 1.5, -3.2);
    this.camera = camera;
    this._camLookAt = new THREE.Vector3(0, 1.5, -3.2);

    const renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer = renderer;

    // eclairage chaud de type torches/braises, dans l'esprit "donjon" plutot que neon sci-fi
    scene.add(new THREE.AmbientLight(0x5a4030, 0.9));
    const torch1 = new THREE.PointLight(0xff7a2e, 26, 20, 2);
    torch1.position.set(-3.6, 3.2, 1.5);
    scene.add(torch1);
    const torch2 = new THREE.PointLight(0xff5a1e, 24, 20, 2);
    torch2.position.set(3.6, 3.2, -0.5);
    scene.add(torch2);
    const emberGlow = new THREE.PointLight(0xd8431e, 16, 16, 2);
    emberGlow.position.set(0, 1.2, -3);
    scene.add(emberGlow);
    const rim = new THREE.DirectionalLight(0x8a94b0, 0.55);
    rim.position.set(-2, 6, 8);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0xffb87a, 0.4);
    fill.position.set(2, 3, 6);
    scene.add(fill);
    this._torchLights = [torch1, torch2, emberGlow];

    // plateforme plate en pierre usee, craquelee, lueur de braise dans les fissures
    const stoneTex = makeCanvasTexture((ctx, w, h) => {
      ctx.fillStyle = '#241a12';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) {
        const x = Math.random() * w, y = Math.random() * h, r = 6 + Math.random() * 26;
        ctx.fillStyle = `rgba(${20 + Math.random() * 30},${14 + Math.random() * 20},${8 + Math.random() * 12},0.5)`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = 'rgba(0,0,0,0.5)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 22; i++) {
        ctx.beginPath();
        let x = Math.random() * w, y = Math.random() * h;
        ctx.moveTo(x, y);
        for (let s = 0; s < 5; s++) { x += (Math.random() - 0.5) * 90; y += (Math.random() - 0.5) * 90; ctx.lineTo(x, y); }
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(255,110,40,0.35)';
      ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        let x = Math.random() * w, y = Math.random() * h;
        ctx.moveTo(x, y);
        for (let s = 0; s < 4; s++) { x += (Math.random() - 0.5) * 70; y += (Math.random() - 0.5) * 70; ctx.lineTo(x, y); }
        ctx.stroke();
      }
    }, 512, 512);
    stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;
    stoneTex.repeat.set(3, 3);

    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(6.4, 6.4, 0.25, 48),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.95, metalness: 0.05 })
    );
    platform.position.y = -0.125;
    scene.add(platform);

    const rimRing = new THREE.Mesh(
      new THREE.TorusGeometry(6.4, 0.07, 10, 64),
      new THREE.MeshStandardMaterial({ color: 0x2a2018, emissive: 0xb8501e, emissiveIntensity: 0.5, roughness: 0.6, metalness: 0.3 })
    );
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = 0.01;
    scene.add(rimRing);

    // rangees de pointes/crocs sombres encadrant l'arene, comme des dents de pierre
    const spikeMat = new THREE.MeshStandardMaterial({ color: 0x171310, roughness: 0.85, metalness: 0.1 });
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 9; i++) {
        const z = -6 + i * 1.5;
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.28 + Math.random() * 0.18, 1.6 + Math.random() * 1.4, 6), spikeMat);
        spike.position.set(side * 5.9, 0.6, z);
        spike.rotation.z = side * 0.12;
        scene.add(spike);
      }
    }

    // mur du fond avec portail lumineux, pour donner de la profondeur plutot qu'un vide noir
    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 9),
      new THREE.MeshStandardMaterial({ color: 0x120c08, roughness: 0.95 })
    );
    backWall.position.set(0, 4, -9.4);
    scene.add(backWall);

    const gateGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 5.2),
      new THREE.MeshBasicMaterial({ color: 0xff7a2e, transparent: true, opacity: 0.55 })
    );
    gateGlow.position.set(0, 3.6, -9.35);
    scene.add(gateGlow);
    this.gateGlow = gateGlow;

    const archMat = new THREE.MeshStandardMaterial({ color: 0x1c140c, roughness: 0.85, metalness: 0.1 });
    const archL = new THREE.Mesh(new THREE.BoxGeometry(0.6, 6, 0.6), archMat);
    archL.position.set(-2.1, 3.5, -9.3);
    scene.add(archL);
    const archR = archL.clone();
    archR.position.x = 2.1;
    scene.add(archR);
    const archTop = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.6, 0.6), archMat);
    archTop.position.set(0, 6.2, -9.3);
    scene.add(archTop);

    // piliers lateraux en profondeur, pour un couloir plus enveloppant
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x171310, roughness: 0.9 });
    for (let i = 0; i < 4; i++) {
      const z = -1 - i * 2.6;
      [-6.3, 6.3].forEach((x) => {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 6.5, 8), pillarMat);
        pillar.position.set(x, 3, z);
        scene.add(pillar);
      });
    }

    // braises flottantes pour l'ambiance
    const emberCount = 60;
    const emberGeo = new THREE.BufferGeometry();
    const emberPos = new Float32Array(emberCount * 3);
    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3] = (Math.random() - 0.5) * 11;
      emberPos[i * 3 + 1] = Math.random() * 4.5;
      emberPos[i * 3 + 2] = -6 + Math.random() * 10;
    }
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    const emberMat = new THREE.PointsMaterial({ color: 0xff9a4a, size: 0.05, transparent: true, opacity: 0.85, depthWrite: false });
    this.embers = new THREE.Points(emberGeo, emberMat);
    scene.add(this.embers);

    // portes (construites plus tard via setQuestion)
    this.doorRoot = new THREE.Group();
    scene.add(this.doorRoot);

    // banniere question
    this.bannerMat = new THREE.MeshBasicMaterial({ transparent: true });
    this.banner = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 1.5), this.bannerMat);
    this.banner.position.set(0, 4.55, DOOR_Z - 0.05);
    scene.add(this.banner);

    // personnages, tenues de prisonniers ternes plutot que couleurs neon
    this.p1 = makeCharacter(0x454c58, 0xc79a72, 0x2c2420, 'Joueur 1', '#c7d0e0');
    this.p2 = makeCharacter(0x6b4226, 0xb98f68, 0x1a1512, 'Joueur 2', '#e8b978');
    this.p1.position.copy(START_POS.p1);
    this.p2.position.copy(START_POS.p2);
    scene.add(this.p1, this.p2);

    // chaine de fer rouillee (pool de maillons reutilises)
    const chainMat = new THREE.MeshStandardMaterial({ color: 0x3a352c, metalness: 0.75, roughness: 0.5, emissive: 0x1a0f08, emissiveIntensity: 0.2 });
    this.chainMat = chainMat;
    const linkGeo = new THREE.TorusGeometry(0.075, 0.026, 8, 12);
    for (let i = 0; i < CHAIN_LINKS; i++) {
      const link = new THREE.Mesh(linkGeo, chainMat);
      // maillons ovales alternes (un sur deux etire), pour un vrai rendu de chaine entrelacee
      link.scale.set(1, i % 2 === 0 ? 1.6 : 1, 1);
      scene.add(link);
      this.chainLinks.push(link);
    }

    this.resize();
    this._animate();
  }

  setQuestion(question) {
    // reconstruire les portes
    this.doorGroups.forEach((g) => this.doorRoot.remove(g));
    this.doorGroups = [];
    this.doorMeshes = [];
    this.voteRings.forEach((r) => this.doorRoot.remove(r));
    this.voteRings = [];

    const colors = ['#c0432a', '#a8632c', '#d98a3d'];
    question.answers.forEach((answerText, i) => {
      const group = new THREE.Group();
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(1.7, 2.6, 0.18),
        new THREE.MeshStandardMaterial({ color: 0x1f150d, roughness: 0.8, metalness: 0.15 })
      );
      group.add(frame);

      const tex = doorTexture(i + 1, answerText, colors[i], question.image, question.category);
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(1.5, 2.3),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      face.position.z = 0.1;
      group.add(face);
      face.userData.doorIndex = i;
      frame.userData.doorIndex = i;

      group.position.set(DOOR_X[i], 1.35, DOOR_Z);
      group.userData.doorIndex = i;
      group.userData.baseZ = DOOR_Z;
      group.userData.open = false;
      this.doorRoot.add(group);
      this.doorGroups.push(group);
      this.doorMeshes.push(face, frame);

      // marquage au sol delimitant la zone ou se tenir pour voter pour cette porte
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(VOTE_RADIUS - 0.12, VOTE_RADIUS, 40),
        new THREE.MeshBasicMaterial({ color: colors[i], transparent: true, opacity: 0.22, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(DOOR_X[i], 0.03, DOOR_Z + 1.0);
      this.doorRoot.add(ring);
      this.voteRings.push(ring);
    });

    this.bannerMat.map = bannerTexture(question.question);
    this.bannerMat.needsUpdate = true;

    // remise en place immediate des deux personnages pour la nouvelle question
    this.p1.position.copy(START_POS.p1);
    this.p2.position.copy(START_POS.p2);
    this.remoteTarget.copy(this.localRole === 'p1' ? START_POS.p2 : START_POS.p1);
    this._lastSentPos.copy(this.localRole === 'p1' ? START_POS.p1 : START_POS.p2);
    this._prevPos.p1.copy(START_POS.p1);
    this._prevPos.p2.copy(START_POS.p2);
    this._lastLocalVote = null;
    this.doorGroups.forEach((g) => { g.rotation.y = 0; g.userData.open = false; });
  }

  resolve(correctIndex, isCorrect) {
    const group = this.doorGroups[correctIndex];
    if (group) {
      group.userData.open = true;
      const tint = isCorrect ? 0x2ee6a6 : 0xff4f6d;
      // seul le cadre (frame, premier enfant) est teinté : la face texturée garde le texte lisible
      const frame = group.children[0];
      if (frame && frame.material) {
        frame.material.color.setHex(0x1f150d);
        frame.material.emissive = new THREE.Color(tint);
        frame.material.emissiveIntensity = 0.9;
      }
    }
  }

  resetDoors() {
    this.doorGroups.forEach((g) => { g.rotation.y = 0; g.userData.open = false; });
  }

  resize() {
    const parent = this.canvas.parentElement;
    const w = parent.clientWidth || 800;
    const h = parent.clientHeight || 500;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  _updateChain() {
    const a = this.p1.userData.chainAnchor.getWorldPosition(new THREE.Vector3());
    const b = this.p2.userData.chainAnchor.getWorldPosition(new THREE.Vector3());
    const dist = a.distanceTo(b);
    const maxLinks = this.chainLinks.length;
    const visibleLinks = Math.min(maxLinks, Math.max(3, Math.round(dist / 0.1)));

    const tension = this.state.mismatchTension;
    const tintColor = tension > 0 ? 0x8a2a1a : 0x3a352c;
    this.chainMat.color.lerp(new THREE.Color(tintColor), 0.08);
    this.chainMat.emissive.lerp(new THREE.Color(tension > 0 ? 0xff5522 : 0x1a0f08), 0.08);

    for (let i = 0; i < maxLinks; i++) {
      const link = this.chainLinks[i];
      if (i >= visibleLinks) { link.visible = false; continue; }
      link.visible = true;
      const t = visibleLinks <= 1 ? 0 : i / (visibleLinks - 1);
      const pos = new THREE.Vector3().lerpVectors(a, b, t);
      // moins de mou quand la chaine est tendue (proche de sa longueur max) : elle se tend visiblement,
      // et pend davantage quand les deux joueurs sont proches l'un de l'autre
      const slack = Math.max(0, MAX_CHAIN_LENGTH - dist);
      const sag = Math.sin(t * Math.PI) * (0.06 + slack * 0.16);
      pos.y = Math.max(0.03, pos.y - sag); // ne traverse pas le sol
      link.position.copy(pos);
      link.lookAt(b);
      link.rotation.z = (i % 2 === 0) ? 0 : Math.PI / 2;
    }
  }

  _updateMovement(dt) {
    const local = this.localChar;
    const remote = this.remoteChar;

    // deplacement clavier ZQSD/WASD (et fleches) du joueur local
    const dir = new THREE.Vector3(
      (this._keys.right ? 1 : 0) - (this._keys.left ? 1 : 0),
      0,
      (this._keys.back ? 1 : 0) - (this._keys.forward ? 1 : 0)
    );
    let moving = false;
    if (dir.lengthSq() > 0) {
      dir.normalize();
      local.position.x += dir.x * MOVE_SPEED * dt;
      local.position.z += dir.z * MOVE_SPEED * dt;
      local.position.x = Math.min(BOUNDS.maxX, Math.max(BOUNDS.minX, local.position.x));
      local.position.z = Math.min(BOUNDS.maxZ, Math.max(BOUNDS.minZ, local.position.z));
      moving = true;
    }

    // le partenaire distant est lisse vers sa derniere position recue par le reseau
    remote.position.lerp(this.remoteTarget, 1 - Math.pow(0.0005, dt));

    // contrainte physique de la chaine : impossible de s'eloigner au-dela de sa longueur
    const sep = new THREE.Vector3().subVectors(local.position, remote.position);
    const dist = sep.length();
    if (dist > MAX_CHAIN_LENGTH) {
      sep.multiplyScalar(MAX_CHAIN_LENGTH / dist);
      local.position.copy(remote.position).add(sep);
    }
    this.state.mismatchTension = Math.max(0, (dist - MAX_CHAIN_LENGTH * 0.7) / (MAX_CHAIN_LENGTH * 0.3));

    // vote par proximite : le joueur local "choisit" la porte pres de laquelle il se tient
    let nearestDoor = null;
    let nearestDist = VOTE_RADIUS;
    this.doorGroups.forEach((g, i) => {
      const d = Math.hypot(local.position.x - DOOR_X[i], local.position.z - (DOOR_Z + 1.0));
      if (d < nearestDist) { nearestDist = d; nearestDoor = i; }
    });
    if (nearestDoor !== this._lastLocalVote) {
      this._lastLocalVote = nearestDoor;
      if (this._localVoteHandler) this._localVoteHandler(nearestDoor);
    }

    // marquage au sol : s'illumine des qu'on est dans la zone de vote d'une porte
    this.voteRings.forEach((ring, i) => {
      ring.material.opacity = i === nearestDoor ? 0.75 : 0.2;
    });

    // diffusion (limitee en frequence) de la position locale au coequipier :
    // tout changement de position compte, y compris quand la chaine nous tire
    // sans que l'on appuie sur une touche (sinon le coequipier ne voit jamais la traction)
    this._moveSendTimer += dt;
    const movedSinceLastSend = local.position.distanceTo(this._lastSentPos) > 0.01;
    if (movedSinceLastSend && this._moveSendTimer > 0.06) {
      this._moveSendTimer = 0;
      this._lastSentPos.copy(local.position);
      if (this._localMoveHandler) this._localMoveHandler(local.position.x, local.position.z);
    }
  }

  _animate() {
    this._raf = requestAnimationFrame(() => this._animate());
    this.timer.update();
    const dt = Math.min(this.timer.getDelta(), 0.05);
    const t = this.timer.getElapsed();

    this._updateMovement(dt);

    [this.p1, this.p2].forEach((ch, ci) => {
      const isLocal = (ci === 0) === (this.localRole === 'p1');
      const walking = isLocal
        ? (this._keys.forward || this._keys.back || this._keys.left || this._keys.right)
        : ch.position.distanceTo(this.remoteTarget) > 0.05;

      // le personnage se tourne vers sa direction de deplacement reelle (delta de position),
      // au lieu de rester fige dans une orientation fixe pendant qu'il marche
      const key = ci === 0 ? 'p1' : 'p2';
      const moveDelta = new THREE.Vector3().subVectors(ch.position, this._prevPos[key]);
      moveDelta.y = 0;
      if (moveDelta.lengthSq() > 0.00003) {
        const targetAngle = Math.atan2(moveDelta.x, moveDelta.z);
        let diff = targetAngle - ch.rotation.y;
        diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        ch.rotation.y += diff * Math.min(1, dt * 12);
      }
      this._prevPos[key].copy(ch.position);
      const phase = t * 7 + ci * Math.PI;
      const swing = walking ? Math.sin(phase) * 0.5 : Math.sin(t * 2 + ci) * 0.06;
      const [legL, legR] = ch.userData.legs;
      const [armL, armR] = ch.userData.arms;
      legL.rotation.x = swing;
      legR.rotation.x = -swing;
      armL.rotation.x = -swing * 0.8;
      armR.rotation.x = swing * 0.8;
      ch.userData.body.position.y = 0.82 + Math.abs(Math.sin(phase)) * (walking ? 0.025 : 0.008);
    });

    this.doorGroups.forEach((g) => {
      const target = g.userData.open ? -Math.PI * 0.55 : 0;
      g.rotation.y += (target - g.rotation.y) * Math.min(1, dt * 6);
    });

    this._updateChain();
    this._updateCamera(dt);
    this._updateAtmosphere(t, dt);
    this.renderer.render(this.scene, this.camera);
  }

  _updateAtmosphere(t, dt) {
    // scintillement des torches
    if (this._torchLights) {
      const bases = [22, 20, 14];
      this._torchLights.forEach((light, i) => {
        light.intensity = bases[i] + Math.sin(t * 9 + i * 3.1) * 2.2 + Math.sin(t * 23 + i) * 1.1;
      });
    }
    if (this.gateGlow) {
      this.gateGlow.material.opacity = 0.45 + Math.sin(t * 3.2) * 0.08 + Math.sin(t * 11) * 0.04;
    }
    // derive des braises vers le haut, recyclees en bas une fois trop hautes
    if (this.embers) {
      const pos = this.embers.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) + dt * (0.35 + (i % 5) * 0.05);
        let x = pos.getX(i) + Math.sin(t * 1.5 + i) * dt * 0.15;
        if (y > 5) y = 0;
        pos.setY(i, y);
        pos.setX(i, x);
      }
      pos.needsUpdate = true;
    }
  }

  _updateCamera(dt) {
    // camera a la troisieme personne, suivant le duo par derriere (style "chained together")
    const midX = (this.p1.position.x + this.p2.position.x) / 2;
    const midZ = (this.p1.position.z + this.p2.position.z) / 2;
    const desiredPos = new THREE.Vector3(midX * 0.5, 3.0, midZ + 5.6);
    const follow = 1 - Math.pow(0.0008, dt);
    this.camera.position.lerp(desiredPos, follow);

    const desiredLookAt = new THREE.Vector3(midX * 0.4, 1.55, DOOR_Z + 0.6);
    this._camLookAt.lerp(desiredLookAt, follow);
    this.camera.lookAt(this._camLookAt);
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    this.renderer.dispose();
  }
}
