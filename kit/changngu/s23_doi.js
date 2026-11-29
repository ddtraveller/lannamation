// s23_doi.js - scene 23 of the film of Chang Ngu: Doi Chang Ngu (40 s). Two shots, through black: home at Wiang Phan Kham
// the white elephant kneels, Phrom climbs down and takes off its harness (the chronicle: "ลงจากหลังเปลื้องเครื่องแต่ง"),
// and it walks away alone; and on the plain the people follow it at a distance, out to a lone hill of limestone in the
// paddies (chiangsaen.js karstHill, the owner's pick), where in a burst of light, as at the river, it becomes the pearl
// snake again and slides into the cave at the hill's foot (the chronicle: "กลับกลายเป็นงูไปดังเก่าก็หนีเข้าสู่ดอย");
// the hill's name comes up in gold.
var C23_LONG = 54.85;
var C23_SOUND = {calls: []};
var C23_LINES = [[1.4, 12.0, "C110"], [12.27, 19.21, "C111"], [20.5, 31.64, "C112"], [31.9, 38.53, "C113"], [39.52, 46.46, "C114"]];
var C23_CUTS = [19.8];
var C23_HILL = [1360, 820, 1.7];                       // the hill: x, foot, size
var C23_CHANGE = [31.69, 35.62];                         // the burst: the elephant becomes the snake

// Home: the elephant kneels; Phrom climbs down; its harness off; it rises and goes.
function c23Home(t) {
  var village = cngVillage(), cam = WIDE * 0.66;
  pen.drawImage(cngSky("day"), 0, 0);
  cngClouds(t + 50, "day");
  pen.save(); pen.translate(-cam, 0); pen.drawImage(village.back, 0, 0); pen.restore();
  pen.drawImage(cngForgeGround(null, false), 0, 0);       // the yard's beaten earth, and on it (not under it, as in v2)
  decorate(t, cngYard(300, 884, 7), "back");                 // the yard's fowl (owner, 2026-10-25)
  var kneel = between(t, 1, 3.58) * (1 - between(t, 10.41, 12.23)), off = t > 7.95, go = between(t, 11.73, 19.8);
  var ex = mix(980, WIDE + 400, go * go);
  var e = elephant(ex, 860, {size: 0.55, face: 1, colour: "#f1ddd3", regalia: !off, howdah: true, sit: kneel,
                             step: go > 0 ? t / BEAT / 2.4 : 0, trunk: 0.3});
  var down = between(t, 3.86, 6.59), px = mix(e.seat[0], 620, down), py = mix(e.seat[1], 880, down);
  if (down <= 0) {                                         // in the howdah (the owner, 2026-11-18), his legs in it
    cngHowdahRider(e, 0.55, 1, cngPerson("boy", CNG_PHROM, {id: "phromdown", size: cngAgeSize(16), face: -1, feel: "happy",
                                                             reachA: undefined, reachB: undefined}));
  } else if (down < 1) {
    person(px, py, cngPerson("boy", CNG_PHROM, {id: "phromdown", size: cngAgeSize(16), face: -1, floor: down < 0.3 ? "astride" : undefined, feel: "happy"}));
    if (down > 0) {                                         // he slides down its far side to the ground clear of it: its body before
                                                            // him all the way, so his legs'
      elephant(ex, 860, {size: 0.55, face: 1, colour: "#f1ddd3", regalia: !off, sit: kneel,   // change from astride
                         step: go > 0 ? t / BEAT / 2.4 : 0, trunk: 0.3});                                 // to standing is not seen
    }
  } else {
    var lifts = t > 6.86 && t < 8.5;                         // he lifts the harness off, then stands watching it go
    person(620, 880, cngPerson("boy", CNG_PHROM, {id: "phromdown", size: cngAgeSize(16), face: 1, feel: go > 0 ? "sad" : "happy",
                                                 handA: lifts ? liftHand(0.8) : undefined, at: [ex, 640]}));
    if (off) {
      pen.fillStyle = "#c9962a"; pen.fillRect(480, 860, 120, 22);   // the harness, folded on the ground beside him
      pen.strokeStyle = "#8a5a1a"; pen.lineWidth = 2; pen.strokeRect(480, 860, 120, 22);
    }
  }
  cngBeds(t, "village", "frame");
  sceneryAir(t, {butterfly: null, petals: null, light: [0.45, 33]});
}

