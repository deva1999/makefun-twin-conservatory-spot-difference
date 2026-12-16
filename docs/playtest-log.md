# Play-test log — The Twin Conservatory

Automated browser play-test (headless Chrome, real mouse clicks on the
right-hand panel at each difference's heart, 1280×800):

- Boot: glasshouse 1, 0 of 7 found, counter reads 7, no page errors.
- Glasshouse 1 cleared 7/7, overlay shown, score 1855 with time bonus.
- Glasshouse 2 cleared 8/8, score 3935.
- Glasshouse 3 cleared 9/9, score 6250.
- Glasshouse 4 cleared 10/10, score 8820.
- Glasshouse 5 cleared 11/11, score 11665.
- Glasshouse 6 cleared 12/12, final score 14805, campaign overlay shown,
  restart returns to glasshouse 1 with score reset.
- Wrong click in a corner: mistake counted, streak reset, 5 seconds lost.
- Hint key: hints 3 → 2, score docked 40, glimmer ring shown.
- Pause key toggles the paused veil; arrow keys move the brass ring and
  Enter marks a spot by keyboard.
- Page errors throughout: none.

Findings fixed during the pass: overlapping difference rings no longer
block a neighbouring unfound change (an unfound hit wins over the
already-ringed message), the dawn cat sits on top of its bench instead of
behind it, and the hint glimmer ring was tightened so it points at one
hiding place rather than half the panel.

Screenshots are real renders of the game in the same browser at the
?shot= poses listed in shots.json: cover (glasshouse 1, 3 found, 4 still
hidden), market (glasshouse 2, 4 of 8), coral (glasshouse 5, 6 of 11,
hint glimmering, 34 seconds of light), observatory (glasshouse 6, 8 of 12).
