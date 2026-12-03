// clique_reduction — 3-CNF-SAT ≤p CLIQUE (12/3 수업, CLRS 34.5.1 그림 34.14 의 식)
//   φ = (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3),  m = 3 → cluster 3 개, k = 3
//   간선 수 (Python 검산): C1–C2 6 개 (x1/¬x1, ¬x2/x2, ¬x3/x3 빠짐), C1–C3 7 개 (¬x2/x2, ¬x3/x3 빠짐), C2–C3 8 개 (¬x1/x1 빠짐) → 21 개
//   3-clique 12 개. 만족 할당 001, 010, 101, 110, 111 (x1 x2 x3) / 불만족 000, 011, 100
//   mode=sat001: 고른 노드 ¬x2(C1), ¬x1(C2), x3(C3) → clique
//   mode=sat111: x1(C1), x2(C2), x1(C3) → clique
//   mode=unsat100: C2 에 참인 literal 없음 → 이 할당으로는 노드를 못 고름
//   mode=contra: x1(C1) 과 ¬x1(C2) 사이 간선 없음
//   mode=back: clique {¬x3(C1), x2(C2), x2(C3)} → x3=0, x2=1, x1 아무거나(0) → φ 참
(function (global) {
  "use strict";
  global.SIMS = global.SIMS || {};

  var C = { blue: "#1d65b3", blueL: "#dbe8f7", green: "#2e9e4f", greenL: "#dff3e4", or: "#e09a40", orL: "#fdeec2",
    pur: "#3b2f4a", purL: "#efe9f6", red: "#d6465f", redL: "#fbe3e7", muted: "#777", edge: "#9fb6d3" };

  // clause = [[변수번호, 부호(1 = 그대로, 0 = 부정)], ...]
  var PHI = [[[1, 1], [2, 0], [3, 0]], [[1, 0], [2, 1], [3, 1]], [[1, 1], [2, 1], [3, 1]]];
  function lit(l) { return (l[1] ? "" : "¬") + "x" + l[0]; }
  function clauseStr(c) { return "(" + c.map(lit).join(" ∨ ") + ")"; }
  var PHI_STR = PHI.map(clauseStr).join(" ∧ ");
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  // 노드 id = "r,j" (cluster r 의 j 번째 literal)
  var POS = {
    "0,0": { x: 250, y: 62 }, "0,1": { x: 350, y: 62 }, "0,2": { x: 450, y: 62 },
    "1,0": { x: 90, y: 160 }, "1,1": { x: 90, y: 230 }, "1,2": { x: 90, y: 300 },
    "2,0": { x: 610, y: 160 }, "2,1": { x: 610, y: 230 }, "2,2": { x: 610, y: 300 }
  };
  var NODES = Object.keys(POS);
  function litOf(id) { var p = id.split(","); return PHI[+p[0]][+p[1]]; }
  function contra(a, b) { var la = litOf(a), lb = litOf(b); return la[0] === lb[0] && la[1] !== lb[1]; }
  function cl(id) { return +id.split(",")[0]; }
  function nm(id) { return lit(litOf(id)) + "(C" + (cl(id) + 1) + ")"; }

  var PAIRS = [[0, 1], [0, 2], [1, 2]];
  function pairEdges(r, s) {
    var add = [], miss = [];
    NODES.forEach(function (a) {
      if (cl(a) !== r) return;
      NODES.forEach(function (b) {
        if (cl(b) !== s) return;
        if (contra(a, b)) miss.push([a, b]); else add.push([a, b]);
      });
    });
    return { add: add, miss: miss };
  }

  function draw(st) {
    var s = '<svg viewBox="0 0 700 390" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">';
    // cluster 상자
    var boxes = [
      { x: 205, y: 30, w: 290, h: 64, t: "C1 = " + clauseStr(PHI[0]), tx: 350, ty: 22 },
      { x: 52, y: 128, w: 76, h: 204, t: "C2 = " + clauseStr(PHI[1]), tx: 90, ty: 352 },
      { x: 572, y: 128, w: 76, h: 204, t: "C3 = " + clauseStr(PHI[2]), tx: 610, ty: 352 }
    ];
    boxes.forEach(function (b, r) {
      if (r >= st.clusters) return;
      s += '<rect x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="12" fill="' + C.purL + '" stroke="#b9a8d0" stroke-dasharray="5 4"/>';
      s += '<text x="' + b.tx + '" y="' + b.ty + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + C.pur + '">' + esc(b.t) + '</text>';
    });
    // 간선
    function line(a, b, col, w, dash) {
      var A = POS[a], B = POS[b];
      return '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + B.x + '" y2="' + B.y + '" stroke="' + col + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 5"' : "") + '/>';
    }
    (st.edges || []).forEach(function (e) { s += line(e[0], e[1], C.edge, 1.6); });
    (st.newEdges || []).forEach(function (e) { s += line(e[0], e[1], C.or, 2.6); });
    (st.missing || []).forEach(function (e) {
      s += line(e[0], e[1], C.red, 2, true);
      var A = POS[e[0]], B = POS[e[1]], mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
      s += '<text x="' + mx + '" y="' + (my + 5) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + C.red + '">✗</text>';
    });
    (st.good || []).forEach(function (e) { s += line(e[0], e[1], C.green, 4); });
    (st.bad || []).forEach(function (e) { s += line(e[0], e[1], C.red, 4, true); });
    // 노드
    NODES.forEach(function (id) {
      if (cl(id) >= st.clusters) return;
      var p = POS[id], pick = st.picked && st.picked.indexOf(id) >= 0, tru = st.truth && st.truth[id];
      var fill = pick ? C.greenL : tru === true ? "#f3fbf5" : tru === false ? "#f4f4f4" : "#fff";
      var stroke = pick ? C.green : tru === false ? "#bbb" : C.blue;
      s += '<circle cx="' + p.x + '" cy="' + p.y + '" r="20" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (pick ? 3.5 : 2) + '"/>';
      s += '<text x="' + p.x + '" y="' + (p.y + 4.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + (tru === false ? "#999" : "#222") + '">' + esc(lit(litOf(id))) + '</text>';
      if (tru !== undefined) s += '<text x="' + (p.x + 24) + '" y="' + (p.y - 14) + '" font-size="11" font-weight="700" fill="' + (tru ? C.green : "#999") + '">' + (tru ? "T" : "F") + '</text>';
    });
    if (st.msg) s += '<text x="350" y="382" text-anchor="middle" font-size="13.5" font-weight="700" fill="' + (st.mc || C.pur) + '">' + esc(st.msg) + '</text>';
    return s + "</svg>";
  }

  var LINES = [
    "입력: 3-CNF 식 φ (clause m 개)",
    "for 각 clause C_r: cluster r 를 만든다",
    "    C_r 의 literal 3 개 → 노드 3 개 (라벨 = literal)",
    "for 서로 다른 cluster 의 노드 쌍 (u, v):",
    "    u, v 가 x 와 ¬x 사이가 아니면 간선 (u, v)",
    "k ← m ;  출력 (G, k)",
    "(⇒) 만족 할당 → clause 마다 참인 literal 하나 고르기",
    "    고른 k 개는 cluster 가 전부 다르다",
    "    둘 다 참이니 x 와 ¬x 일 수 없다 → 간선 있음",
    "    → 크기 k 인 clique",
    "(⇐) k-clique → 고른 literal 을 전부 참으로",
    "    같은 cluster 에 둘 없음 → clause 마다 하나씩",
    "    간선끼리 모순 없음 → 할당이 겹치지 않는다 → φ 참"
  ];

  global.SIMS["clique_reduction"] = {
    title: "3-CNF-SAT ≤p CLIQUE — 식에서 그래프 만들기",
    desc: "clause 하나를 노드 3 개짜리 cluster 로, 모순(x 와 ¬x)이 아닌 다른 cluster 노드끼리 간선을 잇는다. k = clause 수. 그다음 할당 하나를 골라 clique 와 대응되는지 본다. → [[3-CNF-SAT에서 CLIQUE로 환원]]",
    options: [{ key: "mode", label: "확인할 것", values: [
      { value: "sat001", label: "만족 할당 x1=F, x2=F, x3=T → clique" },
      { value: "sat111", label: "만족 할당 x1=x2=x3=T → clique" },
      { value: "unsat100", label: "불만족 할당 x1=T, x2=F, x3=F" },
      { value: "contra", label: "x1 과 ¬x1 을 같이 고르면?" },
      { value: "back", label: "(⇐) clique → 할당" }
    ] }],
    build: function (opts) {
      var mode = opts.mode || "sat001";
      var steps = [], edges = [], allMiss = [];
      var V = { phi: PHI_STR, k: "-", nodes: 0, edges: 0, assign: "-", picked: "-", check: "-" };
      function snap(desc, line, st, note) {
        var vv = {}; Object.keys(V).forEach(function (k) { vv[k] = V[k]; });
        st.edges = st.edges || edges.slice();
        steps.push({ desc: desc, pc: { R: line }, vars: vv, note: note || undefined, svg: draw(st) });
      }
      snap("입력은 3-CNF 식 φ 다. clause 가 m = 3 개이고, clause 마다 literal 이 정확히 3 개다. 이 식을 CLIQUE 의 입력 (G, k) 로 바꾼다.", 1, { clusters: 0, msg: "φ = " + PHI_STR });
      for (var r = 0; r < 3; r++) {
        V.nodes += 3;
        snap("clause C" + (r + 1) + " = " + clauseStr(PHI[r]) + " 로 cluster " + (r + 1) + " 을 만든다. 노드 3 개의 라벨이 그 clause 의 literal 이다. 같은 cluster 안에는 간선을 긋지 않는다.", r === 0 ? 2 : 3, { clusters: r + 1 });
      }
      PAIRS.forEach(function (pr) {
        var pe = pairEdges(pr[0], pr[1]);
        V.edges += pe.add.length;
        snap("cluster " + (pr[0] + 1) + " 과 cluster " + (pr[1] + 1) + " 사이: 9 쌍 중 모순인 " + pe.miss.length + " 쌍(" +
          pe.miss.map(function (e) { return lit(litOf(e[0])) + "–" + lit(litOf(e[1])); }).join(", ") + ")만 빼고 " + pe.add.length + " 개를 잇는다.", 5,
          { clusters: 3, edges: edges.slice(), newEdges: pe.add, missing: pe.miss, msg: "+" + pe.add.length + " 개, 빠짐 " + pe.miss.length + " 개 (빨간 ✗)", mc: C.or });
        edges = edges.concat(pe.add); allMiss = allMiss.concat(pe.miss);
      });
      V.k = 3;
      snap("그래프 완성. 간선은 6 + 7 + 8 = 21 개, k = m = 3. 노드 3m 개, 간선 최대 9m² 개라 만드는 데 다항 시간이면 충분하다. 이제 'φ 가 참이 될 수 있다 ⇔ G 에 크기 3 인 clique 가 있다' 를 확인한다.", 6, { clusters: 3, msg: "G: 노드 9, 간선 21, k = 3" });

      function truthOf(a) { var t = {}; NODES.forEach(function (id) { var l = litOf(id); t[id] = (a[l[0] - 1] === 1) === (l[1] === 1); }); return t; }
      function astr(a) { return "x1=" + (a[0] ? "T" : "F") + ", x2=" + (a[1] ? "T" : "F") + ", x3=" + (a[2] ? "T" : "F"); }
      function checkPairs(picked) {
        var good = [], bad = [];
        for (var i = 0; i < picked.length; i++) for (var j = i + 1; j < picked.length; j++) {
          if (contra(picked[i], picked[j])) bad.push([picked[i], picked[j]]); else good.push([picked[i], picked[j]]);
        }
        return { good: good, bad: bad };
      }

      if (mode === "sat001" || mode === "sat111" || mode === "unsat100") {
        var a = mode === "sat001" ? [0, 0, 1] : mode === "sat111" ? [1, 1, 1] : [1, 0, 0];
        var t = truthOf(a);
        V.assign = astr(a);
        snap("할당 " + astr(a) + " 을 넣고 노드마다 그 literal 이 참(T)인지 거짓(F)인지 칠한다.", 7, { clusters: 3, truth: t });
        var picked = [], fail = -1;
        for (var q = 0; q < 3; q++) {
          var cand = NODES.filter(function (id) { return cl(id) === q && t[id]; });
          if (!cand.length) { fail = q; break; }
          picked.push(cand[0]);
          V.picked = picked.map(nm).join(", ");
          snap("C" + (q + 1) + " 에서 참인 literal 을 하나 고른다: " + nm(cand[0]) + (cand.length > 1 ? " (참인 것이 " + cand.length + " 개라 아무거나 골라도 된다. 여기서는 첫 번째)" : "") + ".", q === 0 ? 7 : 8, { clusters: 3, truth: t, picked: picked.slice() });
        }
        if (fail >= 0) {
          V.check = "C" + (fail + 1) + " 에 참인 literal 없음";
          snap("C" + (fail + 1) + " = " + clauseStr(PHI[fail]) + " 의 literal 이 이 할당에서 전부 F 다. 이 cluster 에서 고를 노드가 없으니 이 할당으로는 크기 3 인 clique 를 만들 수 없다. φ 도 이 할당에서는 거짓이다.", 7,
            { clusters: 3, truth: t, picked: picked.slice(), msg: "C" + (fail + 1) + " 가 거짓 → 이 할당은 φ 를 만족하지 않는다", mc: C.red },
            "그렇다고 G 에 3-clique 가 없다는 뜻은 아니다. 다른 할당(예: x1=F, x2=F, x3=T)은 φ 를 만족하고, 그 할당이 주는 clique 가 있다. 환원이 말하는 것은 '만족 할당이 하나라도 있다 ⇔ k-clique 가 하나라도 있다' 다.");
        } else {
          var cp = checkPairs(picked);
          V.check = "쌍 3 개 모두 간선 있음";
          snap("고른 세 노드의 쌍 3 개를 확인한다. 셋 다 참인 literal 이라 x 와 ¬x 가 같이 있을 수 없고, cluster 도 다 다르다. 그래서 세 쌍 모두 간선이 있다(초록).", 9, { clusters: 3, truth: t, picked: picked, good: cp.good });
          snap("{" + picked.map(nm).join(", ") + "} 는 크기 k = 3 인 clique 다. φ 를 만족하는 할당 하나가 3-clique 하나를 준다.", 10,
            { clusters: 3, truth: t, picked: picked, good: cp.good, msg: "3-clique: " + picked.map(nm).join(", "), mc: C.green });
        }
      } else if (mode === "contra") {
        var pk = ["0,0", "1,0"];
        V.picked = pk.map(nm).join(", ");
        var cp2 = checkPairs(pk);
        V.check = "x1–¬x1 간선 없음";
        snap("C1 의 x1 과 C2 의 ¬x1 을 같이 골라 보자. 둘 다 참이 되려면 x1 이 참이면서 거짓이어야 한다.", 9, { clusters: 3, picked: pk, bad: cp2.bad, msg: "x1 – ¬x1: 간선 없음", mc: C.red },
          "만들 때 이 쌍은 모순이라 간선을 긋지 않았다. 그래서 이 두 노드는 같은 clique 에 들어갈 수 없다. clique 안의 literal 들이 서로 모순되지 않는다는 성질이 (⇐) 방향의 근거다.");
        var pk3 = ["0,0", "1,1", "2,0"];
        var cp3 = checkPairs(pk3);
        V.picked = pk3.map(nm).join(", ");
        V.check = "3 쌍 모두 간선 있음";
        snap("대신 C2 에서 ¬x1 을 버리고 x2 를 고르면 {x1(C1), x2(C2), x1(C3)} 이 된다. 같은 x1 이 두 번 나와도 모순이 아니라 간선이 있다. 이것은 할당 x1=T, x2=T 에 해당하는 clique 다.", 10,
          { clusters: 3, picked: pk3, good: cp3.good, msg: "3-clique: x1, x2, x1", mc: C.green });
      } else {
        var pkb = ["0,2", "1,1", "2,1"];
        var cpb = checkPairs(pkb);
        V.picked = pkb.map(nm).join(", ");
        V.check = "clique 확인: 3 쌍 모두 간선";
        snap("이번에는 거꾸로 간다. G 에서 찾은 3-clique {¬x3(C1), x2(C2), x2(C3)} 에서 출발한다.", 11, { clusters: 3, picked: pkb, good: cpb.good });
        snap("cluster 안에는 간선이 없으니 clique 의 노드 3 개는 cluster 3 개에 하나씩 있다. 즉 clause 마다 literal 이 하나씩 골라졌다.", 12, { clusters: 3, picked: pkb, good: cpb.good });
        var ab = [0, 1, 0];
        V.assign = "x3=F (¬x3 참), x2=T, x1 은 자유 → F";
        snap("고른 literal 을 전부 참으로 만든다: ¬x3 이 참이려면 x3=F, x2 가 참이려면 x2=T. clique 안에는 모순 쌍이 없으니 이 요구들이 서로 부딪히지 않는다. clique 에 안 나온 x1 은 아무 값이나 둔다(F).", 13, { clusters: 3, picked: pkb, good: cpb.good, truth: truthOf(ab) });
        V.check = "C1 ¬x3=T, C2 x2=T, C3 x2=T → φ = T";
        snap("확인: C1 은 ¬x3 이, C2 와 C3 은 x2 가 참이라 세 clause 가 모두 참이다. 3-clique 하나가 만족 할당 하나를 준다.", 13,
          { clusters: 3, picked: pkb, good: cpb.good, truth: truthOf(ab), msg: "x1=F, x2=T, x3=F 로 φ = T", mc: C.green });
      }
      return {
        panels: [{ id: "R", title: "환원 f 와 두 방향 확인", lang: "txt", lines: LINES }],
        vars: [{ name: "phi", group: "입력" }, { name: "k", group: "입력" }, { name: "nodes", group: "그래프" }, { name: "edges", group: "그래프" },
          { name: "assign", group: "확인" }, { name: "picked", group: "확인" }, { name: "check", group: "확인" }],
        steps: steps
      };
    }
  };
})(typeof window !== "undefined" ? window : this);
