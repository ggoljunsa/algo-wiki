// ============================================================
// dfs_three_colors — L9 p.24–38 "Exploring a labyrinth with chalk and a piece of string" 그대로
// 슬라이드 그래프 (정점 7, 간선 9). 라벨은 발견 순서로 붙인 설명용(슬라이드엔 없음):
//   s = start, a = 가운데, b = 왼쪽 아래, c = 오른쪽 아래, d = 오른쪽, e = 위, f = 오른쪽 위
//   간선: s–a, s–f, a–b, a–d, a–e, b–c, b–e, c–d, c–e
// 슬라이드 진행 (프레임 k = 0..14 ↔ p.24..38):
//   p.24 s in progress · p.25 a · p.26 b · p.27 c · p.28 d · p.29 d done · p.30 c 로 복귀
//   p.31 e · p.32 e done · p.33 c done · p.34 b done · p.35 a done · p.36 s 로 복귀
//   p.37 f (곧 done) · p.38 s done — "Labyrinth: explored!"
// 색: 슬라이드 그대로 — 민트(unvisited/WHITE) · 주황(in progress/GRAY) · 진한 초록(all done/BLACK)
//     빨간 간선 = 지금 풀려 있는 실(= in progress 정점들을 잇는 경로 = call stack), 나머지 파랑
// ============================================================
window.ANIMS = window.ANIMS || {};
ANIMS["dfs_three_colors"] = {
  title: "DFS 세 가지 색 — 미로 예제 그대로 (L9 p.24–38, 19초)",
  desc: "L9 p.24–38 의 미로 그래프. 들어가면 '''주황(in progress, GRAY)''', 나가는 길을 다 보면 '''초록(all done, BLACK)''', 안 가 본 곳은 '''민트(unvisited, WHITE)'''. 빨간 실이 지나는 주황 정점들이 곧 call stack 이다. [[DFS 세 가지 색]] · [[DFS]]",
  duration: 19,
  build: function () {
    var D = 19;
    var C = { mint: "#c9f2e3", mintS: "#2b8a6b", orange: "#f0a020", orangeS: "#b86f00", green: "#1b9a78", greenS: "#0f6b52",
      blue: "#1f6fb2", red: "#e3262b", ink: "#222", muted: "#777", panel: "#f6f7fb", line: "#c9cfdc" };
    function r4(v) { return Math.round(v * 10000) / 10000; }
    function txt(x, y, s, size, fill, extra) {
      return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 13) + '" fill="' + (fill || C.ink) + '"' +
        (/text-anchor/.test(extra || "") ? "" : ' text-anchor="middle"') + (extra || "") + '>' + s + '</text>';
    }
    function show(from, to) {
      var f = 0.1 / D, a = r4(from / D), b = r4(Math.min(from / D + f, (from + to) / 2 / D));
      if (to >= D) return '<animate attributeName="opacity" values="0;0;1;1" keyTimes="0;' + a + ';' + b + ';1" dur="' + D + 's" fill="freeze"/>';
      var c = r4(Math.max(b, to / D - f)), d = r4(to / D);
      return '<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;' + a + ';' + b + ';' + c + ';' + d + ';1" dur="' + D + 's" fill="freeze"/>';
    }
    function vis(from, to, inner) { return '<g opacity="0">' + inner + show(from, to) + '</g>'; }
    // 이산 단계 애니메이션: pts = [[시각, 값], ...] (시각 오름차순)
    function step(attr, pts, type) {
      var ks = [], vs = [];
      if (pts[0][0] > 0) { ks.push(0); vs.push(pts[0][1]); }
      pts.forEach(function (p) { ks.push(r4(p[0] / D)); vs.push(p[1]); });
      return '<animate attributeName="' + attr + '" calcMode="discrete" values="' + vs.join(";") + '" keyTimes="' + ks.join(";") + '" dur="' + D + 's" fill="freeze"/>';
    }

    // ---- 시간축: 프레임 k (p.24+k) 는 T(k) ~ T(k+1) ----
    function T(k) { return 1.2 + 1.1 * k; }       // T(15) = 17.7, 그 뒤 1.3초 유지
    var HALF = 0.55;

    // ---- 좌표 (슬라이드 p.24 위치를 비율 그대로 축소) ----
    function P(x, y) { return [Math.round(40 + (x - 100) * 0.66), Math.round(92 + (y - 180) * 0.6)]; }
    var V = { s: P(133, 350), a: P(355, 459), b: P(175, 598), c: P(508, 542), d: P(566, 321), e: P(277, 211), f: P(460, 218) };
    var EDGES = ["sa", "sf", "ab", "ad", "ae", "bc", "be", "cd", "ce"];

    // ---- 정점 상태 일정: [회색 되는 시각, 초록 되는 시각] ----
    var GRAY = { s: T(0), a: T(1), b: T(2), c: T(3), d: T(4), e: T(7), f: T(13) };
    var DONE = { d: T(5), e: T(8), c: T(9), b: T(10), a: T(11), f: T(13) + HALF, s: T(14) };
    // 빨간 실 (tree 간선이 풀려 있는 구간)
    var RED = { sa: [T(1), T(12)], ab: [T(2), T(11)], bc: [T(3), T(10)], cd: [T(4), T(6)], ce: [T(7), T(9)], sf: [T(13), T(14)] };
    // 탐험가 위치 (프레임별)
    var WHO = ["s", "a", "b", "c", "d", "d", "c", "e", "e", "c", "b", "a", "s", "f", "s"];

    var CAP = [
      "p.24 start 에 들어간다 → in progress (주황 = GRAY)",
      "p.25 안 가 본 이웃 a 로 — 실(빨강)을 풀며 들어간다",
      "p.26 a 에서 안 가 본 이웃 b 로",
      "p.27 b 에서 c 로",
      "p.28 c 에서 d 로",
      "p.29 d 의 이웃 a, c 는 이미 가 봤다 → d all done (초록 = BLACK)",
      "p.30 실을 감아 c 로 돌아온다",
      "p.31 c 에 아직 안 가 본 이웃 e 가 있다 → e 로",
      "p.32 e 의 이웃 a, b, c 모두 가 봤다 → e all done",
      "p.33 c 로 돌아오니 남은 문이 없다 → c all done",
      "p.34 b 로 돌아온다 → b all done",
      "p.35 a 로 돌아온다 → a all done",
      "p.36 start 로 돌아왔는데, 안 가 본 f 가 남아 있다",
      "p.37 f 로 → 이웃은 start 뿐 → f all done",
      "p.38 start all done — Labyrinth: explored!"
    ];

    var s = '<svg viewBox="0 0 760 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DFS 세 가지 색 애니메이션">';
    s += '<rect x="0" y="0" width="760" height="380" fill="#fff"/>';

    // ---- 자막 ----
    s += vis(0, T(0), txt(380, 24, "처음: 모든 방이 민트 — Not been there yet (unvisited = WHITE)", 14, C.ink, ' font-weight="700"'));
    CAP.forEach(function (c, k) { s += vis(T(k), k === 14 ? D : T(k + 1), txt(380, 24, c, 14, C.ink, ' font-weight="700"')); });

    // ---- 간선 ----
    EDGES.forEach(function (e) {
      var a = V[e[0]], b = V[e[1]];
      var stroke = C.blue, anim = "";
      if (RED[e]) anim = step("stroke", [[0, C.blue], [RED[e][0], C.red], [RED[e][1], C.blue]]);
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + stroke + '" stroke-width="5" stroke-linecap="round">' + anim + '</line>';
    });

    // ---- 정점 ----
    Object.keys(V).forEach(function (v) {
      var p = V[v], pts = [[0, C.mint], [GRAY[v], C.orange]], sp = [[0, C.mintS], [GRAY[v], C.orangeS]];
      if (DONE[v]) { pts.push([DONE[v], C.green]); sp.push([DONE[v], C.greenS]); }
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="19" fill="' + C.mint + '" stroke="' + C.mintS + '" stroke-width="1.5">' +
        step("fill", pts) + step("stroke", sp) + '</circle>';
      // 라벨 (설명용) — 원 오른쪽 아래
      if (v !== "s") s += txt(p[0] + 25, p[1] + 20, v, 13, C.muted, ' font-style="italic"');
    });
    s += txt(V.s[0], V.s[1] + 38, "start (s)", 12, C.ink);

    // ---- 탐험가 (막대 인형) ----
    var man = '<g stroke="' + C.ink + '" stroke-width="1.6" fill="none"><circle cx="0" cy="-48" r="7" fill="#fff"/>' +
      '<line x1="0" y1="-41" x2="0" y2="-28"/><line x1="-7" y1="-36" x2="7" y2="-36"/><line x1="0" y1="-28" x2="-6" y2="-19"/><line x1="0" y1="-28" x2="6" y2="-19"/></g>';
    var tp = WHO.map(function (v, k) { return [T(k), V[v][0] + " " + V[v][1]]; });
    tp.unshift([0, V.s[0] + " " + V.s[1]]);
    var ks = [], vs = [];
    tp.forEach(function (q) { if (ks.length && ks[ks.length - 1] === r4(q[0] / D)) { vs[vs.length - 1] = q[1]; return; } ks.push(r4(q[0] / D)); vs.push(q[1]); });
    s += '<g>' + man + '<animateTransform attributeName="transform" type="translate" calcMode="discrete" values="' + vs.join(";") + '" keyTimes="' + ks.join(";") + '" dur="' + D + 's" fill="freeze"/></g>';

    // ---- 오른쪽 패널: 범례 ----
    var X = 448;
    s += '<rect x="' + (X - 12) + '" y="44" width="318" height="320" rx="10" fill="' + C.panel + '" stroke="' + C.line + '"/>';
    var LEG = [[C.mint, C.mintS, "Not been there yet", "unvisited · WHITE"],
      [C.orange, C.orangeS, "Been there, haven't explored all", "in progress · GRAY"],
      [C.green, C.greenS, "Been there, explored all paths out", "all done · BLACK"]];
    LEG.forEach(function (l, i) {
      var y = 72 + i * 40;
      s += '<circle cx="' + (X + 8) + '" cy="' + y + '" r="10" fill="' + l[0] + '" stroke="' + l[1] + '"/>';
      s += txt(X + 26, y - 3, l[2], 12, C.ink, ' text-anchor="start"');
      s += txt(X + 26, y + 13, l[3], 12, C.muted, ' text-anchor="start" font-weight="700"');
    });
    s += '<line x1="' + X + '" y1="' + 206 + '" x2="' + (X + 20) + '" y2="206" stroke="' + C.red + '" stroke-width="5"/>';
    s += txt(X + 28, 210, "실(string) = 지금 걷고 있는 경로", 12, C.ink, ' text-anchor="start"');

    // ---- call stack (주황 정점) 과 finish 순서 ----
    s += txt(X, 240, "call stack (주황 = 아직 안 끝난 방)", 12, C.muted, ' text-anchor="start" font-weight="700"');
    s += txt(X, 300, "all done 이 된 순서 (finish 순서)", 12, C.muted, ' text-anchor="start" font-weight="700"');
    function stateAt(v, t) { return t < GRAY[v] ? 0 : (DONE[v] !== undefined && t >= DONE[v]) ? 2 : 1; }
    var ORDER = ["s", "a", "b", "c", "d", "e", "f"];
    var cuts = [0];
    for (var k = 0; k <= 14; k++) cuts.push(T(k));
    cuts.push(T(13) + HALF);
    cuts.sort(function (x, y) { return x - y; });
    cuts = cuts.filter(function (x, i) { return i === 0 || x !== cuts[i - 1]; });
    cuts.forEach(function (t0, i) {
      var t1 = i + 1 < cuts.length ? cuts[i + 1] : D, mid = t0 + 0.01;
      var stack = ORDER.filter(function (v) { return stateAt(v, mid) === 1; }).sort(function (x, y) { return GRAY[x] - GRAY[y]; });
      var done = Object.keys(DONE).filter(function (v) { return mid >= DONE[v]; }).sort(function (x, y) { return DONE[x] - DONE[y]; });
      var g = "";
      stack.forEach(function (v, j) {
        g += '<rect x="' + (X + j * 40) + '" y="250" width="34" height="28" rx="5" fill="' + C.orange + '" stroke="' + C.orangeS + '"/>' + txt(X + j * 40 + 17, 269, v, 14, C.ink, ' font-weight="700"');
      });
      if (!stack.length) g += txt(X, 269, "(비었다 — DFS 끝)", 13, C.muted, ' text-anchor="start"');
      done.forEach(function (v, j) {
        g += '<rect x="' + (X + j * 40) + '" y="310" width="34" height="28" rx="5" fill="' + C.green + '" stroke="' + C.greenS + '"/>' + txt(X + j * 40 + 17, 329, v, 14, "#fff", ' font-weight="700"');
      });
      if (!done.length) g += txt(X, 329, "(아직 없음)", 13, C.muted, ' text-anchor="start"');
      s += vis(t0, t1, g);
    });
    s += txt(X + 286, 354, "왼쪽 = 바닥", 11, C.muted, ' text-anchor="end"');

    // ---- 요점 ----
    s += '</svg>';
    return s;
  }
};
