// main.js — The Twin Conservatory: hunt the quiet changes between two
// near-identical glasshouse pictures before the lantern light runs out.
// Click either panel to mark a difference; wrong clicks cost light,
// hints glimmer near a hiding place, and six glasshouses raise the stakes.

import { SCENES, TOTAL_DIFFERENCES } from "./scenes.js";
import { paintScene, PANEL_W, PANEL_H } from "./paint.js";
import { mutatedProps, spotsFor, hitSpot, alreadyFound } from "./differences.js";
import {
  renderLevelBar, renderMeters, sayHint, showOverlay, hideOverlay, overlayVisible,
} from "./hud.js";
import {
  playFind, playMiss, playHint, playClear, playDusk, toggleMute, isMuted,
} from "./audio.js";
import { shotPlan } from "./shots.js";

const leftCanvas = document.getElementById("panelLeft");
const rightCanvas = document.getElementById("panelRight");
const leftCtx = leftCanvas.getContext("2d");
const rightCtx = rightCanvas.getContext("2d");

const state = {
  level: 0,
  spots: [],
  found: new Set(),
  secondsTotal: 150,
  secondsLeft: 150,
  score: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  playing: false,
  paused: false,
  campaignFound: 0,
  sparkles: [],
  misses: [],
  hintGlow: null,
  ring: { x: PANEL_W / 2, y: PANEL_H / 2, shown: false },
  lastTick: null,
  pose: false,
};

function scene() {
  return SCENES[state.level];
}

function startLevel(level, keepScore = true) {
  state.level = level;
  state.spots = spotsFor(scene());
  state.found = new Set();
  state.secondsTotal = scene().seconds;
  state.secondsLeft = scene().seconds;
  state.streak = 0;
  state.hintsLeft = 3;
  state.sparkles = [];
  state.misses = [];
  state.hintGlow = null;
  state.playing = true;
  state.paused = false;
  if (!keepScore) {
    state.score = 0;
    state.mistakes = 0;
    state.hintsUsed = 0;
    state.campaignFound = 0;
    state.bestStreak = 0;
  }
  hideOverlay();
  sayHint(
    `${scene().subtitle} ${state.spots.length} changes hide here — click either picture.`,
  );
  refresh();
}

function refresh() {
  renderLevelBar(state.level, state.spots.length, state.found.size);
  renderMeters(state);
  draw();
}

function drawMarker(ctx, x, y, radius, now) {
  const pulse = 1 + Math.sin(now / 260) * 0.045;
  ctx.beginPath();
  ctx.arc(x, y, radius * pulse, 0, Math.PI * 2);
  ctx.strokeStyle = "#c2436b";
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, radius * pulse + 5, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,250,240,0.9)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y - radius * pulse, 7, 0, Math.PI * 2);
  ctx.fillStyle = "#f2c14e";
  ctx.fill();
  ctx.strokeStyle = "#7a4a21";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawSparkles(ctx, now) {
  for (const spark of state.sparkles) {
    const age = (now - spark.born) / 900;
    if (age > 1) continue;
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2 + spark.seed;
      const dist = 14 + age * 46;
      const x = spark.x + Math.cos(angle) * dist;
      const y = spark.y + Math.sin(angle) * dist - age * 16;
      ctx.beginPath();
      ctx.arc(x, y, 4.5 * (1 - age) + 1, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 ? "rgba(242,193,78,0.95)" : "rgba(232,106,146,0.95)";
      ctx.fill();
    }
  }
  state.sparkles = state.sparkles.filter((s) => now - s.born < 950);
}

function drawMisses(ctx, now) {
  for (const miss of state.misses) {
    const age = (now - miss.born) / 700;
    if (age > 1) continue;
    const r = 13 + age * 8;
    ctx.strokeStyle = `rgba(214,69,65,${1 - age})`;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(miss.x - r, miss.y - r);
    ctx.lineTo(miss.x + r, miss.y + r);
    ctx.moveTo(miss.x + r, miss.y - r);
    ctx.lineTo(miss.x - r, miss.y + r);
    ctx.stroke();
  }
  state.misses = state.misses.filter((m) => now - m.born < 720);
}

