// differences.js — turns a scene's difference list into the right-hand
// picture, and decides whether a click landed on one of the changes.

// Most props are anchored at their feet; the clickable heart of a prop sits
// a little above its anchor. These offsets keep rings centred on the art.
const HEART_OFFSET = {
  fern: -34, flower: -34, lantern: 0, butterfly: 0, bird: -6, mushroom: -24,
  pot: -34, vine: -44, bee: 0, snail: -16, wateringCan: -16, bench: -22,
  fountain: -22, tree: -86, cloud: -6, boat: -34, book: 0, fish: 0,
  coral: -38, shell: -12, teapot: -8, pine: -58, cabin: -44, clock: 0,
  gear: 0, balloon: -26, kite: 0, cat: -10, frog: -8, turtle: -8, owl: -6,
  candle: -26, bottle: -26, gem: 0, umbrella: -30, stall: -34,
  telescope: -40, planet: 0, star: 0, key: 0, scroll: 0,
};

export function heartOf(prop) {
  const lift = (HEART_OFFSET[prop.kind] || 0) * (prop.s || 1);
  return { x: prop.x, y: prop.y + lift };
}

export function mutatedProps(scene) {
  const byId = new Map(scene.props.map((p) => [p.id, { ...p }]));
  for (const diff of scene.differences) {
    if (diff.type === "appear") {
      byId.set(diff.add.id, { ...diff.add });
      continue;
    }
    const target = byId.get(diff.prop);
    if (!target) continue;
    if (diff.type === "hide") byId.delete(diff.prop);
    else if (diff.type === "recolor") {
      target.c = diff.c;
      if (diff.c2 !== undefined) target.c2 = diff.c2;
    } else if (diff.type === "move") {
      target.x += diff.dx;
      target.y += diff.dy;
    } else if (diff.type === "resize") {
      target.s = (target.s || 1) * diff.factor;
    } else if (diff.type === "flip") {
      target.flip = !target.flip;
    } else if (diff.type === "retime") {
      target.hour = diff.hour;
      target.minute = diff.minute;
    }
  }
  return [...byId.values()];
}

// The spot a player must click: for a moved prop either its old home or its
// new one counts, so the hunt stays fair whichever panel they tap.
export function spotsFor(scene) {
  const originals = new Map(scene.props.map((p) => [p.id, p]));
  const mutated = new Map(mutatedProps(scene).map((p) => [p.id, p]));
  return scene.differences.map((diff, index) => {
    const before = originals.get(diff.prop);
    const after = mutated.get(diff.prop);
    const anchor = after || before;
    const spot = {
      index,
      label: diff.label,
      radius: diff.radius || 42,
      x: heartOf(anchor).x,
      y: heartOf(anchor).y,
      alsoX: null,
      alsoY: null,
    };
    if (before && after && diff.type === "move") {
      spot.alsoX = heartOf(before).x;
      spot.alsoY = heartOf(before).y;
    }
    return spot;
  });
}

export function hitSpot(spots, found, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const spot of spots) {
    if (found.has(spot.index)) continue;
    const candidates = [[spot.x, spot.y]];
    if (spot.alsoX !== null) candidates.push([spot.alsoX, spot.alsoY]);
    for (const [cx, cy] of candidates) {
      const dist = Math.hypot(x - cx, y - cy);
      if (dist <= spot.radius && dist < bestDist) {
        best = spot;
        bestDist = dist;
      }
    }
  }
  return best;
}

export function alreadyFound(spots, found, x, y) {
  for (const spot of spots) {
    if (!found.has(spot.index)) continue;
    if (Math.hypot(x - spot.x, y - spot.y) <= spot.radius) return true;
    if (spot.alsoX !== null && Math.hypot(x - spot.alsoX, y - spot.alsoY) <= spot.radius) {
      return true;
    }
  }
  return false;
}
