#!/usr/bin/env node
// gen_sim_index.js — `시뮬레이터·그림 색인` 문서(04_)를 다시 만든다 (CONTRACT §10).
//   문서들의 [[sim:]]·[[anim:]] 을 훑어 "처음 쓰는 강의" 순으로 표를 만든다. 제목은 SIMS/ANIMS 의 title.
// 사용: node src/gen_sim_index.js   (그다음 python build.py)
"use strict";
var fs = require("fs"), path = require("path"), vm = require("vm");
var SRC = __dirname;
var sb = { console: console, requestAnimationFrame: function () { return 0; }, cancelAnimationFrame: function () {} };
sb.window = sb; sb.globalThis = sb;
vm.createContext(sb);
function loadDir(dir, engine) {
  var d = path.join(SRC, dir);
  vm.runInContext(fs.readFileSync(path.join(d, engine), "utf8"), sb);
  fs.readdirSync(d).filter(function (f) { return f.endsWith(".js") && f !== engine; }).sort().forEach(function (f) {
    vm.runInContext(fs.readFileSync(path.join(d, f), "utf8"), sb, { filename: f });
  });
}
loadDir("sims", "_engine.js");
loadDir("anims", "_anim_engine.js");

var ART = path.join(SRC, "articles");
var arts = fs.readdirSync(ART).filter(function (f) { return f.endsWith(".wiki"); }).sort().map(function (f) {
  var t = fs.readFileSync(path.join(ART, f), "utf8");
  var key = (t.match(/^key:\s*(.+)$/m) || [])[1].trim();
  var cat = (t.match(/^category:\s*(.+)$/m) || [])[1].split(",")[0].trim();
  return { file: f, key: key, group: cat, body: t.split(/^---$/m).slice(1).join("---") };
});
// 강의 번호: 'N강 …' → N, '시험'·'기말 시험' → 과제(HW)
function lec(a) {
  var m = a.group.match(/^(\d+)강/);
  if (m) return { n: +m[1], label: "L" + m[1], final: +m[1] >= 9 };
  if (a.group === "기말 시험") return { n: 98, label: "HW", final: true };
  if (a.group === "시험") return { n: 99, label: "HW", final: false };
  return null;
}
function collect(kind) {
  var re = new RegExp("\\[\\[" + kind + ":([^\\]|]+)", "g"), use = {};
  arts.forEach(function (a) {
    if (a.key === "시뮬레이터·그림 색인") return;
    var m; re.lastIndex = 0;
    while ((m = re.exec(a.body))) { var n = m[1].trim(); (use[n] = use[n] || []); if (use[n].indexOf(a) < 0) use[n].push(a); }
  });
  return Object.keys(use).map(function (name) {
    var docs = use[name].slice().sort(function (x, y) {
      var mx = /^L\d/.test(x.key) ? 0 : 1, my = /^L\d/.test(y.key) ? 0 : 1;
      return mx - my || (x.file < y.file ? -1 : 1);
    }), best = null;
    docs.forEach(function (a) { var l = lec(a); if (l && (!best || l.n < best.n)) best = l; });
    if (!best) best = { n: 0, label: "공통", final: false };
    return { name: name, lec: best, docs: docs };
  });
}
function title(kind, name) {
  var o = (kind === "sim" ? sb.SIMS : sb.ANIMS)[name];
  return o && o.title ? String(o.title).replace(/\|/g, "\\|") : name;
}
function table(kind, rows) {
  var s = "{|\n! 강 || 이름 || 무엇을 보여 주나 || 들어 있는 문서\n";
  rows.sort(function (a, b) { return a.lec.n - b.lec.n || (a.name < b.name ? -1 : 1); }).forEach(function (r) {
    var d = r.docs.slice(0, 5).map(function (a) { return "[[" + a.key + "]]"; }).join(" · ");
    if (r.docs.length > 5) d += " 외 " + (r.docs.length - 5);
    s += "|-\n| " + r.lec.label + " || `" + r.name + "` || " + title(kind, r.name) + " || " + d + "\n";
  });
  return s + "|}\n";
}
var sims = collect("sim"), anims = collect("anim");
function part(final) {
  var S = sims.filter(function (r) { return r.lec.final === final; }), A = anims.filter(function (r) { return r.lec.final === final; });
  return "=== 시뮬레이터 (" + S.length + "종) ===\n" + table("sim", S) + "\n=== 움직이는 그림 (" + A.length + "종) ===\n" + table("anim", A);
}
var maxFinal = 0;
arts.forEach(function (a) { var l = lec(a); if (l && l.final && l.label !== "HW" && l.n > maxFinal) maxFinal = l.n; });
var out = "key: 시뮬레이터·그림 색인\ntitle: 시뮬레이터·그림 색인\ncategory: 안내\n---\n" +
  "위키 전체의 스텝 시뮬레이터와 움직이는 그림을 강의 순서대로 모은 목록이다. 시뮬레이터는 ◀ ▶ 버튼(또는 키보드 ← →)으로 한 단계씩 넘기면서 값이 바뀌는 것을 보는 도구다. 움직이는 그림은 자동으로 재생되고, 슬라이더로 멈춰 놓고 자막을 읽을 수 있다. 이름을 눌러 바로 열 수는 없으니, 오른쪽 \"들어 있는 문서\" 링크로 들어가면 된다.\n\n" +
  "이 목록은 문서에 실제로 들어 있는 `[[sim:]]`·`[[anim:]]` 을 훑어서 만든다(`node src/gen_sim_index.js`). 그래서 \"강\" 칸은 그 도구를 처음 쓰는 강의 번호이고, HW 는 과제 복기 문서에만 있는 것이다.\n\n" +
  "== 기말고사 범위 (L9–L" + maxFinal + ") ==\n" + part(true) + "\n== 중간고사 범위 (L1–L8, HW) ==\n" + part(false) +
  "\n== 관련 문서 ==\n* [[main]] · [[읽는 순서]]\n";
fs.writeFileSync(path.join(ART, "04_시뮬레이터·그림 색인.wiki"), out, "utf8");
console.log("sims " + sims.length + ", anims " + anims.length + " → 04_시뮬레이터·그림 색인.wiki");
