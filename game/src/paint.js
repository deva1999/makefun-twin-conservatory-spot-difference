// paint.js — every picture in the conservatory is drawn here, prop by prop.
// A scene is a backdrop plus a list of props; the twin panel paints the same
// list after differences.js has quietly changed a few of them.

export const PANEL_W = 560;
export const PANEL_H = 420;

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function box(ctx, x, y, w, h, fill, r = 4) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, stroke, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

function ring(ctx, x, y, r, stroke, width = 3) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

function skyGradient(ctx, top, mid, low) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

function glassArches(ctx, tint) {
  ctx.strokeStyle = tint;
  ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) {
    const x = 28 + i * 126;
    ctx.beginPath();
    ctx.moveTo(x, PANEL_H);
    ctx.lineTo(x, 150);
    ctx.quadraticCurveTo(x + 63, 18, x + 126, 150);
    ctx.lineTo(x + 126, PANEL_H);
    ctx.stroke();
  }
  line(ctx, 0, 150, PANEL_W, 150, tint, 4);
  line(ctx, 0, 268, PANEL_W, 268, tint, 3);
}

function distantHills(ctx, near, far) {
  ellipse(ctx, 90, 392, 230, 92, far);
  ellipse(ctx, 470, 398, 260, 104, far);
  ellipse(ctx, 280, 438, 340, 96, near);
  // A stepping-stone path and scattered ground flowers, same in both twins,
  // so the eye has texture to search through rather than empty lawn.
  for (let i = 0; i < 6; i++) {
    ellipse(ctx, 96 + i * 74, 404 - (i % 2) * 9, 27, 7, "rgba(246,236,215,0.4)");
  }
  const dots = ["#e86a92", "#f2c14e", "#ffffff", "#c39bd8"];
  for (let i = 0; i < 26; i++) {
    const x = 18 + ((i * 83) % 524);
    const y = 356 + ((i * 37) % 56);
    circle(ctx, x, y, 3.2, dots[i % dots.length]);
    line(ctx, x, y + 3, x, y + 10, "rgba(30,90,55,0.55)", 2);
  }
}

function backdropGlasshouse(ctx, scene) {
  skyGradient(ctx, scene.sky[0], scene.sky[1], scene.sky[2]);
  circle(ctx, 472, 74, 34, scene.sun);
  circle(ctx, 472, 74, 48, "rgba(255,236,170,0.35)");
  distantHills(ctx, scene.ground, scene.hill);
  glassArches(ctx, "rgba(35,72,58,0.5)");
}

function backdropMarket(ctx, scene) {
  skyGradient(ctx, scene.sky[0], scene.sky[1], scene.sky[2]);
  circle(ctx, 82, 66, 27, scene.sun);
  circle(ctx, 82, 66, 42, "rgba(255,214,150,0.3)");
  for (let i = 0; i < 6; i++) {
    const x = i * 98 - 14;
    const h = 150 + ((i * 53) % 70);
    box(ctx, x, 330 - h, 88, h, i % 2 ? scene.hill : scene.ground, 3);
    tri(ctx, x - 6, 332 - h, x + 44, 292 - h, x + 94, 332 - h, "#5d3a4e");
    for (let w = 0; w < 3; w++) {
      box(ctx, x + 12 + w * 26, 348 - h, 15, 20, "rgba(255,226,150,0.9)", 2);
    }
  }
  ctx.fillStyle = "#4a2f3f";
  ctx.fillRect(0, 330, PANEL_W, 90);
  for (let i = 0; i < 9; i++) ellipse(ctx, 34 + i * 62, 356 + (i % 3) * 22, 26, 7, "rgba(255,255,255,0.08)");
}

function backdropHarbor(ctx, scene) {
  skyGradient(ctx, scene.sky[0], scene.sky[1], scene.sky[2]);
  circle(ctx, 486, 70, 30, scene.sun);
  ellipse(ctx, 120, 330, 240, 70, scene.hill);
  ellipse(ctx, 470, 338, 220, 62, scene.hill);
  ctx.fillStyle = scene.ground;
  ctx.fillRect(0, 318, PANEL_W, 102);
  for (let i = 0; i < 12; i++) {
    const y = 336 + i * 7;
    line(ctx, 18 + ((i * 71) % 480), y, 74 + ((i * 71) % 480), y, "rgba(255,255,255,0.35)", 2.5);
  }
  glassArches(ctx, "rgba(28,58,84,0.35)");
}

function backdropAlpine(ctx, scene) {
  skyGradient(ctx, scene.sky[0], scene.sky[1], scene.sky[2]);
  circle(ctx, 84, 72, 30, scene.sun);
  tri(ctx, -30, 330, 150, 108, 330, 330, scene.hill);
  tri(ctx, 190, 330, 392, 82, 590, 330, scene.hill);
  tri(ctx, 112, 152, 150, 108, 188, 152, "#ffffff");
  tri(ctx, 348, 130, 392, 82, 436, 130, "#ffffff");
  distantHills(ctx, scene.ground, "#cfe6d8");
  glassArches(ctx, "rgba(70,90,80,0.4)");
}

function backdropCoral(ctx, scene) {
  skyGradient(ctx, scene.sky[0], scene.sky[1], scene.sky[2]);
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(60 + i * 112, 0);
    ctx.lineTo(112 + i * 112, 0);
    ctx.lineTo(76 + i * 112, 330);
    ctx.lineTo(10 + i * 112, 330);
    ctx.closePath();
    ctx.fillStyle = "rgba(190,240,255,0.13)";
    ctx.fill();
  }
  ellipse(ctx, 280, 448, 360, 92, scene.ground);
  ellipse(ctx, 70, 420, 170, 54, scene.hill);
  ellipse(ctx, 500, 424, 180, 58, scene.hill);
  glassArches(ctx, "rgba(18,70,92,0.45)");
}

function backdropObservatory(ctx, scene) {
  skyGradient(ctx, scene.sky[0], scene.sky[1], scene.sky[2]);
  for (let i = 0; i < 46; i++) {
    const x = (i * 137) % 548 + 6;
    const y = (i * 89) % 250 + 12;
    circle(ctx, x, y, i % 5 === 0 ? 2.6 : 1.5, "rgba(255,246,214,0.9)");
  }
  circle(ctx, 478, 76, 30, "#f7ead0");
  circle(ctx, 464, 66, 26, scene.sky[0]);
  distantHills(ctx, scene.ground, scene.hill);
  glassArches(ctx, "rgba(190,200,255,0.35)");
}

const BACKDROPS = {
  glasshouse: backdropGlasshouse,
  market: backdropMarket,
  harbor: backdropHarbor,
  alpine: backdropAlpine,
  coral: backdropCoral,
  observatory: backdropObservatory,
};

