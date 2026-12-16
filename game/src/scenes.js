// scenes.js — the six glasshouses, their props, and the quiet changes.
// Each difference names the prop it touches and how the right-hand panel
// differs; differences.js turns that into the mutated picture and the
// clickable spot. Labels are shown when a find lands, so a change always
// reads as a fair, nameable thing once it is found.

function prop(id, kind, x, y, s, c, extra = {}) {
  return { id, kind, x, y, s, c, ...extra };
}

function hide(id, label, radius = 40) {
  return { prop: id, type: "hide", label, radius };
}
function recolor(id, c, label, radius = 40, c2 = undefined) {
  return { prop: id, type: "recolor", c, c2, label, radius };
}
function move(id, dx, dy, label, radius = 44) {
  return { prop: id, type: "move", dx, dy, label, radius };
}
function resize(id, factor, label, radius = 44) {
  return { prop: id, type: "resize", factor, label, radius };
}
function flip(id, label, radius = 44) {
  return { prop: id, type: "flip", label, radius };
}
function appear(newProp, label, radius = 40) {
  return { prop: newProp.id, type: "appear", add: newProp, label, radius };
}
function retime(id, hour, minute, label, radius = 42) {
  return { prop: id, type: "retime", hour, minute, label, radius };
}

const dawnFernery = {
  name: "Dawn Fernery",
  subtitle: "First light, wet leaves, and a cat who swears nothing moved.",
  backdrop: "glasshouse",
  sky: ["#a8dcC8", "#d8f0d2", "#f7e8bc"],
  sun: "#ffd968",
  hill: "#8fbf8f",
  ground: "#5d9c68",
  seconds: 150,
  props: [
    prop("tree", "tree", 92, 348, 1.05, "#2e7d5b", { c2: "#43a873", fruit: "#e2543e" }),
    prop("fountain", "fountain", 282, 330, 1.0, "#c2436b"),
    prop("bench", "bench", 452, 356, 0.95, "#9a6a3f"),
    prop("cat", "cat", 452, 330, 0.72, "#e8913a", { c2: "rgba(120,60,20,0.6)", layer: 3 }),
    prop("lanternA", "lantern", 196, 118, 0.9, "#e2543e"),
    prop("lanternB", "lantern", 382, 104, 0.8, "#f2a541"),
    prop("butterflyA", "butterfly", 168, 196, 0.9, "#7a5fd0", { c2: "#c39bd8" }),
    prop("butterflyB", "butterfly", 430, 182, 0.75, "#2e9db8", { c2: "#9fe8ff", flip: true }),
    prop("bird", "bird", 322, 150, 0.8, "#3a7bd5", { c2: "#2a5a9e" }),
    prop("potA", "pot", 176, 382, 0.9, "#c96f4a"),
    prop("potB", "pot", 512, 388, 0.8, "#b8552f"),
    prop("mushroom", "mushroom", 52, 398, 0.9, "#d64541"),
    prop("snail", "snail", 238, 398, 0.85, "#e8a13a", { c2: "#a86a35" }),
    prop("can", "wateringCan", 352, 386, 0.85, "#3f8f7a", { c2: "#7a8b99" }),
    prop("bee", "bee", 252, 214, 0.8, "#f2c14e"),
    prop("frog", "frog", 404, 402, 0.7, "#57b368", { c2: "#2e7d5b", layer: 3 }),
    prop("flowerA", "flower", 140, 404, 0.9, "#e86a92"),
    prop("flowerB", "flower", 206, 410, 0.8, "#f2f0e6"),
    prop("flowerC", "flower", 486, 410, 0.85, "#7a5fd0"),
    prop("fernA", "fern", 26, 412, 1.0, "#2e7d5b"),
    prop("fernB", "fern", 540, 414, 0.95, "#35916a"),
    prop("vineA", "vine", 58, 96, 0.9, "#57b368", { c2: "#e86a92" }),
    prop("vineB", "vine", 508, 88, 0.85, "#43a873", { c2: "#f2a541" }),
    prop("cloud", "cloud", 268, 66, 0.9, "rgba(255,255,255,0.92)"),
  ],
  differences: [
    recolor("lanternA", "#f2c14e", "the red lantern turned gold"),
    hide("butterflyB", "the blue butterfly fluttered away"),
    recolor("cat", "#8a8f96", "the ginger cat went grey", 46, "rgba(60,60,70,0.6)"),
    move("snail", 44, -4, "the snail crept along the path"),
    hide("mushroom", "the spotted mushroom vanished"),
    resize("fountain", 0.78, "the fountain shrank a little", 56),
    recolor("flowerA", "#3a7bd5", "the pink flower bloomed blue"),
  ],
};

