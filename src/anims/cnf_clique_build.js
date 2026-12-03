// ============================================================
// cnf_clique_build — 3-CNF 식 → CLIQUE 그래프 (12/3 수업, CLRS 그림 34.14 의 식)
//   φ = (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3), k = 3
//   C1–C2 6 개 · C1–C3 7 개 · C2–C3 8 개 = 21 간선 (모순 쌍 6 개 빠짐). 만족 할당 x1=F,x2=F,x3=T → ¬x2, ¬x1, x3 clique
//   sim clique_reduction 과 같은 배치·같은 수치.
// ============================================================
window.ANIMS = window.ANIMS || {};
ANIMS["cnf_clique_build"] = {
  title: "3-CNF 식을 그래프로 — clause 는 cluster, 모순만 빼고 잇기 (15초)",
  desc: "12/3 수업의 환원 f. clause 3 개가 노드 3 개짜리 cluster 3 개가 되고, 다른 cluster 끼리는 x 와 ¬x 만 빼고 전부 잇는다. 마지막에 만족 할당 하나가 크기 3 인 clique 로 바뀌는 장면을 보라. → [[3-CNF-SAT에서 CLIQUE로 환원]]",
  duration: 15,
  build: function () {
    var D = 15;
    var C = { blue: "#1d65b3", green: "#2e9e4f", greenL: "#dff3e4", or: "#e09a40", pur: "#3b2f4a", purL: "#efe9f6", red: "#d6465f", muted: "#777", edge: "#9fb6d3" };
    function f(x) { return Math.round(x * 1000) / 1000; }
    function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
    // a 초부터 b 초까지 보이기
    function vis(a, b, body) {
      var e = 0.08, v, k;
      if (b >= D) { v = "0;0;1;1"; k = "0;" + f(a / D) + ";" + f((a + e) / D) + ";1"; }
      else { v = "0;0;1;1;0;0"; k = "0;" + f(a / D) + ";" + f((a + e) / D) + ";" + f(b / D) + ";" + f((b + e) / D) + ";1"; }
      if (a <= 0) { v = b >= D ? "1;1" : "1;1;0;0"; k = b >= D ? "0;1" : "0;" + f(b / D) + ";" + f((b + e) / D) + ";1"; }
      return '<g opacity="' + (a <= 0 ? 1 : 0) + '"><animate attributeName="opacity" values="' + v + '" keyTimes="' + k + '" dur="' + D + 's" fill="freeze"/>' + body + '</g>';
    }
    function txt(x, y, t, sz, col, extra) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + sz + '" fill="' + col + '"' + (extra || "") + '>' + esc(t) + '</text>';
    }
    var PHI = [[[1, 1], [2, 0], [3, 0]], [[1, 0], [2, 1], [3, 1]], [[1, 1], [2, 1], [3, 1]]];
    function lit(l) { return (l[1] ? "" : "¬") + "x" + l[0]; }
    function cs(c) { return "(" + c.map(lit).join(" ∨ ") + ")"; }
    var POS = {
      "0,0": [290, 92], "0,1": [380, 92], "0,2": [470, 92],
      "1,0": [130, 175], "1,1": [130, 238], "1,2": [130, 301],
      "2,0": [630, 175], "2,1": [630, 238], "2,2": [630, 301]
    };
    var N = Object.keys(POS);
    function L(id) { var p = id.split(","); return PHI[+p[0]][+p[1]]; }
    function cl(id) { return +id.split(",")[0]; }
    function contra(a, b) { return L(a)[0] === L(b)[0] && L(a)[1] !== L(b)[1]; }
    function ln(a, b, col, w, dash) {
      return '<line x1="' + POS[a][0] + '" y1="' + POS[a][1] + '" x2="' + POS[b][0] + '" y2="' + POS[b][1] + '" stroke="' + col + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 5"' : "") + '/>';
    }

    var s = '<svg viewBox="0 0 760 380" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" role="img" aria-label="3-CNF 식을 clique 그래프로 바꾸는 애니메이션">';
    s += '<rect x="0" y="0" width="760" height="380" fill="#fff"/>';
    // 자막
    var caps = [
      [0, 2.5, "φ 의 clause 가 3 개 → 노드 3 개짜리 cluster 3 개, k = 3"],
      [2.5, 5.5, "C1–C2: 9 쌍 중 x1/¬x1, ¬x2/x2, ¬x3/x3 를 빼고 6 개를 잇는다"],
      [5.5, 8, "C1–C3: ¬x2/x2, ¬x3/x3 를 빼고 7 개"],
      [8, 10.5, "C2–C3: ¬x1/x1 을 빼고 8 개. 같은 cluster 안은 잇지 않는다"],
      [10.5, 13, "만족 할당 x1=F, x2=F, x3=T: clause 마다 참인 literal 하나씩"],
      [13, D, "고른 ¬x2, ¬x1, x3 는 서로 다 이어져 있다 → 크기 3 인 clique"]
    ];
    caps.forEach(function (c) { s += vis(c[0], c[1], txt(380, 28, c[2], 15, C.pur, ' font-weight="700"')); });
    // cluster 상자
    s += '<rect x="245" y="62" width="270" height="60" rx="12" fill="' + C.purL + '" stroke="#b9a8d0" stroke-dasharray="5 4"/>';
    s += '<rect x="94" y="145" width="72" height="186" rx="12" fill="' + C.purL + '" stroke="#b9a8d0" stroke-dasharray="5 4"/>';
    s += '<rect x="594" y="145" width="72" height="186" rx="12" fill="' + C.purL + '" stroke="#b9a8d0" stroke-dasharray="5 4"/>';
    s += txt(380, 56, "C1 = " + cs(PHI[0]), 12.5, C.pur, ' font-weight="700"');
    s += txt(130, 350, "C2 = " + cs(PHI[1]), 12.5, C.pur, ' font-weight="700"');
    s += txt(630, 350, "C3 = " + cs(PHI[2]), 12.5, C.pur, ' font-weight="700"');
    // 간선: cluster 쌍마다 [시작, 끝]
    var WIN = { "0-1": [2.5, 5.5], "0-2": [5.5, 8], "1-2": [8, 10.5] };
    var added = 0;
    Object.keys(WIN).forEach(function (key) {
      var r = +key[0], q = +key[2], w = WIN[key], orange = "", blue = "", miss = "";
      N.forEach(function (a) {
        if (cl(a) !== r) return;
        N.forEach(function (b) {
          if (cl(b) !== q) return;
          if (contra(a, b)) {
            var mx = (POS[a][0] + POS[b][0]) / 2, my = (POS[a][1] + POS[b][1]) / 2;
            miss += ln(a, b, C.red, 2, true) + txt(mx, my + 5, "✗", 16, C.red, ' font-weight="700"');
          } else { orange += ln(a, b, C.or, 2.6); blue += ln(a, b, C.edge, 1.6); added++; }
        });
      });
      s += vis(w[0], w[1], orange) + vis(w[1], D, blue) + vis(w[0], w[1], miss);
    });
    // 만족 할당이 고른 clique
    var pick = ["0,1", "1,0", "2,2"];
    var good = "";
    for (var i = 0; i < 3; i++) for (var j = i + 1; j < 3; j++) good += ln(pick[i], pick[j], C.green, 4.5);
    s += vis(13, D, good);
    // 노드
    var truth = { "0,0": 0, "0,1": 1, "0,2": 0, "1,0": 1, "1,1": 0, "1,2": 1, "2,0": 0, "2,1": 0, "2,2": 1 };
    N.forEach(function (id) {
      var p = POS[id];
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="21" fill="#fff" stroke="' + C.blue + '" stroke-width="2"/>';
      s += txt(p[0], p[1] + 5, lit(L(id)), 14, "#222", ' font-weight="700"');
      var tf = truth[id] ? "T" : "F";
      s += vis(10.5, D, txt(p[0] + 27, p[1] - 15, tf, 12, truth[id] ? C.green : "#999", ' font-weight="700"'));
      if (pick.indexOf(id) >= 0) {
        s += vis(11.2, D, '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="21" fill="' + C.greenL + '" stroke="' + C.green + '" stroke-width="3.5"/>' +
          txt(p[0], p[1] + 5, lit(L(id)), 14, "#222", ' font-weight="700"'));
      }
    });
    // 카운터
    s += vis(5.5, 8, txt(380, 340, "간선 6 개", 13, C.or, ' font-weight="700"'));
    s += vis(8, 10.5, txt(380, 340, "간선 6 + 7 = 13 개", 13, C.or, ' font-weight="700"'));
    s += vis(10.5, D, txt(380, 340, "간선 6 + 7 + 8 = " + added + " 개, k = 3", 13, C.or, ' font-weight="700"'));
    s += txt(380, 370, "φ 를 참으로 만드는 할당이 있다  ⇔  G 에 크기 k = (clause 수) 인 clique 가 있다", 13, C.muted);
    return s + '</svg>';
  }
};