function paintFern(ctx, p) {
  const s = p.s;
  for (let i = -3; i <= 3; i++) {
    const bend = i * 13 * s;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.quadraticCurveTo(p.x + bend * 0.4, p.y - 34 * s, p.x + bend, p.y - (58 - Math.abs(i) * 7) * s);
    ctx.strokeStyle = p.c;
    ctx.lineWidth = 4.5 * s;
    ctx.lineCap = "round";
    ctx.stroke();
    for (let j = 1; j <= 4; j++) {
      const t = j / 5;
      const lx = p.x + bend * t * t;
      const ly = p.y - (58 - Math.abs(i) * 7) * s * t;
      ellipse(ctx, lx, ly, 9 * s, 3.4 * s, p.c, i * 0.5);
    }
  }
}

function paintFlower(ctx, p) {
  const s = p.s;
  line(ctx, p.x, p.y, p.x, p.y - 34 * s, "#2e7d5b", 4 * s);
  ellipse(ctx, p.x - 9 * s, p.y - 14 * s, 10 * s, 4.5 * s, "#3f9e6e", -0.6);
  ellipse(ctx, p.x + 9 * s, p.y - 20 * s, 10 * s, 4.5 * s, "#2e7d5b", 0.6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + (p.rot || 0);
    ellipse(ctx, p.x + Math.cos(a) * 13 * s, p.y - 42 * s + Math.sin(a) * 13 * s, 11 * s, 7 * s, p.c, a);
  }
  circle(ctx, p.x, p.y - 42 * s, 8 * s, "#f2c14e");
  circle(ctx, p.x - 2 * s, p.y - 44 * s, 2.4 * s, "#c98f2e");
}

function paintLantern(ctx, p) {
  const s = p.s;
  line(ctx, p.x, p.y - 52 * s, p.x, p.y - 30 * s, "#4a3520", 3 * s);
  circle(ctx, p.x, p.y, 30 * s, "rgba(255,220,140,0.28)");
  ellipse(ctx, p.x, p.y, 19 * s, 24 * s, p.c);
  ellipse(ctx, p.x, p.y, 10 * s, 23 * s, "rgba(255,255,255,0.35)");
  line(ctx, p.x - 19 * s, p.y, p.x + 19 * s, p.y, "rgba(90,50,20,0.45)", 2.5 * s);
  box(ctx, p.x - 9 * s, p.y - 31 * s, 18 * s, 8 * s, "#7a4a21", 2);
  box(ctx, p.x - 9 * s, p.y + 23 * s, 18 * s, 8 * s, "#7a4a21", 2);
  line(ctx, p.x, p.y + 31 * s, p.x, p.y + 44 * s, "#c2436b", 3 * s);
  circle(ctx, p.x, p.y + 47 * s, 4 * s, "#c2436b");
}

function paintButterfly(ctx, p) {
  const s = p.s;
  const flip = p.flip ? -1 : 1;
  ellipse(ctx, p.x - 15 * s * flip, p.y - 9 * s, 16 * s, 10 * s, p.c, -0.55 * flip);
  ellipse(ctx, p.x + 15 * s * flip, p.y - 9 * s, 16 * s, 10 * s, p.c, 0.55 * flip);
  ellipse(ctx, p.x - 12 * s * flip, p.y + 9 * s, 12 * s, 8 * s, p.c2 || p.c, 0.5 * flip);
  ellipse(ctx, p.x + 12 * s * flip, p.y + 9 * s, 12 * s, 8 * s, p.c2 || p.c, -0.5 * flip);
  circle(ctx, p.x - 16 * s, p.y - 11 * s, 3.4 * s, "#fff7e0");
  circle(ctx, p.x + 16 * s, p.y - 11 * s, 3.4 * s, "#fff7e0");
  ellipse(ctx, p.x, p.y, 4.5 * s, 15 * s, "#3a2a3f");
  circle(ctx, p.x, p.y - 16 * s, 5 * s, "#3a2a3f");
  line(ctx, p.x, p.y - 19 * s, p.x - 10 * s, p.y - 30 * s, "#3a2a3f", 2 * s);
  line(ctx, p.x, p.y - 19 * s, p.x + 10 * s, p.y - 30 * s, "#3a2a3f", 2 * s);
}

function paintBird(ctx, p) {
  const s = p.s;
  const flip = p.flip ? -1 : 1;
  tri(ctx, p.x - 16 * s * flip, p.y + 4 * s, p.x - 38 * s * flip, p.y - 8 * s, p.x - 34 * s * flip, p.y + 12 * s, p.c2 || p.c);
  ellipse(ctx, p.x, p.y, 24 * s, 16 * s, p.c, -0.15 * flip);
  ellipse(ctx, p.x + 4 * s * flip, p.y + 5 * s, 15 * s, 10 * s, "#fff7e8", -0.1 * flip);
  ellipse(ctx, p.x - 3 * s * flip, p.y - 3 * s, 15 * s, 8 * s, p.c2 || p.c, -0.45 * flip);
  circle(ctx, p.x + 20 * s * flip, p.y - 13 * s, 11 * s, p.c);
  tri(ctx, p.x + 29 * s * flip, p.y - 15 * s, p.x + 42 * s * flip, p.y - 10 * s, p.x + 29 * s * flip, p.y - 6 * s, "#f2a541");
  circle(ctx, p.x + 23 * s * flip, p.y - 16 * s, 2.8 * s, "#20242a");
  line(ctx, p.x - 2 * s, p.y + 15 * s, p.x - 2 * s, p.y + 26 * s, "#7a4a21", 2.5 * s);
  line(ctx, p.x + 8 * s, p.y + 15 * s, p.x + 8 * s, p.y + 26 * s, "#7a4a21", 2.5 * s);
}

function paintMushroom(ctx, p) {
  const s = p.s;
  box(ctx, p.x - 8 * s, p.y - 22 * s, 16 * s, 24 * s, "#f3e6cf", 6 * s);
  ctx.beginPath();
  ctx.arc(p.x, p.y - 20 * s, 27 * s, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = p.c;
  ctx.fill();
  circle(ctx, p.x - 13 * s, p.y - 34 * s, 5 * s, "#fff7e8");
  circle(ctx, p.x + 8 * s, p.y - 42 * s, 6 * s, "#fff7e8");
  circle(ctx, p.x + 17 * s, p.y - 28 * s, 4 * s, "#fff7e8");
  ellipse(ctx, p.x, p.y + 3 * s, 24 * s, 5 * s, "rgba(0,0,0,0.12)");
}

function paintPot(ctx, p) {
  const s = p.s;
  paintFern(ctx, { ...p, y: p.y - 26 * s, s: s * 0.82 });
  tri(ctx, p.x - 24 * s, p.y - 28 * s, p.x + 24 * s, p.y - 28 * s, p.x + 16 * s, p.y + 14 * s, p.c);
  tri(ctx, p.x - 24 * s, p.y - 28 * s, p.x - 16 * s, p.y + 14 * s, p.x + 16 * s, p.y + 14 * s, p.c);
  box(ctx, p.x - 27 * s, p.y - 38 * s, 54 * s, 13 * s, p.c2 || "#a8552f", 4 * s);
  line(ctx, p.x - 19 * s, p.y - 8 * s, p.x + 19 * s, p.y - 8 * s, "rgba(255,240,210,0.65)", 3 * s);
}

function paintVine(ctx, p) {
  const s = p.s;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y - 90 * s);
  ctx.bezierCurveTo(p.x + 34 * s, p.y - 60 * s, p.x - 34 * s, p.y - 30 * s, p.x + 6 * s, p.y + 6 * s);
  ctx.strokeStyle = "#2e7d5b";
  ctx.lineWidth = 4 * s;
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const lx = p.x + Math.sin(t * 5.2) * 24 * s;
    const ly = p.y - 86 * s + t * 88 * s;
    ellipse(ctx, lx + (i % 2 ? 13 : -13) * s, ly, 13 * s, 6.5 * s, i % 2 ? p.c : "#3f9e6e", i % 2 ? 0.6 : -0.6);
  }
  circle(ctx, p.x + 8 * s, p.y + 12 * s, 6 * s, p.c2 || "#c2436b");
}