// The plain: the elephant goes out to the hill, the people far behind; the burst; the snake slides into the cave.
// The plain painted once (the scenery pass, 2026-10-26): Chang Ngu's range, the paddies in rows (sets.js
// cngPaddies()), and Doi Chang Ngu standing up out of them, its forest painted (chiangsaen.js karstHill()).
var C23_PLAIN = null;
function c23Plain() {
  if (C23_PLAIN) { return C23_PLAIN; }
  var paper = document.createElement("canvas");
  paper.width = WIDE;
  paper.height = 1080;
  var b = paper.getContext("2d");
  cngFar(b, 0, 760);
  csBand(b, 0, 740, WIDE, 340, "#b3cf82", "#8fb060");
  cngPaddies(b, 748, 10, WIDE);
  karstHill(b, C23_HILL[0], C23_HILL[1], C23_HILL[2], {});
  C23_PLAIN = paper;
  return paper;
}

function c23Hill(t) {
  pen.drawImage(cngSky("day"), 0, 0);
  cngClouds(t + 50, "day");
  pen.drawImage(c23Plain(), 0, 0);
  var cave = [C23_HILL[0] + 16 * C23_HILL[2], C23_HILL[1]];
  var walk = between(t, 20.0, C23_CHANGE[0]), ex = mix(200, cave[0] - 120, walk), changed = t > (C23_CHANGE[0] + C23_CHANGE[1]) / 2;
  if (!changed) {
    elephant(ex, 860, {size: 0.42, face: 1, colour: "#f1ddd3", step: walk < 1 ? t / BEAT / 2.4 : 0, trunk: 0.3});
  } else {                                                  // the snake, sliding into the cave: only what is outside shows
    var slide = between(t, C23_CHANGE[1], C23_CHANGE[1] + 6.5);
    pen.save();
    pen.beginPath(); pen.rect(0, 0, cave[0] + 10, 1080); pen.clip();
    riverSnake(mix(cave[0] - 120, cave[0] + 620, slide), cave[1] + 4, {size: 0.6, face: 1, kind: "naga", tail: "tuft"});
    pen.restore();
  }
  var people = between(t, 20.5, 39.52);                          // the people, far behind, following, then stopping to look
  for (var k = 0; k < 7; k++) {
    var x = mix(-200, 640, people) - k * 52, y = 856 + (k % 3) * 14;
    person(x, y, cngPerson(k % 2 ? "villager" : "weaver", {size: 0.42, id: "follower" + k, face: 1, step: people < 1 ? t / BEAT / 2 + k : 0,
                                                           feel: changed ? "surprised" : undefined, sabai: false}));
  }
  cngBurst(t, cave[0] - 80, 760, C23_CHANGE);
  var a = between(t, 39.77, 41.03) * (1 - between(t, 47.85, 48.85));   // the hill's name
  cngGoldName("ดอยจ๊างงู", "Doi Chang Ngu, the hill of the snake elephant", 560, 220, a);
  cngBeds(t, "fields", "frame");
  sceneryAir(t, {butterfly: null, petals: null, light: [0.45, 31]});
}

// Scene 23, the entry the film calls (SCENES): t, its own second, 0 to C23_LONG (40 s). Gives back nothing: it draws the
// whole sheet with pen. From sets.js: cngVillage(), cngFar(), cngPerson() with CNG_PHROM, cngAgeSize(), cngCutsOver();
// cngBurst(); from chiangsaen.js karstHill();
// from beasts.js elephant(); from naga.js riverSnake(). Its words are C23_LINES (C110 to C114). Its z plan: each shot's
// set, the elephant or the snake, the people, the burst and the name over all.
function cngSceneDoi(t) {
  if (t < C23_CUTS[0]) { c23Home(t); } else { c23Hill(t); }
  cngCutsOver(t, C23_CUTS);
}
