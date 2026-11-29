// s25_today.js - scene 25 of the film of Chang Ngu: Chiang Saen today (30 s). One shot: evening on the road into
// Chiang Saen, the far hills and the town's trees, and at the roundabout the statue of Chang Ngu, three elephant
// heads on a snake's body, standing in its pool, the fountain lit (the Ministry of Culture's page: lit 18:00 to
// 21:00); then Bua-kham, who tells the kit's tales, comes in, says what the tale teaches, and says goodbye with a wai,
// as the first tale's goodbye (maeng/s14: the owner, 2026-10-21, a wai and not a wave); into black at the end.
var C25_LONG = 38.39;
var C25_SOUND = {calls: []};
var C25_LINES = [[1.4, 10.99, "C120"], [11.26, 15.99, "C121"], [18.79, 26.98, "C122"]];
// Its life (decorate.js; owner, 2026-10-25): a flock going home over the fields at dusk, after the words.
var C25_LIFE = [{name: "flock home at dusk", kind: "flock", layer: "back", course: [[27.39, 2150, 300], [35.39, -320, 240]]}];
var C25_SPEAKS = [[18.79, 26.64]];                      // Bua-kham says the moral herself: her mouth moves through it
var C25_WAI = [27.19, 27.69, 31.59, 32.09];                // the hands come up, are joined, part, are down
var C25_POOL = [880, 800, 0.9];                        // the pool: its middle's x and y, its size
var C25_RING = [880, 796, 370, 104];                   // the roundabout round it: its middle, its outer half-width and half-height
var C25_CLOSE = [1.7, 15.3, 18.19];                       // close on the statue at 1.7 times, easing out to the wide from 15.3 to 18.19 s

// The road into Chiang Saen at dusk, painted once (the scenery pass, 2026-10-26): Chang Ngu's range in the dusk's
// light, the paddies by the road, the town's trees painted at the right, all warm with the dusk; the road across.
// A sheet WIDE + 400 across, from x -200. e.g. pen.drawImage(c25Set(), -200, 0);
var C25_SET = null;
function c25Set() {
  if (C25_SET) { return C25_SET; }
  var paper = document.createElement("canvas");
  paper.width = WIDE + 400;
  paper.height = 1080;
  var b = paper.getContext("2d"), d;
  b.translate(200, 0);
  [-WIDE, 0, WIDE].forEach(function (w) { b.save(); b.translate(w, 0); cngFar(b, w, 640, "dusk"); b.restore(); });
  csBand(b, -200, 620, WIDE + 400, 460, "#8fa868", "#6f8a50");   // the fields by the road at dusk
  cngPaddies(b, 628, 6, WIDE + 200);
  [[1380, 0.24, "mango"], [1560, 0.28, "longan"], [1740, 0.22, "ratchaphruek"], [1880, 0.26, "mango"]].forEach(function (tr, k) {
    thkTreeOn(b, tr[0], 700, tr[1], 101 + k, [[tr[2], 20, 14]]);   // the town's trees, where the road goes in
  });
  b.globalCompositeOperation = "source-atop";             // the dusk's warm light over all
  b.fillStyle = "rgba(220, 110, 70, 0.16)";
  b.fillRect(-200, 0, WIDE + 400, 1080);
  b.globalCompositeOperation = "source-over";
  b.fillStyle = "#7a7470";                                // the road, across and into the town at the right
  b.fillRect(-200, 760, WIDE + 400, 70);
  var ring = C25_RING;                                    // the roundabout: the road runs round the statue's pool (the
  b.beginPath(); b.ellipse(ring[0], ring[1], ring[2], ring[3], 0, 0, 7); b.fill();   // owner, 2026-11-19), the island
  b.fillStyle = "#cfc6b4";                                // in its middle, a kerb and grass, the pool on it
  b.beginPath(); b.ellipse(ring[0], ring[1], ring[2] - 74, ring[3] - 38, 0, 0, 7); b.fill();
  b.fillStyle = "#7f9a5c";
  b.beginPath(); b.ellipse(ring[0], ring[1] + 2, ring[2] - 84, ring[3] - 46, 0, 0, 7); b.fill();
  b.fillStyle = "#e9e2c8";
  for (d = 0; d < WIDE; d += 120) { if (d + 60 < ring[0] - ring[2] - 10 || d > ring[0] + ring[2] + 10) { b.fillRect(d, 792, 60, 5); } }
  b.strokeStyle = "#e9e2c8"; b.lineWidth = 5; b.setLineDash([46, 40]);   // the lane's line goes round it too
  b.beginPath(); b.ellipse(ring[0], ring[1], ring[2] - 37, ring[3] - 19, 0, 0, 7); b.stroke();
  b.setLineDash([]);
  C25_SET = paper;
  return paper;
}