function paintBee(ctx, p) {
  const s = p.s;
  ellipse(ctx, p.x - 6 * s, p.y - 13 * s, 13 * s, 7 * s, "rgba(220,240,255,0.85)", -0.5);
  ellipse(ctx, p.x + 9 * s, p.y - 13 * s, 12 * s, 6.5 * s, "rgba(220,240,255,0.7)", 0.5);
  ellipse(ctx, p.x, p.y, 18 * s, 13 * s, p.c);
  line(ctx, p.x - 6 * s, p.y - 11 * s, p.x - 6 * s, p.y + 11 * s, "#3a2a1a", 5 * s);
  line(ctx, p.x + 5 * s, p.y - 12 * s, p.x + 5 * s, p.y + 12 * s, "#3a2a1a", 5 * s);
  circle(ctx, p.x + 17 * s, p.y - 2 * s, 2.6 * s, "#20242a");
  ctx.beginPath();
  ctx.arc(p.x - 30 * s, p.y + 16 * s, 16 * s, 0.4, 2.4);
  ctx.strokeStyle = "rgba(90,90,90,0.4)";
  ctx.setLineDash([3, 5]);
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.setLineDash([]);
}

function paintSnail(ctx, p) {
  const s = p.s;
  const flip = p.flip ? -1 : 1;
  ellipse(ctx, p.x, p.y, 30 * s, 10 * s, "#a8c69f");
  circle(ctx, p.x + 26 * s * flip, p.y - 8 * s, 9 * s, "#a8c69f");
  line(ctx, p.x + 28 * s * flip, p.y - 15 * s, p.x + 34 * s * flip, p.y - 30 * s, "#7fae74", 3 * s);
  line(ctx, p.x + 21 * s * flip, p.y - 15 * s, p.x + 20 * s * flip, p.y - 31 * s, "#7fae74", 3 * s);
  circle(ctx, p.x + 35 * s * flip, p.y - 32 * s, 4 * s, "#33523a");
  circle(ctx, p.x + 20 * s * flip, p.y - 33 * s, 4 * s, "#33523a");
  circle(ctx, p.x - 8 * s * flip, p.y - 18 * s, 24 * s, p.c);
  ring(ctx, p.x - 8 * s * flip, p.y - 18 * s, 16 * s, p.c2 || "#8a4b2a", 4 * s);
  ring(ctx, p.x - 8 * s * flip, p.y - 18 * s, 8 * s, p.c2 || "#8a4b2a", 3.5 * s);
  circle(ctx, p.x - 8 * s * flip, p.y - 18 * s, 3.5 * s, "#8a4b2a");
}

function paintWateringCan(ctx, p) {
  const s = p.s;
  const flip = p.flip ? -1 : 1;
  box(ctx, p.x - 24 * s, p.y - 26 * s, 48 * s, 38 * s, p.c, 7 * s);
  line(ctx, p.x - 20 * s * flip, p.y - 8 * s, p.x - 46 * s * flip, p.y - 30 * s, p.c, 9 * s);
  circle(ctx, p.x - 49 * s * flip, p.y - 33 * s, 9 * s, p.c2 || "#7a8b99");
  ctx.beginPath();
  ctx.arc(p.x + 26 * s * flip, p.y - 8 * s, 17 * s, -1.2, 1.2, flip < 0);
  ctx.strokeStyle = p.c;
  ctx.lineWidth = 6 * s;
  ctx.stroke();
  ellipse(ctx, p.x, p.y - 28 * s, 15 * s, 5 * s, "#33523a");
  for (let i = 0; i < 3; i++) {
    line(ctx, p.x - (52 + i * 5) * s * flip, p.y - 22 * s, p.x - (58 + i * 7) * s * flip, p.y - 2 * s, "rgba(90,170,220,0.8)", 2.5 * s);
  }
}

function paintBench(ctx, p) {
  const s = p.s;
  for (let i = 0; i < 3; i++) box(ctx, p.x - 52 * s, p.y - 44 * s + i * 13 * s, 104 * s, 8 * s, p.c, 3 * s);
  box(ctx, p.x - 56 * s, p.y - 4 * s, 112 * s, 10 * s, p.c, 3 * s);
  box(ctx, p.x - 48 * s, p.y + 6 * s, 9 * s, 26 * s, "#4a3520", 2);
  box(ctx, p.x + 39 * s, p.y + 6 * s, 9 * s, 26 * s, "#4a3520", 2);
  box(ctx, p.x - 50 * s, p.y - 46 * s, 8 * s, 44 * s, "#4a3520", 2);
  box(ctx, p.x + 42 * s, p.y - 46 * s, 8 * s, 44 * s, "#4a3520", 2);
}

function paintFountain(ctx, p) {
  const s = p.s;
  ellipse(ctx, p.x, p.y + 26 * s, 58 * s, 15 * s, "#8fb8c9");
  ellipse(ctx, p.x, p.y + 22 * s, 50 * s, 12 * s, "#bfe6f2");
  box(ctx, p.x - 7 * s, p.y - 34 * s, 14 * s, 58 * s, "#7d94a6", 4 * s);
  ellipse(ctx, p.x, p.y - 36 * s, 30 * s, 9 * s, "#8fb8c9");
  circle(ctx, p.x, p.y - 56 * s, 9 * s, p.c);
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - 52 * s);
    ctx.quadraticCurveTo(p.x + i * 20 * s, p.y - 66 * s, p.x + i * 24 * s, p.y - 36 * s);
    ctx.strokeStyle = "rgba(140,210,240,0.9)";
    ctx.lineWidth = 3 * s;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(p.x + i * 13 * s, p.y - 34 * s);
    ctx.quadraticCurveTo(p.x + i * 26 * s, p.y - 6 * s, p.x + i * 22 * s, p.y + 20 * s);
    ctx.stroke();
  }
}