function drawHintGlow(ctx, now) {
  if (!state.hintGlow) return;
  const age = (now - state.hintGlow.born) / 2600;
  if (age > 1) {
    state.hintGlow = null;
    return;
  }
  const spot = state.spots[state.hintGlow.index];
  const wobble = Math.sin(now / 180) * 6;
  ctx.beginPath();
  ctx.arc(spot.x, spot.y, Math.min(spot.radius, 46) + 16 + wobble, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(242,193,78,${0.95 - age * 0.5})`;
  ctx.lineWidth = 6;
  ctx.setLineDash([14, 10]);
  ctx.lineDashOffset = -now / 28;
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawKeyboardRing(ctx) {
  if (!state.ring.shown) return;
  ctx.beginPath();
  ctx.arc(state.ring.x, state.ring.y, 30, 0, Math.PI * 2);
  ctx.strokeStyle = "#c98f2e";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(state.ring.x, state.ring.y, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = "#c98f2e";
  ctx.fill();
}

function drawPanel(ctx, props, now) {
  paintScene(ctx, scene(), props);
  for (const spot of state.spots) {
    if (state.found.has(spot.index)) {
      drawMarker(ctx, spot.x, spot.y, Math.min(spot.radius, 44), now);
    }
  }
  drawHintGlow(ctx, now);
  drawSparkles(ctx, now);
  drawMisses(ctx, now);
  drawKeyboardRing(ctx);
  if (state.paused) {
    ctx.fillStyle = "rgba(20,40,32,0.55)";
    ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    ctx.fillStyle = "#fffaf0";
    ctx.font = "bold 40px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Paused", PANEL_W / 2, PANEL_H / 2);
    ctx.font = "italic 19px Georgia, serif";
    ctx.fillText("the lanterns wait for you", PANEL_W / 2, PANEL_H / 2 + 36);
  }
}

function draw(now = performance.now()) {
  drawPanel(leftCtx, scene().props, now);
  drawPanel(rightCtx, mutatedProps(scene()), now);
}

function remainingCount() {
  return state.spots.length - state.found.size;
}

function markAt(x, y) {
  if (!state.playing || state.paused || overlayVisible()) return;
  const spot = hitSpot(state.spots, state.found, x, y);
  if (!spot && alreadyFound(state.spots, state.found, x, y)) {
    sayHint("That change is already ringed — the others are still hiding.");
    return;
  }
  if (spot) {
    state.found.add(spot.index);
    state.campaignFound += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 20;
    state.score += gained;
    state.sparkles.push({ x: spot.x, y: spot.y, born: performance.now(), seed: spot.index });
    if (state.hintGlow && state.hintGlow.index === spot.index) state.hintGlow = null;
    playFind(state.streak);
    if (remainingCount() === 0) {
      clearLevel();
    } else {
      sayHint(
        `Found: ${spot.label}. +${gained} points — ${remainingCount()} still hidden.`,
      );
    }
  } else {
    state.streak = 0;
    state.mistakes += 1;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.misses.push({ x, y, born: performance.now() });
    playMiss();
    sayHint("Nothing changed there — the lanterns dim by 5 seconds. Look again, slowly.");
    if (state.secondsLeft <= 0) duskFalls();
  }
  refresh();
}

function clearLevel() {
  state.playing = false;
  const bonus = Math.round(state.secondsLeft) * 5;
  state.score += bonus;
  playClear();
  const last = state.level === SCENES.length - 1;
  if (last) {
    showOverlay({
      title: "The conservatory is yours",
      text:
        `All ${TOTAL_DIFFERENCES} quiet changes found across six glasshouses. ` +
        "The gardener bows, the cat pretends it helped.",
      stats: [
        [String(state.score), "final score"],
        [`${state.campaignFound}/${TOTAL_DIFFERENCES}`, "changes found"],
        [String(state.bestStreak), "best streak"],
      ],
      button: "Hunt again from dawn",
    });
  } else {
    showOverlay({
      title: `${scene().name} cleared`,
      text:
        `Every change ringed with ${Math.round(state.secondsLeft)} seconds of light to spare ` +
        `(+${bonus} bonus). The next glasshouse hides ${SCENES[state.level + 1].differences.length} changes ` +
        `in ${SCENES[state.level + 1].seconds} seconds.`,
      stats: [
        [String(state.score), "score so far"],
        [`${state.campaignFound}/${TOTAL_DIFFERENCES}`, "changes found"],
        [String(state.mistakes), "wrong clicks"],
      ],
      button: `Enter glasshouse ${state.level + 2}`,
    });
  }
  refresh();
}

function duskFalls() {
  state.playing = false;
  playDusk();
  showOverlay({
    title: "Dusk fell first",
    text:
      `${remainingCount()} change${remainingCount() === 1 ? "" : "s"} in the ${scene().name} ` +
      "stayed hidden as the lanterns went out. Dawn is generous — try the glasshouse again.",
    stats: [
      [String(state.score), "score so far"],
      [`${state.found.size}/${state.spots.length}`, "found here"],
      [String(state.hintsUsed), "hints used"],
    ],
    button: "Retry this glasshouse",
  });
  refresh();
}

function useHint() {
  if (!state.playing || state.paused || overlayVisible()) return;
  if (state.hintsLeft <= 0) {
    sayHint("No hints left in this glasshouse — trust your eyes.");
    return;
  }
  const hiding = state.spots.filter((s) => !state.found.has(s.index));
  if (hiding.length === 0) return;
  const spot = hiding[Math.floor(Math.random() * hiding.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 40);
  state.hintGlow = { index: spot.index, born: performance.now() };
  playHint();
  sayHint("A brass glimmer circles one hiding place (−40 points). Quick, before it fades!");
  refresh();
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  document.getElementById("pauseButton").firstChild.textContent =
    state.paused ? "Resume " : "Pause ";
  sayHint(state.paused ? "Paused. The pictures hold their breath." : "Back to the hunt.");
  refresh();
}

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

for (const canvas of [leftCanvas, rightCanvas]) {
  canvas.addEventListener("click", (event) => {
    const point = panelPoint(canvas, event);
    state.ring.x = point.x;
    state.ring.y = point.y;
    markAt(point.x, point.y);
  });
}

document.getElementById("hintButton").addEventListener("click", useHint);
document.getElementById("pauseButton").addEventListener("click", togglePause);
document.getElementById("restartButton").addEventListener("click", () => {
  if (state.pose) return;
  startLevel(state.level);
});
document.getElementById("soundButton").addEventListener("click", (event) => {
  const nowMuted = toggleMute();
  event.currentTarget.firstChild.textContent = nowMuted ? "Muted " : "Sound ";
  sayHint(nowMuted ? "Chimes off. The garden keeps its secrets quietly." : "Chimes on.");
});
document.getElementById("overlayButton").addEventListener("click", () => {
  if (state.level === SCENES.length - 1 && remainingCount() === 0) {
    startLevel(0, false);
  } else if (remainingCount() === 0) {
    startLevel(state.level + 1);
  } else {
    startLevel(state.level);
  }
});

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 42 : 18;
  if (key === "arrowleft") { state.ring.x = Math.max(0, state.ring.x - step); state.ring.shown = true; }
  else if (key === "arrowright") { state.ring.x = Math.min(PANEL_W, state.ring.x + step); state.ring.shown = true; }
  else if (key === "arrowup") { state.ring.y = Math.max(0, state.ring.y - step); state.ring.shown = true; }
  else if (key === "arrowdown") { state.ring.y = Math.min(PANEL_H, state.ring.y + step); state.ring.shown = true; }
  else if (key === "enter" && state.ring.shown) { markAt(state.ring.x, state.ring.y); return; }
  else if (key === "h") { useHint(); return; }
  else if (key === "p") { togglePause(); return; }
  else if (key === "r" && !state.pose) { startLevel(state.level); return; }
  else if (key === "m") { toggleMute(); sayHint(isMuted() ? "Chimes off." : "Chimes on."); return; }
  else return;
  event.preventDefault();
  draw();
});

function tick(now) {
  if (state.lastTick === null) state.lastTick = now;
  const elapsed = (now - state.lastTick) / 1000;
  state.lastTick = now;
  if (state.playing && !state.paused && !state.pose) {
    state.secondsLeft -= elapsed;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      duskFalls();
    }
    renderMeters(state);
  }
  draw(now);
  requestAnimationFrame(tick);
}

function applyShotPose(plan) {
  state.pose = true;
  startLevel(plan.level, false);
  state.found = new Set(plan.found);
  state.campaignFound = plan.found.length;
  state.secondsLeft = plan.secondsLeft;
  state.score = plan.score;
  state.streak = plan.streak;
  state.hintsLeft = plan.hintsLeft;
  if (plan.hintSpot !== undefined) {
    state.hintGlow = { index: plan.hintSpot, born: performance.now() };
  }
  sayHint(plan.message);
  refresh();
}

const shotName = new URLSearchParams(window.location.search).get("shot");
const plan = shotName ? shotPlan(shotName) : null;
if (plan) applyShotPose(plan);
else startLevel(0, false);

requestAnimationFrame(tick);

// A small handle for the maker's own play-tests; not part of the game.
window.__conservatory = { state, markAt, startLevel, useHint, SCENES };