// u: 0 to 1 (held there outside it); gives back 0 to 1, eased in and out. e.g. var up = c25Ease((t - 18.4) / 0.5);
function c25Ease(u) { u = clamp(u); return u * u * (3 - 2 * u); }

// Scene 25, the entry the film calls (SCENES): t, its own second, 0 to C25_LONG (30 s). Gives back nothing: it draws the
// whole sheet with pen. From sets.js: cngSky("sunset"), cngClouds(), cngFar(), cngPaddies(); from chiangsaen.js statuePool();
// from myth.js changNgu(). Its words are C25_LINES (C120 to C122). Its z plan: the sky, the hills, the road, the pool
// and the statue on its plinth; Bua-kham before them; the black over all at the end.
function cngSceneToday(t) {
  var pool = C25_POOL;
  pen.drawImage(cngSky("sunset"), 0, 0);                 // a sunset of its own, the sun low over the hills
  scenerySun(t, 420, mix(300, 380, t / C25_LONG), 30, {glow: 10, colour: "255, 180, 100", disc: ["#fff2d0", "#ffcf80", "#ffaa5a"]});
  cngClouds(t + 140, "dusk");
  decorate(t, C25_LIFE, "back");                      // on the frame, under the camera's close
  var out = c25Ease((t - C25_CLOSE[1]) / (C25_CLOSE[2] - C25_CLOSE[1])), zoom = mix(C25_CLOSE[0], 1, out);
  pen.save();                                                          // the camera: close on the statue, then the wide
  pen.translate(WIDE / 2, 700); pen.scale(zoom, zoom); pen.translate(-mix(pool[0], WIDE / 2, out), -700);
  pen.drawImage(c25Set(), -200, 0);                                    // the range, the fields, the town's trees, the road
  for (var k = 0; k < 7; k++) {                                        // street lamps along it, coming on
    var lx = 140 + k * 280, on = between(t, 1 + k * 0.4, 2.4 + k * 0.4);
    var across = (lx - C25_RING[0]) / C25_RING[2], lift = Math.abs(across) < 1 ?   // by the roundabout it stands at the
        Math.max(0, 760 - (C25_RING[1] - C25_RING[3] * Math.sqrt(1 - across * across)) + 4) : 0;   // ring's far edge
    pen.strokeStyle = "#3a3a40"; pen.lineWidth = 5;
    pen.beginPath(); pen.moveTo(lx, 760 - lift); pen.lineTo(lx, 640 - lift); pen.lineTo(lx + 24, 640 - lift); pen.stroke();
    if (on > 0) {
      var g = pen.createRadialGradient(lx + 24, 646 - lift, 2, lx + 24, 646 - lift, 60);
      g.addColorStop(0, "rgba(255, 230, 160, " + (0.9 * on).toFixed(3) + ")"); g.addColorStop(1, "rgba(255, 230, 160, 0)");
      pen.fillStyle = g; pen.fillRect(lx - 40, 586 - lift, 130, 120);
      sceneryLampLight(t, lx + 24, 646 - lift, 800 - lift, {reach: 200, strength: 0.6 * on, colour: "255, 220, 150", seed: k});   // its pool on the road
    }
  }
  statuePool(pen, pool[0], pool[1], pool[2], t);
  changNgu(pool[0], pool[1] - 60 * pool[2], {size: 0.36, face: 1, tail: "tuft"});   // its tail as the white Naga's (the owner,
                                                          // 2026-11-19: "add a tail to the 3 headed elephant snake like the white naga's tail")
  var look = cast("buakham", {size: 0.86, id: "buakhamcng", smile: 1}), walk = stroll(t, 2120, 1460, 16.19, look);
  if (t > walk.arrives) {
    var speaking = C25_SPEAKS.some(function (s) { return t >= s[0] && t < s[1]; });
    var w = C25_WAI, up = c25Ease((t - w[0]) / (w[1] - w[0])) * (1 - c25Ease((t - w[2]) / (w[3] - w[2])));
    Object.assign(walk.look, {face: -1, feel: "happy", glance: [1.5, 0], bend: 0.12 * up,
                              mouth: speaking ? {open: 0.06 + 0.26 * Math.abs(Math.sin(t * 8.5)), wide: 0.5, round: 0.15} : undefined});
    if (up > 0) { walk.look.wai = up; }
  }
  person(walk.x, 880, walk.look);
  pen.restore();
  if (t > C25_LONG - 3.2) {                                           // into black
    pen.fillStyle = "rgba(0, 0, 0, " + between(t, C25_LONG - 3.2, C25_LONG - 0.6).toFixed(3) + ")";
    pen.fillRect(0, 0, WIDE, 1080);
  }
}