function paintTree(ctx, p) {
  const s = p.s;
  box(ctx, p.x - 8 * s, p.y - 58 * s, 16 * s, 62 * s, "#6d4525", 6 * s);
  line(ctx, p.x, p.y - 44 * s, p.x - 34 * s, p.y - 78 * s, "#6d4525", 8 * s);
  line(ctx, p.x, p.y - 52 * s, p.x + 36 * s, p.y - 86 * s, "#6d4525", 8 * s);
  circle(ctx, p.x, p.y - 104 * s, 46 * s, p.c);
  circle(ctx, p.x - 40 * s, p.y - 78 * s, 32 * s, p.c);
  circle(ctx, p.x + 40 * s, p.y - 80 * s, 34 * s, p.c);
  circle(ctx, p.x - 16 * s, p.y - 116 * s, 26 * s, p.c2 || "#3f9e6e");
  for (let i = 0; i < 7; i++) {
    const fx = p.x + ((i * 37) % 84 - 42) * s;
    const fy = p.y - (76 + ((i * 29) % 52)) * s;
    circle(ctx, fx, fy, 5.5 * s, p.fruit || "#e2543e");
  }
}

function paintCloud(ctx, p) {
  const s = p.s;
  ellipse(ctx, p.x, p.y, 42 * s, 17 * s, p.c);
  circle(ctx, p.x - 24 * s, p.y - 8 * s, 19 * s, p.c);
  circle(ctx, p.x + 4 * s, p.y - 15 * s, 24 * s, p.c);
  circle(ctx, p.x + 30 * s, p.y - 6 * s, 16 * s, p.c);
  ellipse(ctx, p.x, p.y + 8 * s, 38 * s, 10 * s, "rgba(120,140,170,0.18)");
}

function paintBoat(ctx, p) {
  const s = p.s;
  const flip = p.flip ? -1 : 1;
  line(ctx, p.x, p.y - 8 * s, p.x, p.y - 78 * s, "#6d4525", 5 * s);
  tri(ctx, p.x + 4 * s * flip, p.y - 76 * s, p.x + 4 * s * flip, p.y - 14 * s, p.x + 46 * s * flip, p.y - 14 * s, p.c);
  tri(ctx, p.x - 4 * s * flip, p.y - 66 * s, p.x - 4 * s * flip, p.y - 14 * s, p.x - 34 * s * flip, p.y - 14 * s, p.c2 || "#f6ecd7");
  tri(ctx, p.x, p.y - 80 * s, p.x + 20 * s * flip, p.y - 74 * s, p.x, p.y - 66 * s, "#c2436b");
  ctx.beginPath();
  ctx.moveTo(p.x - 52 * s, p.y - 8 * s);
  ctx.lineTo(p.x + 52 * s, p.y - 8 * s);
  ctx.lineTo(p.x + 36 * s, p.y + 16 * s);
  ctx.lineTo(p.x - 36 * s, p.y + 16 * s);
  ctx.closePath();
  ctx.fillStyle = "#8a4b2a";
  ctx.fill();
  line(ctx, p.x - 52 * s, p.y - 8 * s, p.x + 52 * s, p.y - 8 * s, "#c98f2e", 5 * s);
  circle(ctx, p.x - 18 * s, p.y + 3 * s, 5 * s, "#f2c14e");
  circle(ctx, p.x + 2 * s, p.y + 3 * s, 5 * s, "#f2c14e");
  circle(ctx, p.x + 22 * s, p.y + 3 * s, 5 * s, "#f2c14e");
}

function paintBook(ctx, p) {
  const s = p.s;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot || 0);
  box(ctx, -17 * s, -26 * s, 34 * s, 52 * s, p.c, 3 * s);
  box(ctx, -13 * s, -22 * s, 27 * s, 44 * s, "#fbf3df", 2 * s);
  box(ctx, -17 * s, -26 * s, 8 * s, 52 * s, p.c2 || "#7a3b4e", 3 * s);
  line(ctx, -4 * s, -12 * s, 9 * s, -12 * s, "#b99b57", 2.5 * s);
  line(ctx, -4 * s, -3 * s, 9 * s, -3 * s, "#b99b57", 2.5 * s);
  circle(ctx, 2 * s, 12 * s, 6 * s, p.c);
  ctx.restore();
}

function paintFish(ctx, p) {
  const s = p.s;
  const flip = p.flip ? -1 : 1;
  tri(ctx, p.x - 22 * s * flip, p.y, p.x - 44 * s * flip, p.y - 16 * s, p.x - 44 * s * flip, p.y + 16 * s, p.c2 || p.c);
  ellipse(ctx, p.x, p.y, 30 * s, 16 * s, p.c);
  tri(ctx, p.x - 2 * s, p.y - 13 * s, p.x + 10 * s * flip, p.y - 26 * s, p.x + 14 * s * flip, p.y - 11 * s, p.c2 || p.c);
  line(ctx, p.x + 8 * s * flip, p.y - 13 * s, p.x + 8 * s * flip, p.y + 13 * s, "rgba(255,255,255,0.55)", 5 * s);
  line(ctx, p.x - 6 * s * flip, p.y - 14 * s, p.x - 6 * s * flip, p.y + 14 * s, "rgba(255,255,255,0.4)", 5 * s);
  circle(ctx, p.x + 19 * s * flip, p.y - 4 * s, 3.6 * s, "#17303a");
  circle(ctx, p.x + 20 * s * flip, p.y - 5 * s, 1.3 * s, "#ffffff");
}

function paintCoral(ctx, p) {
  const s = p.s;
  ctx.strokeStyle = p.c;
  ctx.lineCap = "round";
  const branches = [[0, 0, 0, -52], [0, -26, -24, -48], [0, -34, 24, -58], [-12, -38, -30, -66], [12, -44, 30, -72]];
  for (const [x1, y1, x2, y2] of branches) {
    ctx.beginPath();
    ctx.moveTo(p.x + x1 * s, p.y + y1 * s);
    ctx.quadraticCurveTo(p.x + (x1 + x2) / 2 * s, p.y + (y1 + y2) / 2 * s - 6 * s, p.x + x2 * s, p.y + y2 * s);
    ctx.lineWidth = 9 * s;
    ctx.stroke();
    circle(ctx, p.x + x2 * s, p.y + y2 * s, 6 * s, p.c2 || "#ffd9a0");
  }
  ellipse(ctx, p.x, p.y + 4 * s, 30 * s, 7 * s, "rgba(0,0,0,0.15)");
}

function paintShell(ctx, p) {
  const s = p.s;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 24 * s, Math.PI * 0.95, Math.PI * 2.05);
  ctx.closePath();
  ctx.fillStyle = p.c;
  ctx.fill();
  for (let i = -2; i <= 2; i++) {
    line(ctx, p.x, p.y, p.x + i * 10 * s, p.y - (22 - Math.abs(i) * 4) * s, p.c2 || "#d98aa6", 2.5 * s);
  }
  ellipse(ctx, p.x, p.y + 2 * s, 16 * s, 6 * s, p.c2 || "#d98aa6");
  circle(ctx, p.x, p.y - 6 * s, 5 * s, "#fff7e8");
}