const nightMarket = {
  name: "Lantern Night Market",
  subtitle: "Steam, sugar and stallholders who rearrange things for fun.",
  backdrop: "market",
  sky: ["#2c2a55", "#6e3a63", "#c96f4a"],
  sun: "#ffd9a0",
  hill: "#4a3560",
  ground: "#5d4066",
  seconds: 145,
  props: [
    prop("stallA", "stall", 128, 322, 1.0, "#c2436b"),
    prop("stallB", "stall", 428, 322, 1.0, "#2e9db8"),
    prop("lanternA", "lantern", 84, 128, 0.85, "#e2543e"),
    prop("lanternB", "lantern", 196, 104, 0.75, "#f2c14e"),
    prop("lanternC", "lantern", 316, 122, 0.85, "#e86a92"),
    prop("lanternD", "lantern", 478, 100, 0.75, "#57b368"),
    prop("clock", "clock", 282, 196, 0.95, "#7a4a21", { hour: 7, minute: 25 }),
    prop("cat", "cat", 262, 384, 0.85, "#3a3f4a", { c2: "rgba(200,200,220,0.5)" }),
    prop("umbrella", "umbrella", 96, 300, 0.8, "#7a5fd0", { c2: "rgba(255,255,255,0.55)" }),
    prop("teapot", "teapot", 428, 288, 0.8, "#2e9db8", { c2: "#1e6e84" }),
    prop("bottleA", "bottle", 368, 292, 0.75, "#57b368", { c2: "#c2436b" }),
    prop("bottleB", "bottle", 492, 292, 0.75, "#c2436b", { c2: "#f2c14e" }),
    prop("bookA", "book", 92, 282, 0.8, "#c2436b", { rot: -0.12 }),
    prop("bookB", "book", 132, 284, 0.8, "#2e7d5b", { rot: 0.08 }),
    prop("bookC", "book", 168, 282, 0.8, "#3a7bd5", { rot: -0.05 }),
    prop("gem", "gem", 318, 356, 0.85, "#2ec4b6", { c2: "#9fe8ff" }),
    prop("owl", "owl", 516, 196, 0.8, "#8a6a4a", { c2: "#6d4525" }),
    prop("balloon", "balloon", 40, 190, 0.62, "#e2543e", { c2: "#f2c14e" }),
    prop("candle", "candle", 196, 368, 0.8, "#f3e6cf"),
    prop("key", "key", 348, 398, 0.8, "#f2c14e", { rot: 0.4 }),
    prop("starA", "star", 150, 56, 0.8, "#ffe9a8"),
    prop("starB", "star", 410, 48, 0.65, "#ffe9a8"),
  ],
  differences: [
    recolor("lanternC", "#2ec4b6", "the pink lantern turned teal"),
    retime("clock", 9, 50, "the market clock jumped ahead"),
    hide("bookB", "the green book left the stall"),
    flip("cat", "the market cat turned around", 48),
    recolor("umbrella", "#e2543e", "the violet umbrella turned red", 52),
    move("gem", -52, 6, "the teal gem slid across the stones"),
    hide("starB", "one small star went out", 30),
    resize("teapot", 1.3, "the teapot grew noticeably"),
  ],
};

