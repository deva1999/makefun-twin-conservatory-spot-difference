// hud.js — the brass-and-paper frame around the pictures: counters, pips,
// the lantern-light bar, and the end-of-glasshouse card.

import { SCENES } from "./scenes.js";

const el = (id) => document.getElementById(id);

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function renderLevelBar(levelIndex, totalDiffs, foundCount) {
  const scene = SCENES[levelIndex];
  el("levelName").textContent =
    `Glasshouse ${levelIndex + 1} of ${SCENES.length} · ${scene.name}`;
  const levelPips = el("levelPips");
  levelPips.innerHTML = "";
  SCENES.forEach((_, i) => {
    const pip = document.createElement("span");
    pip.className = "levelPip" + (i < levelIndex ? " done" : i === levelIndex ? " now" : "");
    levelPips.appendChild(pip);
  });
  const diffPips = el("diffPips");
  diffPips.innerHTML = "";
  for (let i = 0; i < totalDiffs; i++) {
    const pip = document.createElement("span");
    pip.className = "diffPip" + (i < foundCount ? " found" : "");
    diffPips.appendChild(pip);
  }
}

export function renderMeters(state) {
  const remaining = state.spots.length - state.found.size;
  el("remainValue").textContent = String(remaining);
  el("foundValue").textContent =
    `${state.found.size} of ${state.spots.length} found`;
  el("spineCount").textContent = String(remaining);
  el("spineWord").textContent = remaining === 1 ? "to find" : "to find";
  el("timeValue").textContent = formatClock(state.secondsLeft);
  el("timeSub").textContent =
    state.secondsLeft <= 20 ? "dusk is coming!" : "before dusk";
  el("timeMeter").classList.toggle("low", state.secondsLeft <= 20 && state.playing);
  el("scoreValue").textContent = String(state.score);
  el("streakValue").textContent =
    state.streak >= 2 ? `${state.streak} in a row — keep going` : "no streak yet";
  const share = Math.max(0, Math.min(1, state.secondsLeft / state.secondsTotal));
  el("timeFill").style.width = `${share * 100}%`;
  el("hintLeft").textContent = `×${state.hintsLeft}`;
  el("hintButton").disabled = state.hintsLeft <= 0 || !state.playing;
}

export function sayHint(text) {
  el("hintLine").textContent = text;
}

export function showOverlay({ title, text, stats, button }) {
  el("overlayTitle").textContent = title;
  el("overlayText").textContent = text;
  const box = el("overlayStats");
  box.innerHTML = "";
  for (const [value, label] of stats) {
    const cell = document.createElement("div");
    const big = document.createElement("b");
    big.textContent = value;
    cell.appendChild(big);
    cell.appendChild(document.createTextNode(label));
    box.appendChild(cell);
  }
  el("overlayButton").textContent = button;
  el("overlay").hidden = false;
  el("overlayButton").focus();
}

export function hideOverlay() {
  el("overlay").hidden = true;
}

export function overlayVisible() {
  return !el("overlay").hidden;
}