function paintTeapot(ctx, p) {
  const s = p.s;
  const flip = p.flip ? -1 : 1;
  ellipse(ctx, p.x, p.y, 30 * s, 23 * s, p.c);
  ellipse(ctx, p.x, p.y - 20 * s, 16 * s, 7 * s, p.c2 || "#8a4b6e");
  circle(ctx, p.x, p.y - 29 * s, 6 * s, "#f2c14e");
  ctx.beginPath();
  ctx.moveTo(p.x - 26 * s * flip, p.y - 8 * s);
  ctx.quadraticCurveTo(p.x - 48 * s * flip, p.y - 22 * s, p.x - 52 * s * flip, p.y - 38 * s);
  ctx.lineWidth = 10 * s;
  ctx.strokeStyle = p.c;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(p.x + 32 * s * flip, p.y - 4 * s, 15 * s, -1.25, 1.25, flip < 0);
  ctx.lineWidth = 6 * s;
  ctx.stroke();
  circle(ctx, p.x - 8 * s, p.y + 2 * s, 6 * s, "#fff7e8");
  circle(ctx, p.x + 9 * s, p.y + 8 * s, 4.5 * s, "#fff7e8");
  ellipse(ctx, p.x, p.y + 23 * s, 26 * s, 5 * s, "rgba(0,0,0,0.14)");
}

function paintPine(ctx, p) {
  const s = p.s;
  box(ctx, p.x - 6 * s, p.y - 18 * s, 12 * s, 22 * s, "#6d4525", 3 * s);
  tri(ctx, p.x - 34 * s, p.y - 14 * s, p.x, p.y - 62 * s, p.x + 34 * s, p.y - 14 * s, p.c);
  tri(ctx, p.x - 27 * s, p.y - 44 * s, p.x, p.y - 90 * s, p.x + 27 * s, p.y - 44 * s, p.c);
  tri(ctx, p.x - 19 * s, p.y - 72 * s, p.x, p.y - 114 * s, p.x + 19 * s, p.y - 72 * s, p.c2 || "#2e7d5b");
  tri(ctx, p.x - 9 * s, p.y - 98 * s, p.x, p.y - 114 * s, p.x + 9 * s, p.y - 98 * s, "#ffffff");
}

function paintCabin(ctx, p) {
  const s = p.s;
  box(ctx, p.x - 46 * s, p.y - 52 * s, 92 * s, 56 * s, p.c, 4 * s);
  tri(ctx, p.x - 58 * s, p.y - 50 * s, p.x, p.y - 96 * s, p.x + 58 * s, p.y - 50 * s, p.c2 || "#7a3b2e");
  tri(ctx, p.x - 58 * s, p.y - 50 * s, p.x, p.y - 96 * s, p.x + 58 * s, p.y - 50 * s, "rgba(255,255,255,0.0)");
  box(ctx, p.x + 24 * s, p.y - 92 * s, 14 * s, 30 * s, "#8a8f96", 2);
  circle(ctx, p.x + 32 * s, p.y - 102 * s, 8 * s, "rgba(255,255,255,0.75)");
  circle(ctx, p.x + 40 * s, p.y - 116 * s, 11 * s, "rgba(255,255,255,0.55)");
  box(ctx, p.x - 13 * s, p.y - 40 * s, 26 * s, 44 * s, "#5d3a22", 3 * s);
  circle(ctx, p.x + 7 * s, p.y - 18 * s, 3 * s, "#f2c14e");
  box(ctx, p.x - 38 * s, p.y - 42 * s, 20 * s, 20 * s, "#ffe6a0", 2);
  box(ctx, p.x + 20 * s, p.y - 42 * s, 20 * s, 20 * s, "#ffe6a0", 2);
  line(ctx, p.x - 28 * s, p.y - 42 * s, p.x - 28 * s, p.y - 22 * s, "#5d3a22", 2.5 * s);
  line(ctx, p.x + 30 * s, p.y - 42 * s, p.x + 30 * s, p.y - 22 * s, "#5d3a22", 2.5 * s);
}

function paintClock(ctx, p) {
  const s = p.s;
  circle(ctx, p.x, p.y, 34 * s, "#7a4a21");
  circle(ctx, p.x, p.y, 28 * s, "#fff7e8");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, p.x + Math.cos(a) * 22 * s, p.y + Math.sin(a) * 22 * s, i % 3 === 0 ? 3 * s : 1.8 * s, "#7a4a21");
  }
  const hourA = ((p.hour || 4) / 12) * Math.PI * 2 - Math.PI / 2;
  const minA = ((p.minute || 20) / 60) * Math.PI * 2 - Math.PI / 2;
  line(ctx, p.x, p.y, p.x + Math.cos(hourA) * 15 * s, p.y + Math.sin(hourA) * 15 * s, "#33523a", 5 * s);
  line(ctx, p.x, p.y, p.x + Math.cos(minA) * 22 * s, p.y + Math.sin(minA) * 22 * s, "#c2436b", 3.5 * s);
  circle(ctx, p.x, p.y, 4 * s, "#c98f2e");
  tri(ctx, p.x - 10 * s, p.y - 38 * s, p.x, p.y - 52 * s, p.x + 10 * s, p.y - 38 * s, "#c98f2e");
}

function paintGear(ctx, p) {
  const s = p.s;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot || 0);
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((i / 8) * Math.PI * 2);
    box(ctx, -6 * s, -36 * s, 12 * s, 16 * s, p.c, 3 * s);
    ctx.restore();
  }
  circle(ctx, 0, 0, 27 * s, p.c);
  circle(ctx, 0, 0, 17 * s, p.c2 || "#e8dcc0");
  circle(ctx, 0, 0, 7 * s, "#7a5a1e");
  ctx.restore();
}

function paintBalloon(ctx, p) {
  const s = p.s;
  ellipse(ctx, p.x, p.y - 30 * s, 34 * s, 42 * s, p.c);
  ellipse(ctx, p.x - 12 * s, p.y - 46 * s, 11 * s, 20 * s, "rgba(255,255,255,0.35)", -0.3);
  line(ctx, p.x - 24 * s, p.y - 62 * s, p.x - 16 * s, p.y + 22 * s, p.c2 || "#f2c14e", 6 * s);
  line(ctx, p.x + 24 * s, p.y - 62 * s, p.x + 16 * s, p.y + 22 * s, p.c2 || "#f2c14e", 6 * s);
  line(ctx, p.x, p.y - 72 * s, p.x, p.y + 22 * s, "rgba(255,255,255,0.5)", 5 * s);
  line(ctx, p.x - 16 * s, p.y + 22 * s, p.x - 12 * s, p.y + 40 * s, "#7a4a21", 2.5 * s);
  line(ctx, p.x + 16 * s, p.y + 22 * s, p.x + 12 * s, p.y + 40 * s, "#7a4a21", 2.5 * s);
  box(ctx, p.x - 15 * s, p.y + 40 * s, 30 * s, 20 * s, "#a86a35", 3 * s);
  line(ctx, p.x - 15 * s, p.y + 48 * s, p.x + 15 * s, p.y + 48 * s, "#7a4a21", 3 * s);
}