const clockworkHarbor = {
  name: "Clockwork Harbor",
  subtitle: "Brass gears, patient boats, and a tide that keeps secrets.",
  backdrop: "harbor",
  sky: ["#7ec8e3", "#cdeffd", "#fdeec9"],
  sun: "#ffd968",
  hill: "#6a9a7a",
  ground: "#2e7fa8",
  seconds: 140,
  props: [
    prop("boatA", "boat", 138, 330, 1.05, "#e2543e", { c2: "#f6ecd7" }),
    prop("boatB", "boat", 428, 344, 0.9, "#2e9db8", { c2: "#ffe9a8", flip: true }),
    prop("gearA", "gear", 282, 150, 1.0, "#c98f2e", { c2: "#e8dcc0", rot: 0.3 }),
    prop("gearB", "gear", 352, 104, 0.72, "#a86a35", { c2: "#e8dcc0", rot: 0.9 }),
    prop("clock", "clock", 206, 108, 0.9, "#7a4a21", { hour: 3, minute: 40 }),
    prop("kite", "kite", 478, 120, 0.85, "#e86a92", { c2: "#f2c14e" }),
    prop("birdA", "bird", 84, 120, 0.8, "#f2f0e6", { c2: "#b8c4cc" }),
    prop("birdB", "bird", 330, 196, 0.7, "#3a7bd5", { c2: "#2a5a9e", flip: true }),
    prop("turtle", "turtle", 286, 382, 0.9, "#3f8f5a", { c2: "#2e5d43" }),
    prop("bottle", "bottle", 196, 380, 0.8, "#57b368", { c2: "#c2436b" }),
    prop("key", "key", 396, 398, 0.85, "#c98f2e", { rot: -0.3 }),
    prop("lantern", "lantern", 512, 238, 0.85, "#f2a541"),
    prop("cloudA", "cloud", 120, 58, 0.85, "rgba(255,255,255,0.95)"),
    prop("cloudB", "cloud", 420, 52, 0.7, "rgba(255,255,255,0.9)"),
    prop("fishA", "fish", 92, 392, 0.8, "#f2a541", { c2: "#e2543e" }),
    prop("fishB", "fish", 486, 398, 0.75, "#c2436b", { c2: "#7a3b63", flip: true }),
    prop("umbrella", "umbrella", 282, 292, 0.72, "#e8c832", { c2: "rgba(255,255,255,0.6)" }),
    prop("shell", "shell", 348, 402, 0.8, "#f2c9d4", { c2: "#d98aa6" }),
    prop("fern", "fern", 30, 340, 0.9, "#2e7d5b"),
    prop("pot", "pot", 528, 338, 0.75, "#c96f4a"),
  ],
  differences: [
    recolor("boatA", "#2e7d5b", "the red sail turned green", 52, "#f6ecd7"),
    move("gearB", 0, 34, "the small gear dropped a tooth lower"),
    retime("clock", 3, 5, "the harbor clock lost half an hour"),
    hide("birdB", "the blue gull flew off"),
    flip("turtle", "the turtle turned toward the boats", 48),
    recolor("fishA", "#2ec4b6", "the orange fish turned teal", 42, "#1e7a6e"),
    hide("shell", "the pink shell was taken by the tide", 34),
    resize("kite", 0.72, "the kite shrank against the sky", 48),
    appear(prop("star", "star", 250, 64, 0.9, "#f2c14e"), "a brass star appeared over the harbor", 34),
  ],
};

const alpineTeaHouse = {
  name: "Alpine Tea House",
  subtitle: "Snow on the roof, steam in the cups, mischief in the pines.",
  backdrop: "alpine",
  sky: ["#a8d8f0", "#e3f2fb", "#fdf3d8"],
  sun: "#ffd968",
  hill: "#7aa8c4",
  ground: "#eef6ee",
  seconds: 135,
  props: [
    prop("cabin", "cabin", 196, 348, 1.25, "#a86a4a", { c2: "#7a3b2e" }),
    prop("pineA", "pine", 56, 372, 1.05, "#1e5d43", { c2: "#2e7d5b" }),
    prop("pineB", "pine", 330, 380, 0.9, "#256b4a", { c2: "#35916a" }),
    prop("pineC", "pine", 512, 368, 1.1, "#1e5d43", { c2: "#2e7d5b" }),
    prop("bench", "bench", 428, 382, 0.9, "#9a6a3f"),
    prop("teapot", "teapot", 428, 356, 0.78, "#c2436b", { c2: "#8a2a4a" }),
    prop("cat", "cat", 330, 404, 0.75, "#f2f0e6", { c2: "rgba(140,140,150,0.6)" }),
    prop("owl", "owl", 512, 262, 0.78, "#8a6a4a", { c2: "#6d4525" }),
    prop("balloon", "balloon", 452, 128, 0.8, "#3a7bd5", { c2: "#f2c14e" }),
    prop("kite", "kite", 96, 118, 0.8, "#2ec4b6", { c2: "#e86a92" }),
    prop("lanternA", "lantern", 150, 268, 0.8, "#e2543e"),
    prop("lanternB", "lantern", 252, 268, 0.8, "#f2c14e"),
    prop("bird", "bird", 330, 140, 0.78, "#e86a92", { c2: "#b83a63" }),
    prop("flowerA", "flower", 120, 408, 0.85, "#e2543e"),
    prop("flowerB", "flower", 272, 412, 0.8, "#f2c14e"),
    prop("flowerC", "flower", 486, 412, 0.85, "#7a5fd0"),
    prop("mushroom", "mushroom", 384, 406, 0.85, "#7a5fd0"),
    prop("snail", "snail", 76, 408, 0.8, "#e86a92", { c2: "#b83a63", flip: true }),
    prop("cloud", "cloud", 268, 60, 0.9, "rgba(255,255,255,0.95)"),
    prop("bee", "bee", 382, 206, 0.75, "#f2c14e"),
    prop("fern", "fern", 540, 412, 0.9, "#2e7d5b"),
    prop("scroll", "scroll", 196, 404, 0.75, "#c2436b"),
  ],
  differences: [
    recolor("balloon", "#e2543e", "the blue balloon turned red", 50, "#f2c14e"),
    hide("owl", "the owl left its pine"),
    move("cat", -48, 0, "the white cat padded through the snow", 46),
    recolor("lanternB", "#57b368", "the gold lantern turned green"),
    resize("pineB", 1.28, "the middle pine shot up taller", 54),
    hide("flowerB", "the yellow flower hid under snow", 34),
    flip("bird", "the pink bird faced the other way"),
    recolor("teapot", "#2e9db8", "the rose teapot turned blue", 42, "#1e6e84"),
    move("mushroom", 36, -6, "the violet mushroom sprouted elsewhere", 38),
    appear(prop("star", "star", 386, 72, 0.85, "#f2c14e"), "a gold star appeared over the peaks", 34),
  ],
};

