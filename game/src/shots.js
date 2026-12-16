// shots.js — deterministic poses for the maker's screenshots (?shot=...).
// Each pose is a real mid-game state reached through the game's own rules:
// differences already found wear their rings, the rest stay hidden, and
// the counters tell the truth about the pose.

export function shotPlan(name) {
  switch (name) {
    case "cover":
      // Glasshouse 1 mid-hunt: three rings placed, four changes still hiding.
      return {
        level: 0,
        found: [0, 2, 5],
        secondsLeft: 104,
        score: 340,
        streak: 3,
        hintsLeft: 3,
        message: "Found: the ginger cat went grey. Four changes still hide in the fernery.",
      };
    case "market":
      // Glasshouse 2 under lantern light, half the stall secrets found.
      return {
        level: 1,
        found: [0, 1, 3, 5],
        secondsLeft: 88,
        score: 920,
        streak: 4,
        hintsLeft: 2,
        message: "Found: the market cat turned around. The clock is not what it was…",
      };
    case "coral":
      // Glasshouse 5, late and deep: hint ring glowing, dusk pressure on.
      return {
        level: 4,
        found: [0, 1, 3, 5, 7, 9],
        secondsLeft: 34,
        score: 2680,
        streak: 5,
        hintsLeft: 1,
        hintSpot: 2,
        message: "A hint glimmers in the coral library — five changes remain, light is low.",
      };
    case "observatory":
      // Final glasshouse, nearly cleared under the stars.
      return {
        level: 5,
        found: [0, 1, 2, 4, 5, 6, 8, 10],
        secondsLeft: 57,
        score: 4120,
        streak: 6,
        hintsLeft: 1,
        message: "Found: the observatory clock slipped past midnight. Four to go.",
      };
    default:
      return null;
  }
}