function paintKite(ctx, p) {
  const s = p.s;
  tri(ctx, p.x, p.y - 44 * s, p.x + 30 * s, p.y, p.x, p.y + 44 * s, p.c);
  tri(ctx, p.x, p.y - 44 * s, p.x - 30 * s, p.y, p.x, p.y + 44 * s, p.c2 || "#f2c14e");
  line(ctx, p.x, p.y - 44 * s, p.x, p.y + 44 * s, "rgba(60,40,20,0.5)", 2.5 * s);
  line(ctx, p.x - 30 * s, p.y, p.x + 30 * s, p.y, "rgba(60,40,20,0.5)", 2.5 * s);
  ctx.beginPath();
  ctx.moveTo(p.x, p.y + 44 * s);
  ctx.quadraticCurveTo(p.x - 26 * s, p.y + 78 * s, p.x + 8 * s, p.y + 108 * s);
  ctx.strokeStyle = "#5d4a24";
  ctx.lineWidth = 2.5 * s;
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const bx = p.x + (i % 2 ? -14 : 2) * s;
    const by = p.y + (62 + i * 20) * s;
    tri(ctx, bx, by, bx + 16 * s, by + 7 * s, bx, by + 14 * s, i % 2 ? "#c2436b" : "#2e9db8");
  }
}

function paintCat(ctx, p) {
  const s = p.s;
  const flip = p.flip ? -1 : 1;
  ctx.beginPath();
  ctx.moveTo(p.x - 24 * s * flip, p.y + 8 * s);
  ctx.quadraticCurveTo(p.x - 52 * s * flip, p.y - 6 * s, p.x - 46 * s * flip, p.y - 34 * s);
  ctx.strokeStyle = p.c;
  ctx.lineWidth = 9 * s;
  ctx.lineCap = "round";
  ctx.stroke();
  ellipse(ctx, p.x, p.y, 30 * s, 19 * s, p.c);
  circle(ctx, p.x + 28 * s * flip, p.y - 14 * s, 17 * s, p.c);
  tri(ctx, p.x + 16 * s * flip, p.y - 26 * s, p.x + 20 * s * flip, p.y - 42 * s, p.x + 30 * s * flip, p.y - 28 * s, p.c);
  tri(ctx, p.x + 30 * s * flip, p.y - 28 * s, p.x + 40 * s * flip, p.y - 42 * s, p.x + 43 * s * flip, p.y - 24 * s, p.c);
  circle(ctx, p.x + 24 * s * flip, p.y - 16 * s, 2.8 * s, "#20242a");
  circle(ctx, p.x + 36 * s * flip, p.y - 16 * s, 2.8 * s, "#20242a");
  tri(ctx, p.x + 28 * s * flip, p.y - 9 * s, p.x + 33 * s * flip, p.y - 9 * s, p.x + 30 * s * flip, p.y - 5 * s, "#c2436b");
  for (let i = 0; i < 3; i++) {
    line(ctx, p.x + (-12 + i * 12) * s, p.y - 16 * s, p.x + (-12 + i * 12) * s, p.y - 4 * s, p.c2 || "rgba(90,50,20,0.55)", 4 * s);
  }
  ellipse(ctx, p.x - 16 * s, p.y + 18 * s, 11 * s, 6 * s, p.c);
  ellipse(ctx, p.x + 18 * s, p.y + 18 * s, 11 * s, 6 * s, p.c);
}