const coralLibrary = {
  name: "Coral Library",
  subtitle: "Books that swim, fish that read, and one very quiet librarian.",
  backdrop: "coral",
  sky: ["#0e4d6e", "#17708f", "#3aa6a0"],
  sun: "#bfeffd",
  hill: "#14665e",
  ground: "#e8d9a8",
  seconds: 130,
  props: [
    prop("bookA", "book", 92, 150, 1.0, "#c2436b", { rot: -0.14 }),
    prop("bookB", "book", 150, 132, 0.95, "#2e7d5b", { rot: 0.1 }),
    prop("bookC", "book", 208, 152, 1.0, "#3a7bd5", { rot: -0.06 }),
    prop("bookD", "book", 430, 140, 0.95, "#e8a13a", { rot: 0.12 }),
    prop("bookE", "book", 486, 158, 1.0, "#7a5fd0", { rot: -0.1 }),
    prop("fishA", "fish", 118, 248, 0.95, "#f2a541", { c2: "#e2543e" }),
    prop("fishB", "fish", 318, 196, 0.85, "#e86a92", { c2: "#b83a63", flip: true }),
    prop("fishC", "fish", 462, 258, 0.9, "#2ec4b6", { c2: "#1e7a6e" }),
    prop("coralA", "coral", 70, 402, 1.05, "#e86a92", { c2: "#ffd9a0" }),
    prop("coralB", "coral", 282, 408, 0.95, "#f28c5a", { c2: "#ffe9a8" }),
    prop("coralC", "coral", 500, 402, 1.05, "#c2436b", { c2: "#ffd9a0" }),
    prop("turtle", "turtle", 282, 300, 1.0, "#3f8f5a", { c2: "#2e5d43" }),
    prop("shellA", "shell", 168, 400, 0.9, "#f2c9d4", { c2: "#d98aa6" }),
    prop("shellB", "shell", 408, 404, 0.8, "#ffe9a8", { c2: "#e8a13a" }),
    prop("gem", "gem", 282, 104, 0.9, "#2ec4b6", { c2: "#9fe8ff" }),
    prop("bottle", "bottle", 368, 330, 0.85, "#57b368", { c2: "#c2436b" }),
    prop("scroll", "scroll", 196, 322, 0.85, "#c2436b"),
    prop("star", "star", 96, 336, 0.95, "#f2a541"),
    prop("snail", "snail", 470, 352, 0.8, "#7a5fd0", { c2: "#4a3a8a" }),
    prop("key", "key", 340, 110, 0.8, "#f2c14e", { rot: 0.7 }),
    prop("fernA", "fern", 36, 408, 1.0, "#1e8a6e"),
    prop("fernB", "fern", 536, 410, 0.95, "#2ea88a"),
    prop("lantern", "lantern", 282, 232, 0.7, "#f2c14e"),
  ],
  differences: [
    recolor("bookC", "#e2543e", "the blue book turned red", 40, "#8a2a2a"),
    hide("fishB", "the pink fish swam off the page"),
    move("turtle", 0, -38, "the turtle floated higher", 52),
    recolor("coralB", "#7a5fd0", "the orange coral turned violet", 48, "#c39bd8"),
    hide("gem", "the teal gem sank out of sight", 38),
    flip("fishC", "the teal fish turned around"),
    resize("star", 1.35, "the starfish grew", 40),
    move("key", -40, 26, "the brass key drifted down-left", 42),
    recolor("shellA", "#9fe8ff", "the pink shell turned ice blue", 36, "#5aa8c4"),
    hide("bookE", "the violet book closed and left", 40),
    appear(prop("butterfly", "butterfly", 392, 196, 0.8, "#f2c14e", { c2: "#e86a92" }), "a sea-butterfly appeared between the shelves", 40),
  ],
};

