// Illustrations vectorielles dessinées au tracé (pas des émojis, pas de photos externes)
// pour représenter soit un panneau précis (quand la question en fournit un), soit un
// pictogramme de la catégorie de la question. Chaque fonction dessine dans un cercle
// de rayon `r` centré sur (cx, cy) du contexte canvas 2D fourni.

function circleBadge(ctx, cx, cy, r, fill, stroke) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = r * 0.09;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

const DRAWERS = {
  // --- panneaux precis, quand la question fournit une image de reference ---
  stop(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      const x = Math.cos(a) * r * 0.92, y = Math.sin(a) * r * 0.92;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = '#c8102e';
    ctx.fill();
    ctx.lineWidth = r * 0.1;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${r * 0.62}px Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('STOP', 0, r * 0.06);
    ctx.restore();
  },
  yield(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.95, r * 0.85);
    ctx.lineTo(-r * 0.95, r * 0.85);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = r * 0.22;
    ctx.strokeStyle = '#c8102e';
    ctx.stroke();
    ctx.restore();
  },
  danger(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.92, r * 0.8);
    ctx.lineTo(-r * 0.92, r * 0.8);
    ctx.closePath();
    ctx.fillStyle = '#fff6e0';
    ctx.fill();
    ctx.lineWidth = r * 0.16;
    ctx.strokeStyle = '#c8102e';
    ctx.stroke();
    ctx.fillStyle = '#1a1109';
    ctx.font = `900 ${r * 1.1}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('!', 0, r * 0.28);
    ctx.restore();
  },
  speed50(ctx, cx, cy, r) { drawSpeedSign(ctx, cx, cy, r, '50'); },
  'crossroad-priority'(ctx, cx, cy, r) { drawPriorityDiamond(ctx, cx, cy, r); },
  roundabout(ctx, cx, cy, r) {
    circleBadge(ctx, cx, cy, r, '#1e3a8a', '#ffffff');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.lineWidth = r * 0.16;
    ctx.strokeStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.5, 0.4, Math.PI * 1.7);
    ctx.stroke();
    // fleches
    for (let i = 0; i < 3; i++) {
      const a = 0.4 + i * 2.1;
      const x = Math.cos(a) * r * 0.5, y = Math.sin(a) * r * 0.5;
      ctx.beginPath();
      ctx.moveTo(x - r * 0.12, y - r * 0.1);
      ctx.lineTo(x, y);
      ctx.lineTo(x - r * 0.02, y + r * 0.15);
      ctx.stroke();
    }
    ctx.restore();
  },
  'pedestrian-crossing'(ctx, cx, cy, r) {
    circleBadge(ctx, cx, cy, r, '#1e3a8a', '#ffffff');
    ctx.save();
    ctx.translate(cx, cy);
    drawWalkingFigure(ctx, 0, -r * 0.05, r * 0.85, '#ffffff');
    ctx.restore();
  },

  // --- icones generiques par categorie (utilisees quand la question n'a pas d'image precise) ---
  signalisation(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    roundedRectPath(ctx, -r * 0.42, -r * 0.85, r * 0.84, r * 1.7, r * 0.18);
    ctx.fillStyle = '#20242c';
    ctx.fill();
    ['#ff4b4b', '#ffcc33', '#3ecf6a'].forEach((color, i) => {
      ctx.beginPath();
      ctx.arc(0, -r * 0.5 + i * r * 0.5, r * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });
    ctx.restore();
  },
  priorites(ctx, cx, cy, r) { drawPriorityDiamond(ctx, cx, cy, r); },
  vitesses(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.lineWidth = r * 0.13;
    ctx.strokeStyle = '#e8e8e8';
    ctx.beginPath();
    ctx.arc(0, r * 0.08, r * 0.8, Math.PI * 0.85, Math.PI * 2.15);
    ctx.stroke();
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI * 0.85 + (i / 6) * Math.PI * 1.3;
      const x1 = Math.cos(a) * r * 0.62, y1 = Math.sin(a) * r * 0.62 + r * 0.08;
      const x2 = Math.cos(a) * r * 0.78, y2 = Math.sin(a) * r * 0.78 + r * 0.08;
      ctx.lineWidth = r * 0.05;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    const needleA = Math.PI * 0.85 + 0.72 * Math.PI * 1.3;
    ctx.lineWidth = r * 0.09;
    ctx.strokeStyle = '#ff4b4b';
    ctx.beginPath(); ctx.moveTo(0, r * 0.08); ctx.lineTo(Math.cos(needleA) * r * 0.6, Math.sin(needleA) * r * 0.6 + r * 0.08); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, r * 0.08, r * 0.08, 0, Math.PI * 2); ctx.fillStyle = '#e8e8e8'; ctx.fill();
    ctx.restore();
  },
  comportement(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.lineWidth = r * 0.14;
    ctx.strokeStyle = '#e8e8e8';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2); ctx.fillStyle = '#e8e8e8'; ctx.fill();
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.2, Math.sin(a) * r * 0.2);
      ctx.lineTo(Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.7);
      ctx.stroke();
    }
    ctx.restore();
  },
  alcool(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = '#2ee6a6';
    ctx.beginPath();
    ctx.moveTo(-r * 0.14, -r * 0.9);
    ctx.lineTo(r * 0.14, -r * 0.9);
    ctx.lineTo(r * 0.14, -r * 0.55);
    ctx.lineTo(r * 0.4, -r * 0.15);
    ctx.lineTo(r * 0.4, r * 0.85);
    ctx.quadraticCurveTo(r * 0.4, r * 0.95, r * 0.28, r * 0.95);
    ctx.lineTo(-r * 0.28, r * 0.95);
    ctx.quadraticCurveTo(-r * 0.4, r * 0.95, -r * 0.4, r * 0.85);
    ctx.lineTo(-r * 0.4, -r * 0.15);
    ctx.lineTo(-r * 0.14, -r * 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(-r * 0.36, -r * 0.05, r * 0.72, r * 0.16);
    ctx.restore();
  },
  telephone(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    roundedRectPath(ctx, -r * 0.45, -r * 0.85, r * 0.9, r * 1.7, r * 0.22);
    ctx.fillStyle = '#20242c';
    ctx.fill();
    ctx.lineWidth = r * 0.06;
    ctx.strokeStyle = '#e8e8e8';
    ctx.stroke();
    roundedRectPath(ctx, -r * 0.34, -r * 0.66, r * 0.68, r * 1.1, r * 0.06);
    ctx.fillStyle = '#4d7cff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, r * 0.62, r * 0.07, 0, Math.PI * 2);
    ctx.fillStyle = '#e8e8e8';
    ctx.fill();
    ctx.restore();
  },
  stationnement(ctx, cx, cy, r) {
    circleBadge(ctx, cx, cy, r, '#2f6fe0', '#ffffff');
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${r * 1.15}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('P', cx, cy + r * 0.08);
  },
  autoroute(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    roundedRectPath(ctx, -r * 0.9, -r * 0.65, r * 1.8, r * 1.3, r * 0.1);
    ctx.fillStyle = '#1e6b3e';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = r * 0.05;
    ctx.setLineDash([r * 0.18, r * 0.14]);
    for (const dx of [-r * 0.3, 0, r * 0.3]) {
      ctx.beginPath();
      ctx.moveTo(dx, -r * 0.5);
      ctx.lineTo(dx * 1.6, r * 0.5);
      ctx.stroke();
    }
    ctx.restore();
  },
  meteo(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = '#c9d3e6';
    ctx.beginPath();
    ctx.arc(-r * 0.28, -r * 0.05, r * 0.36, 0, Math.PI * 2);
    ctx.arc(r * 0.12, -r * 0.18, r * 0.42, 0, Math.PI * 2);
    ctx.arc(r * 0.42, r * 0.02, r * 0.28, 0, Math.PI * 2);
    ctx.rect(-r * 0.5, -r * 0.05, r * 1.1, r * 0.3);
    ctx.fill();
    ctx.strokeStyle = '#4d7cff';
    ctx.lineWidth = r * 0.07;
    for (const dx of [-r * 0.25, 0, r * 0.25]) {
      ctx.beginPath();
      ctx.moveTo(dx, r * 0.35);
      ctx.lineTo(dx - r * 0.1, r * 0.65);
      ctx.stroke();
    }
    ctx.restore();
  },
  prioritaires(ctx, cx, cy, r) {
    circleBadge(ctx, cx, cy, r, '#c8102e', '#ffffff');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - r * 0.55, cy - r * 0.16, r * 1.1, r * 0.32);
    ctx.fillRect(cx - r * 0.16, cy - r * 0.55, r * 0.32, r * 1.1);
  },
  pietons(ctx, cx, cy, r) {
    circleBadge(ctx, cx, cy, r, '#2f6fe0', '#ffffff');
    drawWalkingFigure(ctx, cx, cy - r * 0.05, r * 0.85, '#ffffff');
  },
  cyclistes(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = '#e8e8e8';
    ctx.lineWidth = r * 0.1;
    ctx.beginPath(); ctx.arc(-r * 0.4, r * 0.35, r * 0.32, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.4, r * 0.35, r * 0.32, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.4, r * 0.35);
    ctx.lineTo(-r * 0.05, -r * 0.25);
    ctx.lineTo(r * 0.4, r * 0.35);
    ctx.lineTo(r * 0.1, -r * 0.05);
    ctx.lineTo(-r * 0.4, r * 0.35);
    ctx.moveTo(-r * 0.05, -r * 0.25);
    ctx.lineTo(r * 0.28, -r * 0.25);
    ctx.stroke();
    ctx.restore();
  },
  vehicule(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-Math.PI / 4);
    roundedRectPath(ctx, -r * 0.18, -r * 0.85, r * 0.36, r * 0.55, r * 0.1);
    ctx.fillStyle = '#e8e8e8'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -r * 0.85, r * 0.32, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -r * 0.85, r * 0.14, 0, Math.PI * 2); ctx.fillStyle = '#20242c'; ctx.fill();
    roundedRectPath(ctx, -r * 0.14, -r * 0.15, r * 0.28, r * 1.05, r * 0.1);
    ctx.fillStyle = '#e8e8e8'; ctx.fill();
    ctx.restore();
  },
  securite(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.95);
    ctx.bezierCurveTo(r * 0.7, -r * 0.75, r * 0.75, -r * 0.2, r * 0.75, r * 0.05);
    ctx.bezierCurveTo(r * 0.75, r * 0.55, r * 0.4, r * 0.85, 0, r);
    ctx.bezierCurveTo(-r * 0.4, r * 0.85, -r * 0.75, r * 0.55, -r * 0.75, r * 0.05);
    ctx.bezierCurveTo(-r * 0.75, -r * 0.2, -r * 0.7, -r * 0.75, 0, -r * 0.95);
    ctx.closePath();
    ctx.fillStyle = '#2f6fe0';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = r * 0.13;
    ctx.beginPath();
    ctx.moveTo(-r * 0.3, 0);
    ctx.lineTo(-r * 0.08, r * 0.28);
    ctx.lineTo(r * 0.35, -r * 0.25);
    ctx.stroke();
    ctx.restore();
  }
};

function drawWalkingFigure(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, -r * 0.7, r * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = r * 0.16;
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.48);
  ctx.lineTo(0, r * 0.1);
  ctx.moveTo(0, -r * 0.28);
  ctx.lineTo(-r * 0.32, -r * 0.08);
  ctx.moveTo(0, -r * 0.28);
  ctx.lineTo(r * 0.34, -r * 0.42);
  ctx.moveTo(0, r * 0.1);
  ctx.lineTo(-r * 0.28, r * 0.65);
  ctx.moveTo(0, r * 0.1);
  ctx.lineTo(r * 0.3, r * 0.55);
  ctx.stroke();
  ctx.restore();
}

function roundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawPriorityDiamond(ctx, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#f4b400';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = r * 0.14;
  ctx.fillRect(-r * 0.6, -r * 0.6, r * 1.2, r * 1.2);
  ctx.strokeRect(-r * 0.6, -r * 0.6, r * 1.2, r * 1.2);
  ctx.restore();
}

function drawSpeedSign(ctx, cx, cy, r, number) {
  circleBadge(ctx, cx, cy, r, '#ffffff');
  ctx.lineWidth = r * 0.18;
  ctx.strokeStyle = '#c8102e';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#1a1109';
  ctx.font = `900 ${r * 0.85}px Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(number, cx, cy + r * 0.05);
}

export function drawDoorIcon(ctx, key, cx, cy, r, categoryKey) {
  const drawer = DRAWERS[key] || DRAWERS[categoryKey];
  if (drawer) drawer(ctx, cx, cy, r);
  else circleBadge(ctx, cx, cy, r, '#3a352c', '#e8e8e8');
}