function paintFrog(ctx, p) {
  const s = p.s;
  ellipse(ctx, p.x - 24 * s, p.y + 8 * s, 16 * s, 9 * s, p.c2 || "#2e7d5b", 0.4);
  ellipse(ctx, p.x + 24 * s, p.y + 8 * s, 16 * s, 9 * s, p.c2 || "#2e7d5b", -0.4);
  ellipse(ctx, p.x, p.y, 27 * s, 20 * s, p.c);
  ellipse(ctx, p.x, p.y + 7 * s, 17 * s, 11 * s, "#eaf6d8");
  circle(ctx, p.x - 14 * s, p.y - 19 * s, 9 * s, p.c);
  circle(ctx, p.x + 14 * s, p.y - 19 * s, 9 * s, p.c);
  circle(ctx, p.x - 14 * s, p.y - 20 * s, 5 * s, "#ffffff");
  circle(ctx, p.x + 14 * s, p.y - 20 * s, 5 * s, "#ffffff");
  circle(ctx, p.x - 14 * s, p.y - 20 * s, 2.6 * s, "#20242a");
  circle(ctx, p.x + 14 * s, p.y - 20 * s, 2.6 * s, "#20242a");
  ctx.beginPath();
  ctx.arc(p.x, p.y - 6 * s, 13 * s, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = "#1e4d33";
  ctx.lineWidth = 3 * s;
  ctx.stroke();
  circle(ctx, p.x - 19 * s, p.y - 4 * s, 5 * s, "rgba(240,150,170,0.7)");
  circle(ctx, p.x + 19 * s, p.y - 4 * s, 5 * s, "rgba(240,150,170,0.7)");
}

function paintTurtle(ctx, p) {
  const s = p.s;
  const flip = p.flip ? -1 : 1;
  ellipse(ctx, p.x - 26 * s, p.y + 14 * s, 13 * s, 7 * s, "#7fae74", 0.5);
  ellipse(ctx, p.x + 26 * s, p.y + 14 * s, 13 * s, 7 * s, "#7fae74", -0.5);
  ctx.beginPath();
  ctx.arc(p.x, p.y + 12 * s, 36 * s, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = p.c;
  ctx.fill();
  ring(ctx, p.x, p.y - 6 * s, 15 * s, p.c2 || "#2e5d43", 4 * s);
  circle(ctx, p.x - 24 * s, p.y - 2 * s, 8 * s, p.c2 || "#2e5d43");
  circle(ctx, p.x + 24 * s, p.y - 2 * s, 8 * s, p.c2 || "#2e5d43");
  circle(ctx, p.x + 42 * s * flip, p.y + 2 * s, 11 * s, "#8fc48a");
  circle(ctx, p.x + 46 * s * flip, p.y - 1 * s, 2.8 * s, "#20242a");
  ellipse(ctx, p.x, p.y + 15 * s, 38 * s, 6 * s, "#d9c98a");
}

function paintOwl(ctx, p) {
  const s = p.s;
  ellipse(ctx, p.x, p.y, 26 * s, 34 * s, p.c);
  ellipse(ctx, p.x, p.y + 12 * s, 17 * s, 20 * s, "#f3e6cf");
  tri(ctx, p.x - 24 * s, p.y - 24 * s, p.x - 14 * s, p.y - 44 * s, p.x - 4 * s, p.y - 28 * s, p.c);
  tri(ctx, p.x + 24 * s, p.y - 24 * s, p.x + 14 * s, p.y - 44 * s, p.x + 4 * s, p.y - 28 * s, p.c);
  circle(ctx, p.x - 11 * s, p.y - 14 * s, 11 * s, "#fff7e8");
  circle(ctx, p.x + 11 * s, p.y - 14 * s, 11 * s, "#fff7e8");
  circle(ctx, p.x - 11 * s, p.y - 14 * s, 5.5 * s, "#20242a");
  circle(ctx, p.x + 11 * s, p.y - 14 * s, 5.5 * s, "#20242a");
  circle(ctx, p.x - 13 * s, p.y - 16 * s, 1.8 * s, "#ffffff");
  circle(ctx, p.x + 9 * s, p.y - 16 * s, 1.8 * s, "#ffffff");
  tri(ctx, p.x - 5 * s, p.y - 4 * s, p.x + 5 * s, p.y - 4 * s, p.x, p.y + 4 * s, "#f2a541");
  ellipse(ctx, p.x - 27 * s, p.y + 8 * s, 9 * s, 20 * s, p.c2 || "#6d4525", 0.25);
  ellipse(ctx, p.x + 27 * s, p.y + 8 * s, 9 * s, 20 * s, p.c2 || "#6d4525", -0.25);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(p.x + (-9 + i * 9) * s, p.y + (10 + (i % 2) * 9) * s, 5 * s, 0.2, Math.PI - 0.2);
    ctx.strokeStyle = "#b99b57";
    ctx.lineWidth = 2.5 * s;
    ctx.stroke();
  }
}

function paintCandle(ctx, p) {
  const s = p.s;
  circle(ctx, p.x, p.y - 44 * s, 26 * s, "rgba(255,214,130,0.3)");
  box(ctx, p.x - 13 * s, p.y - 34 * s, 26 * s, 52 * s, p.c, 5 * s);
  ellipse(ctx, p.x - 8 * s, p.y - 30 * s, 6 * s, 10 * s, p.c);
  ellipse(ctx, p.x + 9 * s, p.y - 32 * s, 5 * s, 8 * s, p.c);
  line(ctx, p.x, p.y - 34 * s, p.x, p.y - 42 * s, "#4a3520", 3 * s);
  ellipse(ctx, p.x, p.y - 52 * s, 8 * s, 14 * s, "#ffb84d");
  ellipse(ctx, p.x, p.y - 49 * s, 4 * s, 8 * s, "#fff2c0");
  ellipse(ctx, p.x, p.y + 20 * s, 24 * s, 6 * s, "#8a6a35");
}

function paintBottle(ctx, p) {
  const s = p.s;
  box(ctx, p.x - 15 * s, p.y - 34 * s, 30 * s, 56 * s, p.c, 9 * s);
  box(ctx, p.x - 7 * s, p.y - 58 * s, 14 * s, 28 * s, p.c, 4 * s);
  box(ctx, p.x - 8 * s, p.y - 66 * s, 16 * s, 11 * s, "#c9a35f", 2);
  box(ctx, p.x - 11 * s, p.y - 18 * s, 22 * s, 26 * s, "#fbf3df", 2);
  circle(ctx, p.x, p.y - 8 * s, 6 * s, p.c2 || "#c2436b");
  line(ctx, p.x - 7 * s, p.y + 3 * s, p.x + 7 * s, p.y + 3 * s, "#b99b57", 2.5 * s);
  ellipse(ctx, p.x - 8 * s, p.y - 24 * s, 4 * s, 16 * s, "rgba(255,255,255,0.45)");
}

function paintGem(ctx, p) {
  const s = p.s;
  tri(ctx, p.x - 22 * s, p.y - 12 * s, p.x + 22 * s, p.y - 12 * s, p.x, p.y + 30 * s, p.c);
  tri(ctx, p.x - 22 * s, p.y - 12 * s, p.x - 10 * s, p.y - 28 * s, p.x + 10 * s, p.y - 28 * s, p.c2 || "#9fe8ff");
  tri(ctx, p.x - 22 * s, p.y - 12 * s, p.x + 10 * s, p.y - 28 * s, p.x + 22 * s, p.y - 12 * s, p.c2 || "#9fe8ff");
  line(ctx, p.x - 22 * s, p.y - 12 * s, p.x + 22 * s, p.y - 12 * s, "rgba(255,255,255,0.8)", 2.5 * s);
  line(ctx, p.x, p.y - 12 * s, p.x, p.y + 30 * s, "rgba(255,255,255,0.45)", 2 * s);
  circle(ctx, p.x - 8 * s, p.y - 20 * s, 3 * s, "#ffffff");
}

function paintUmbrella(ctx, p) {
  const s = p.s;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 52 * s, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = p.c;
  ctx.fill();
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - 52 * s);
    ctx.quadraticCurveTo(p.x + i * 18 * s, p.y - 26 * s, p.x + i * 26 * s, p.y);
    ctx.strokeStyle = p.c2 || "rgba(255,255,255,0.55)";
    ctx.lineWidth = 5 * s;
    ctx.stroke();
    circle(ctx, p.x + i * 26 * s, p.y, 5 * s, p.c);
  }
  line(ctx, p.x, p.y - 52 * s, p.x, p.y - 64 * s, "#7a4a21", 4 * s);
  line(ctx, p.x, p.y, p.x, p.y + 58 * s, "#7a4a21", 5 * s);
  ctx.beginPath();
  ctx.arc(p.x + 11 * s, p.y + 58 * s, 11 * s, Math.PI, Math.PI * 2.1);
  ctx.strokeStyle = "#7a4a21";
  ctx.lineWidth = 5 * s;
  ctx.stroke();
}

function paintStall(ctx, p) {
  const s = p.s;
  box(ctx, p.x - 58 * s, p.y - 6 * s, 116 * s, 14 * s, "#8a4b2a", 3 * s);
  box(ctx, p.x - 52 * s, p.y + 8 * s, 10 * s, 44 * s, "#6d4525", 2);
  box(ctx, p.x + 42 * s, p.y + 8 * s, 10 * s, 44 * s, "#6d4525", 2);
  line(ctx, p.x - 54 * s, p.y - 6 * s, p.x - 54 * s, p.y - 66 * s, "#6d4525", 6 * s);
  line(ctx, p.x + 54 * s, p.y - 6 * s, p.x + 54 * s, p.y - 66 * s, "#6d4525", 6 * s);
  for (let i = 0; i < 6; i++) {
    const x = p.x - 66 * s + i * 22 * s;
    tri(ctx, x, p.y - 62 * s, x + 11 * s, p.y - 92 * s, x + 22 * s, p.y - 62 * s, i % 2 ? "#f6ecd7" : p.c);
    circle(ctx, x + 11 * s, p.y - 60 * s, 7 * s, i % 2 ? "#f6ecd7" : p.c);
  }
  for (let i = 0; i < 5; i++) {
    circle(ctx, p.x - 40 * s + i * 20 * s, p.y - 18 * s, 9 * s, ["#e2543e", "#f2a541", "#e8c832", "#7fb069", "#c2436b"][i]);
    circle(ctx, p.x - 34 * s + i * 20 * s, p.y - 30 * s, 8 * s, ["#f2a541", "#e8c832", "#7fb069", "#c2436b", "#e2543e"][i]);
  }
}