const starObservatory = {
  name: "Star Observatory",
  subtitle: "The last glasshouse, where the roof garden watches the sky.",
  backdrop: "observatory",
  sky: ["#141b3d", "#2c2a55", "#4a3a6e"],
  sun: "#f7ead0",
  hill: "#2a3a5e",
  ground: "#24382e",
  seconds: 125,
  props: [
    prop("telescope", "telescope", 196, 330, 1.15, "#3a5a8a", { c2: "#c98f2e" }),
    prop("planet", "planet", 428, 108, 1.0, "#c97a9e", { c2: "rgba(90,50,90,0.45)" }),
    prop("starA", "star", 92, 84, 0.9, "#ffe9a8"),
    prop("starB", "star", 196, 56, 0.7, "#ffe9a8"),
    prop("starC", "star", 318, 150, 0.8, "#fff2c0"),
    prop("starD", "star", 516, 196, 0.75, "#ffe9a8"),
    prop("owl", "owl", 96, 262, 0.9, "#6e5a8a", { c2: "#4a3a63" }),
    prop("clock", "clock", 330, 238, 0.9, "#7a4a21", { hour: 11, minute: 55 }),
    prop("gearA", "gear", 438, 262, 0.9, "#c98f2e", { c2: "#e8dcc0", rot: 0.5 }),
    prop("gearB", "gear", 502, 322, 0.7, "#a86a35", { c2: "#e8dcc0", rot: 1.1 }),
    prop("candle", "candle", 120, 384, 0.9, "#f3e6cf"),
    prop("book", "book", 262, 384, 0.95, "#2c3a6e", { rot: -0.1, c2: "#c98f2e" }),
    prop("scroll", "scroll", 340, 396, 0.85, "#7a5fd0"),
    prop("key", "key", 428, 396, 0.85, "#f2c14e", { rot: -0.5 }),
    prop("cat", "cat", 508, 380, 0.8, "#2c2f3a", { c2: "rgba(200,200,220,0.45)", flip: true, layer: 3 }),
    prop("lantern", "lantern", 56, 150, 0.85, "#f2a541"),
    prop("gem", "gem", 262, 150, 0.85, "#7a5fd0", { c2: "#c39bd8" }),
    prop("balloon", "balloon", 150, 168, 0.62, "#c2436b", { c2: "#f2c14e" }),
    prop("fernA", "fern", 30, 412, 1.0, "#1e5d43"),
    prop("fernB", "fern", 540, 414, 0.95, "#256b4a"),
    prop("flowerA", "flower", 196, 410, 0.85, "#e86a92"),
    prop("flowerB", "flower", 470, 412, 0.8, "#9fe8ff"),
    prop("butterfly", "butterfly", 386, 330, 0.75, "#9fe8ff", { c2: "#7a5fd0" }),
    prop("bottle", "bottle", 66, 330, 0.8, "#3a7bd5", { c2: "#f2c14e" }),
  ],
  differences: [
    recolor("planet", "#5aa8c4", "the rose planet turned blue", 54, "rgba(30,70,100,0.45)"),
    hide("starB", "one small star winked out", 30),
    retime("clock", 12, 20, "the observatory clock slipped past midnight"),
    flip("telescope", "the telescope swung to the other sky", 58),
    move("owl", 42, -18, "the owl hopped to a higher perch", 44),
    recolor("gem", "#2ec4b6", "the violet gem turned teal", 38, "#9fe8ff"),
    hide("butterfly", "the moon-butterfly vanished", 38),
    resize("gearA", 0.72, "the great gear shrank", 46),
    recolor("flowerA", "#f2c14e", "the pink night-flower turned gold", 36),
    move("key", -46, -8, "the brass key slid across the stones", 42),
    hide("bottle", "the blue bottle rolled away", 38),
    appear(prop("kite", "kite", 92, 60, 0.7, "#e86a92", { c2: "#f2c14e" }), "a kite appeared in the night sky", 44),
  ],
};

export const SCENES = [
  dawnFernery,
  nightMarket,
  clockworkHarbor,
  alpineTeaHouse,
  coralLibrary,
  starObservatory,
];

export const TOTAL_DIFFERENCES = SCENES.reduce(
  (sum, scene) => sum + scene.differences.length,
  0,
);