function paintTelescope(ctx, p) {
  const s = p.s;
  const flip = p.flip ? -1 : 1;
  ctx.save();
  ctx.translate(p.x, p.y - 44 * s);
  ctx.rotate(-0.62 * flip);
  box(ctx, -58 * s, -13 * s, 116 * s, 26 * s, p.c, 12 * s);
  box(ctx, 34 * s, -16 * s, 26 * s, 32 * s, p.c2 || "#c98f2e", 8 * s);
  box(ctx, -72 * s, -8 * s, 18 * s, 16 * s, "#33523a", 5 * s);
  circle(ctx, 58 * s, 0, 11 * s, "#bfe6f2");
  line(ctx, -30 * s, -13 * s, -30 * s, 13 * s, "#c98f2e", 5 * s);
  line(ctx, 8 * s, -13 * s, 8 * s, 13 * s, "#c98f2e", 5 * s);
  ctx.restore();
  line(ctx, p.x, p.y - 36 * s, p.x - 34 * s, p.y + 34 * s, "#7a4a21", 7 * s);
  line(ctx, p.x, p.y - 36 * s, p.x + 34 * s, p.y + 34 * s, "#7a4a21", 7 * s);
  line(ctx, p.x, p.y - 36 * s, p.x, p.y + 34 * s, "#5d3a22", 6 * s);
  circle(ctx, p.x, p.y - 36 * s, 8 * s, "#c98f2e");
}

function paintPlanet(ctx, p) {
  const s = p.s;
  circle(ctx, p.x, p.y, 30 * s, p.c);
  ellipse(ctx, p.x - 10 * s, p.y - 12 * s, 13 * s, 8 * s, "rgba(255,255,255,0.35)", -0.4);
  circle(ctx, p.x + 12 * s, p.y + 8 * s, 7 * s, p.c2 || "rgba(90,50,90,0.4)");
  circle(ctx, p.x - 16 * s, p.y + 14 * s, 5 * s, p.c2 || "rgba(90,50,90,0.4)");
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 4 * s, 52 * s, 13 * s, -0.22, 0.15, Math.PI - 0.15);
  ctx.strokeStyle = "#f2c14e";
  ctx.lineWidth = 6 * s;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 4 * s, 52 * s, 13 * s, -0.22, Math.PI + 0.15, Math.PI * 2 - 0.15);
  ctx.strokeStyle = "rgba(242,193,78,0.55)";
  ctx.stroke();
}

function paintStar(ctx, p) {
  const s = p.s;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = (i % 2 ? 9 : 21) * s;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2 + (p.rot || 0);
    const x = p.x + Math.cos(a) * r;
    const y = p.y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = p.c;
  ctx.fill();
  circle(ctx, p.x, p.y, 4 * s, "#fff7e8");
}

function paintKey(ctx, p) {
  const s = p.s;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot || 0.5);
  ring(ctx, -26 * s, 0, 15 * s, p.c, 7 * s);
  line(ctx, -12 * s, 0, 42 * s, 0, p.c, 8 * s);
  line(ctx, 28 * s, 0, 28 * s, 16 * s, p.c, 7 * s);
  line(ctx, 42 * s, 0, 42 * s, 20 * s, p.c, 7 * s);
  circle(ctx, -26 * s, 0, 5 * s, "#fff7e8");
  ctx.restore();
}

function paintScroll(ctx, p) {
  const s = p.s;
  box(ctx, p.x - 34 * s, p.y - 24 * s, 68 * s, 48 * s, "#f3e6cf", 6 * s);
  ellipse(ctx, p.x - 34 * s, p.y, 9 * s, 24 * s, "#e2cfa4");
  ellipse(ctx, p.x + 34 * s, p.y, 9 * s, 24 * s, "#e2cfa4");
  line(ctx, p.x - 22 * s, p.y - 12 * s, p.x + 22 * s, p.y - 12 * s, "#b99b57", 3 * s);
  line(ctx, p.x - 22 * s, p.y - 2 * s, p.x + 14 * s, p.y - 2 * s, "#b99b57", 3 * s);
  line(ctx, p.x - 22 * s, p.y + 8 * s, p.x + 20 * s, p.y + 8 * s, "#b99b57", 3 * s);
  circle(ctx, p.x + 18 * s, p.y + 16 * s, 8 * s, p.c);
  tri(ctx, p.x + 14 * s, p.y + 22 * s, p.x + 22 * s, p.y + 22 * s, p.x + 18 * s, p.y + 34 * s, p.c);
}

const PAINTERS = {
  fern: paintFern,
  flower: paintFlower,
  lantern: paintLantern,
  butterfly: paintButterfly,
  bird: paintBird,
  mushroom: paintMushroom,
  pot: paintPot,
  vine: paintVine,
  bee: paintBee,
  snail: paintSnail,
  wateringCan: paintWateringCan,
  bench: paintBench,
  fountain: paintFountain,
  tree: paintTree,
  cloud: paintCloud,
  boat: paintBoat,
  book: paintBook,
  fish: paintFish,
  coral: paintCoral,
  shell: paintShell,
  teapot: paintTeapot,
  pine: paintPine,
  cabin: paintCabin,
  clock: paintClock,
  gear: paintGear,
  balloon: paintBalloon,
  kite: paintKite,
  cat: paintCat,
  frog: paintFrog,
  turtle: paintTurtle,
  owl: paintOwl,
  candle: paintCandle,
  bottle: paintBottle,
  gem: paintGem,
  umbrella: paintUmbrella,
  stall: paintStall,
  telescope: paintTelescope,
  planet: paintPlanet,
  star: paintStar,
  key: paintKey,
  scroll: paintScroll,
};

export function paintProp(ctx, prop) {
  const painter = PAINTERS[prop.kind];
  if (painter) painter(ctx, prop);
}

export function paintScene(ctx, scene, props) {
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  BACKDROPS[scene.backdrop](ctx, scene);
  const ordered = [...props].sort((a, b) => (a.layer || 0) - (b.layer || 0) || a.y - b.y);
  for (const prop of ordered) paintProp(ctx, prop);
  const vignette = ctx.createRadialGradient(280, 200, 240, 280, 210, 430);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(20,30,20,0.16)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}
