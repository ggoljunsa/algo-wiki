# 알고위키 제작 계약 (모든 에이전트 필독)

목표: DGIST CSE301 Introduction to Algorithms(Prof. Hoon Sung Chwa, 교재 CLRS *Introduction to Algorithms*) 중간고사 범위(L1 Algorithmic Analysis I, L2 Algorithmic Analysis II, L3 Divide and Conquer I, L4 Divide and Conquer II, L5 Linear-Time Sorting, L6 Randomized Algorithms I, L7 Randomized Algorithms II)를 **나무위키 스타일 단일 HTML 위키**로 만든다.
독자는 수강생 본인(3학년). 해설본(`../정리본/L#_해설.md`)이 "그림이 없고 변수를 까먹어서" 안 읽힌다는 피드백이 출발점 →
**① 그림/캡처/시뮬레이터/움직이는 그림 많이, ② 비유 많이, ③ 모든 변수·기호·용어(`T(n)`, `c`, `n₀`, `a, b, d`, `k`, `X_{a,b}`, `M`, `n`, `p` …)는 [[링크]]로 사전 문서에 연결.**

교수는 영어로 강의한다. 문서는 '''한국어 산문 + 영어 기술 용어 그대로'''("loop invariant", "inductive step", "master method", "pivot", "stable sort", "expected running time", "universal hash family"). 교수가 영어로 쓴 용어를 번역하지 말 것.

이 과목의 특성:
* **의사코드 + 증명 + 점화식**이 본체다. 슬라이드 코드는 Python 풍 의사코드(`def insertion_sort(A):`), 증명은 귀납법, 수행 시간은 점화식 → 닫힌 형태 → 점근 표기.
* **수식이 많다(KaTeX).** 공식·점화식·부등식은 반드시 `$…$` (예: `$T(n) = 2T(n/2) + O(n)$`, `$0 \le T(n) \le c \cdot g(n)$`, `$P(X_{a,b}=1) = \frac{2}{b-a+1}$`).
* 교수의 반복 프레임: 모든 알고리즘에 **"두 가지 질문 — ① Does it (actually) work? ② Is it fast?"** 를 던진다. 메인 문서는 이 두 질문 순서로 짠다. 사전 문서 `두 가지 질문` 이 모든 메인 문서의 첫 링크.
* 증명 레시피는 세 가지뿐이다 — **귀납법 4요소**(inductive hypothesis / base case / inductive step / conclusion), **loop invariant**(iterative 알고리즘, 반복 횟수에 귀납), **recursion invariant**(recursive 알고리즘, 입력 크기에 귀납). 점화식 풀이법은 **4가지**(recursion tree / iteration / master / substitution) — 교수 말: "앞의 둘은 이해용, **master method 와 substitution method 만 기억하면 충분**". 이 7개는 각각 사전 문서로 만들고 모든 증명·점화식 문서가 링크한다.
* 교수의 입버릇: "'''find things that don't change'''"(L1 p.26, invariant 의 출발점), "'''Pretend like we knew it all along'''"(L3 p.115, 치환법 Step 3: profit), "'''You cannot escape the dark side with deterministic hash functions'''"(L7 p.31).

## 1. 파일 배치
```
위키/
├── build.py                 # src/* → index.html (단일 파일), 참조 이미지 복사, 깨진 링크 검사
├── index.html               # 생성물 (직접 편집 금지)
├── images/                  # build.py 가 _slides/ 에서 참조된 것만 복사
├── _slides/                 # 슬라이드 PNG 원본 (git 제외) — L{덱}-{PNG번호}.png
├── _text/                   # 슬라이드 텍스트 (pdftotext -layout, git 제외)
└── src/
    ├── head.html            # <head> + CSS + 레이아웃
    ├── renderer.js          # 위키 문법 → HTML, 네비/검색/목차
    ├── sims/_engine.js      # SimEngine (공용 스텝 실행기)
    ├── sims/*.js            # 시뮬레이터 각 1파일, SIMS["이름"] = {...}
    ├── anims/_anim_engine.js # AnimEngine (움직이는 그림 공용 재생기)
    ├── anims/*.js           # 움직이는 그림 각 1파일, ANIMS["이름"] = {...} (§7)
    └── articles/*.wiki      # 문서 각 1파일
```

### 슬라이드 원본 (덱 번호 ↔ PDF)
`_slides/L{덱}-{PNG번호}.png` — **PNG 번호 = PDF 페이지 번호**, 2자리 0 패딩(`L1-03.png`, `L2-38.png`), 100 이상은 3자리(`L3-104.png`). 한 자리 페이지는 패딩 없는 복사본(`L1-3.png`)도 있어 둘 다 동작한다.
텍스트는 `_text/{PDF 이름}.txt` (페이지 구분 `\f`, n 번째 조각 = PNG n).

'''주의 — 인쇄 번호 ≠ PNG 번호.''' 해설본의 `p.N` 은 **슬라이드에 인쇄된 번호**이고, 교수가 숨긴 슬라이드가 PDF 에서 빠져 있어 뒤쪽 페이지는 PNG 번호가 더 작다. 문서 본문에는 인쇄 번호 `p.N` 을 쓰고, `[[img:]]` 에는 아래 표로 바꾼 **PNG 번호**를 쓴다. 헷갈리면 `_text` 의 해당 조각 마지막 줄(인쇄 번호)이나 PNG 오른쪽 아래 번호를 확인할 것.

| 덱 | PDF (`_text/` 이름) | PNG 수 | 인쇄 p.N → PNG 번호 | 숨김(PDF 에 없음) | 해설본 |
|---|---|---|---|---|---|
| L1 | `L1 _ Algorithmic Analysis I` | 60 | p.1–52 = 같음 · p.57–64 → PNG 53–60 (p−4) | 53–56 | `../정리본/L1_해설.md` |
| L2 | `L2 _ Algorithmic Analysis II` | 38 | p.1–34 = 같음 · p.36–39 → PNG 35–38 (p−1) | 35 | `../정리본/L2_해설.md` |
| L3 | `L3 _ Divide and Conquer I` | 117 | 전부 같음 (p.1–117) | 없음 | `../정리본/L3_해설.md` |
| L4 | `L4 _ Divide and Conquer II` | 115 | p.1–114 = 같음 · p.116 → PNG 115 | 115 | `../정리본/L4_해설.md` |
| L5 | `L5 _ Linear-Time Sorting` | 63 | p.1–4 = 같음 · p.7–65 → PNG 5–63 (p−2) | 5, 6 | `../정리본/L5_해설.md` |
| L6 | `L6 _ Randomized Algorithms I` | 76 | p.1–7 = 같음 · p.9–34 → PNG 8–33 (p−1) · p.36–46 → PNG 34–44 (p−2) · p.48–77 → PNG 45–74 (p−3) · p.79–80 → PNG 75–76 (p−4) | 8, 35, 47, 78 | `../정리본/L6_해설.md` |
| L7 | `L7 _ Randomized Algorithms II` | 78 | p.1–39 = 같음 · p.41–47 → PNG 40–46 (p−1) · p.49–64 → PNG 47–62 (p−2) · p.67–70 → PNG 63–66 (p−4) · p.72–73 → PNG 67–68 (p−5) · p.81–90 → PNG 69–78 (p−12) | 40, 48, 65, 66, 71, 74–80 | `../정리본/L7_해설.md` |
| L8 | `L8 _ Tree Algorithms` | 63 | 전부 같음 (p.1–63; PNG 번호 = 인쇄 번호) | 없음 (p.38 은 빈 흰 페이지, p.1·19·27·56·57·62 는 번호 미인쇄) | `../정리본/L8_해설.md` |

(L6 해설본 머리말의 숨김 목록 "8, 10, 22, 35, 47, 54, 78" 은 부정확하다. 위 표가 `_text` 로 확인한 값이다.)
자주 쓰는 캡처 예: L1 p.10–21 삽입 정렬 예제 = PNG 10–21 · L2 p.11–15 Big-O 그래프 = PNG 11–15 · L3 p.32 mergesort 전체 그림 = `L3-32.png` · L3 p.92–98 eternal struggle = PNG 92–98 · L4 p.84 median of medians 격자 = `L4-84.png` · L5 p.22–34 counting sort = PNG 20–32 · L5 p.53–58 radix sort = PNG 51–56 · L6 p.14 quicksort 분할 = `L6-13.png` · L6 p.80 요약표 = `L6-76.png` · L7 p.28 chaining = `L7-28.png` · L7 p.41 기대 버킷 크기 = `L7-40.png` · L7 p.70 $h_{2,1}$ 예제 = `L7-66.png`.

녹음본(`../녹음본/`): `0903_04_컴알_L3_DivideConquer1.txt`(L3 p.1–74, 9/3 목) · `0908_05_컴알.txt`(L3 p.75–117 후 L4 시작, 9/8 월) · `0910_06_컴알.txt`(L4 전체, 9/10 목) · `0917_08_컴알_L6_Randomized1.txt`(L5 복습 10분 + L6 p.1–42, 9/17 목, GoodNotes 녹음 whisper 전사) · `0922_09_컴알_L6_Randomized1_후반.txt`(L6 p.51–80 majority element, 9/22 화). 클로바노트 영어 ASR 이라 용어가 깨져 있다("medium" = median). **슬라이드가 용어·수치의 권위, 녹음본은 강조·공지의 권위.** 교수가 "remember", "important", "exam", "you should know" 라고 한 대목과 해설본 🎙 섹션의 강조는 `{exam}` 박스로.

기타 자료: HW1(`../문제풀이/HW1.pdf`, 풀이 `../문제풀이/HW1_풀이가이드.md` — 6문제 100점: 1 O/Ω/Θ 표, 2 형식 증명/반증, 3 selection sort loop invariant, 4 세 알고리즘 비교·교차점, 5 inversion 개수 O(n log n), 6 점화식 두 개), 진도표 `../../_진도.md`(HW1 마감 9/18, 9/22 팀 발표). **족보·실제 시험지는 아직 없다.** 시험 날짜·범위는 공지 전이므로 `시험 정보` 문서에 "미정 — 공지되면 갱신"으로 쓴다(추측 금지).

해설본 오류로 확인된 것(문서에서는 슬라이드 값을 쓸 것):
* L2 p.25 Claim I: 해설본은 "c=3, n₀=2 등"이라 했지만 슬라이드 풀이는 **$c = \frac{15}{2}$, $n_0 = 1$** (c=3 도 성립은 하지만 슬라이드 값을 먼저).
* L6 p.14: 해설본은 "피벗 = 리스트 첫 원소 5"라 했지만 슬라이드 배열 `[0 11 7 4 8 3 2 9 6 10 5 1]` 의 첫 원소는 0 이다. 5 는 **골라진(chosen) 피벗**이다.
* L6 p.20 슬라이드 자체 오타: "Master method a = 1, b = 2, d = 1" 은 $T(n)=2T(n/2)+\Theta(n)$ 이므로 **a = 2** 가 맞다 → `{warn}`.
* L6 p.66 슬라이드 majority 분할정복 코드의 `mid = (n-1)/2`, `A[:mid]`, `A[mid+1:]` 는 `A[mid]` 를 빠뜨린다. 의도는 반으로 나누기(`A[:n/2]`, `A[n/2:]`) → 문서·시뮬레이터는 의도대로 쓰고 `{warn}` 으로 지적.
* L6 p.75 랜덤 majority 코드의 `count > n/2+1` 은 정의(⌊n/2⌋+1 번 이상)와 한 칸 어긋난다 → `{warn}` 으로 "정의대로는 `count > n/2`".

## 2. 문서 파일 형식 (`src/articles/{정렬번호}_{key}.wiki`)
```
key: master method
title: Master Method (마스터 정리)
category: 3강 D&C I, 용어
---
(본문. 아래 문법)
```
- `key` = 다른 문서가 `[[key]]` 로 참조하는 문자열. **반드시 §5 의 정식 키 목록을 쓸 것** (새 키가 필요하면 목록 형식대로 §5 에 추가하고 파일도 만들 것).
- `category` 는 쉼표 구분. 첫 항목은 강의(`N강 ...`) 또는 `안내`/`시험`/`용어`. 첫 항목이 사이드바 그룹이 된다 — **아래 §5 의 그룹명을 글자 그대로** 쓸 것.
- 파일명 정렬번호: `00` 안내, `10` 1강(L1), `20` 2강(L2), `30` 3강(L3), `40` 4강(L4), `50` 5강(L5), `60` 6강(L6), `70` 7강(L7), `E0` 시험(HW1 복기 등), `Z0` 기타 용어(수학 도구). 정렬번호 뒤 두 번째 자리는 `0-9, A-Z` 로 이어간다(`10_`, `11_`, … `1A_`, `1B_`; 30개를 넘으면 `3Z_` 다음은 `3a_`, `3b_` … 소문자). 파일명에 `/` 는 `_` 로, `|` 는 쓰지 말 것(키는 헤더에 원래대로). 예: `72_INSERT_DELETE_SEARCH.wiki` (key `INSERT/DELETE/SEARCH`), `4G_3n_10 논증.wiki` (key `3n/10 논증`).

## 3. 위키 문법 (renderer.js 가 지원)
| 문법 | 결과 |
|---|---|
| `== 제목 ==`, `=== 소제목 ===`, `==== 소소제목 ====` | h2/h3/h4 (자동 목차) |
| `'''굵게'''`, `''기울임''`, `` `code` `` | 인라인 |
| `* 항목` / `# 번호항목` | ul / ol (한 줄 = 한 항목, 중첩 없음) |
| `[[키]]`, `[[키|표시문구]]` | 위키 링크 (없는 키는 회색 stub 표시 → 반드시 있는 키만). 표시 문구가 없으면 '''key 그대로''' 보이고 문서 제목은 툴팁(title 속성)으로 — 제목이 길어 문장이 깨지지 않게 (2026-09-25 리뷰 반영) |
| `[[img:L3-32.png|캡션|small/medium/large]]` | 슬라이드 캡처 (한 줄에 단독으로). 파일명은 §1 의 **PNG 번호** |
| `[[sim:master_method]]` | 시뮬레이터 삽입 (한 줄에 단독으로) |
| `[[anim:master_struggle|캡션]]` | 움직이는 그림 삽입 (한 줄에 단독으로, 캡션 선택). §7 |
| `{info}…{/info}` `{warn}…{/warn}` `{tip}…{/tip}` `{joke}…{/joke}` | 참고/주의/팁/여담 박스 |
| `{analogy}…{/analogy}` | 🎭 비유 박스 (문서마다 1개 이상) |
| `{def}…{/def}` | 📖 정의 박스 (정의→용어 문제 대비, 슬라이드 원문 영어 정의 + 한국어) |
| `{quiz}…{/quiz}` | ❓ 예상문제 박스 |
| `{answer}…{/answer}` | 접힌 정답 (클릭해서 펼침) — quiz 바로 뒤에 |
| `{exam}…{/exam}` | 🎯 출제 포인트 박스 (교수가 녹음본에서 강조 / HW1 에 나온 것 / 해설본 ⭐⭐⭐) |
| 박스는 여러 줄 가능 (`{info}` 로 시작해 `{/info}` 로 끝나는 줄까지) | |
| `<pre class="txt">` … `</pre>` | 코드/계산 블록 (class: c / asm / ascii / sh / txt). ascii 는 밝은 배경 (ASCII 그림용) |
| ↑ 중 `txt` / `ascii` 블록 안에서만 | `'''굵게'''` 와 `[[키]]` / `[[키\|표시]]` 가 추가로 처리된다. `c` / `asm` / `sh` / 클래스 없는 `<pre>` 는 완전히 raw |
| `{|` / `! 헤더 || 헤더` / `|-` / `| 셀 || 셀` / `|}` | 표 |
| `$…$` | KaTeX 인라인 수식 — **이 과목은 수식이 많다. 공식·점화식은 반드시 `$…$` 로** (`$T(n) = aT(n/b) + O(n^d)$`, `$\Theta(n \log n)$`). 한 줄 전체 수식은 `$$…$$` (display) 도 된다 |
| `----` | 수평선 |

주의: 코드 블록 안에서는 문법 처리 안 함(수식도 안 됨 → `<pre>` 안에서는 `T(n) <= 2T(n/2) + cn` 처럼 평문으로). 표 셀 안에서는 인라인 문법만. 표 셀 안에서 `|` 가 필요하면 `\|`. KaTeX 안에서 `|` 도 표 셀 밖에서만 쓸 것(절댓값·집합 크기 `|H|` 는 표 안에서 `\lvert H \rvert`). `[[키|표시문구]]` 의 표시문구에 `$…$` 를 넣지 말 것 — 수식은 링크 바로 뒤에 따로 쓴다(`[[Big-O]] $O(n^2)$`).
계산·증명 과정은 `<pre class="txt">` 블록에 한 줄에 한 단계씩 쓴다(손으로 푸는 순서 그대로).

## 4. 문서 작성 규칙
1. **한국어 산문 + 영어 기술용어 그대로.** 교수가 영어로 쓴 용어(loop invariant, inductive hypothesis, base case, recurrence relation, pivot, sub-median, decision tree, stable sort, expected running time, adversary, chaining, universal hash family …)를 번역하지 말 것. 한국어 병기는 첫 등장 시 괄호로만.
2. 나무위키 톤: 개요 → 본문(슬라이드 순서) → 관련 문서. 잡담/여담(`{joke}`) 허용, 그러나 사실은 슬라이드·CLRS 기준으로 정확히. **슬라이드 수치(예제 배열, 상수 c·n₀·C, 페이지 번호)를 그대로** 쓴다. §1 의 "해설본 오류" 목록을 반영할 것.
3. **슬라이드에 예제(배열 실행 추적, 점화식 풀이, 증명)가 있으면 단계별로 재현**하고, 단계가 여럿이면 `[[sim:]]` 을 바로 아래에 둔다. 공식은 `$…$`, 각 기호는 첫 등장 시 [[링크]] (`[[c와 n₀|c]]`, `[[master method 매개변수|a, b, d]]`, `[[T(n)]]`, `[[X_{a,b}]]`, `[[M과 n|M]]`).
4. **모든 용어/기호/알고리즘/정리는 첫 등장 시 [[링크]]**: `[[loop invariant]]`, `[[Big-O]]`, `[[mergesort]]`, `[[master method]]`, `[[pivot]]`, `[[stable sort]]`, `[[기대값의 선형성]]`, `[[universal hash family]]`.
5. 문서마다 최소 `{analogy}` 1개, 시각자료([[img:]] 또는 [[sim:]] 또는 [[anim:]] 또는 ascii 그림 또는 표) 1개 이상. **메인 문서는 실제 슬라이드 캡처 3장 이상 + 움직이는 그림 1개 이상 + (§6 에 해당 시뮬레이터가 있으면) 시뮬레이터**. 용어 문서도 관련 슬라이드에 그림·표·수식·코드가 있으면 캡처 1장을 넣는다.
6. 캡처 고르는 기준: 그림/표/코드/배열 그림/그래프가 있는 슬라이드. **`_slides/L*.png` 를 Read 로 직접 보고 고른다.** 애니메이션용으로 거의 같은 슬라이드가 연달아 있으면 **마지막(완성된) 장**을 고른다. 글자만 있는 슬라이드(섹션 표지, Outline)는 캡처 대신 본문으로.
7. 각 메인 문서 끝에 `== 시험 대비 핵심 요약 ==` 번호 목록, `== 관련 문서 ==` 링크 목록. 수식·점화식이 있는 메인 문서(L2–L7 전부)는 `== 공식 모음 ==` 표도 추가(알고리즘 | worst-case | expected/best | 점화식).
8. 용어 사전 문서는 짧아도 됨 (정의 박스 + "이름에서 개념 끌어내기" + 어디서 쓰이는지(몇 강 p.몇) + 관련 링크 2~3개). 그러나 stub 이 아니라 실제 내용.
9. 해설본(`../정리본/*.md`)의 ⭐ 표시와 "시험 대비 핵심 요약", 🎙 실제 수업 기록을 재활용할 것. ⭐⭐⭐ 항목과 🎙 강조는 `{exam}` 박스로.
10. **HW1 연결**: `../문제풀이/HW1_풀이가이드.md` 의 6문제를 해당 문서에 `{quiz}`(문제 원문 요지) + `{answer}`(풀이 요지, 풀이가이드의 ✍️ 답안 기준)로 싣는다. 배치: 1번 → `Big-Θ`·`증가율 사다리` / 2번 → `O임을 증명하기`·`O가 아님을 증명하기`·`log(n!)` / 3번 → `selection sort`·`loop invariant` / 4번 → `교차점 계산`·`asymptotic analysis` / 5번 → `inversion`·`merge` / 6번 → `master method 세 케이스`(6-a)·`substitution method`(6-b). 전체 복기는 `HW1 복기` 문서에.
11. 사전 문서끼리 서로 링크: 예 `[[Big-O]]` ↔ `[[Big-Ω]]` ↔ `[[Big-Θ]]` ↔ `[[c와 n₀]]`, `[[master method]]` ↔ `[[substitution method]]` ↔ `[[master method의 한계]]`, `[[counting sort]]` ↔ `[[bucket sort]]` ↔ `[[radix sort]]` ↔ `[[stable sort]]`, `[[지표 확률변수]]` ↔ `[[기대값의 선형성]]` ↔ `[[X_{a,b}]]` ↔ `[[기대 버킷 크기]]`.
12. **문서 하나를 완성할 때마다 즉시 Write.** 여러 개를 모아 두지 말 것.
13. **의사코드는 `<pre class="c">` 로 슬라이드 그대로** 옮긴다(들여쓰기·변수명 `cur_value`, `l_idx`, `partition_about_pivot`, `num_buckets` 그대로, 주석만 한국어로 덧붙여도 됨). 변수는 코드 아래 표(변수 | 뜻 | 예제에서의 값)로 풀어 준다 — "변수를 까먹는" 문제의 직접 처방.
14. **증명은 4단 구조를 눈에 보이게.** `=== Inductive hypothesis ===` / `=== Base case ===` / `=== Inductive step ===` / `=== Conclusion ===` 소제목, 또는 `<pre class="txt">` 안에 `'''Inductive hypothesis:'''` … 네 줄 머리. loop invariant 증명이면 CLRS 대응(Initialization / Maintenance / Termination)을 한 줄 덧붙인다.
15. **점화식 풀이는 단계별 `<pre class="txt">`** (한 줄 = 한 등호/부등호) + 바로 아래 해당 `[[sim:]]`(`recursion_tree_sum`, `master_method`, `substitution_method`). master method 를 쓸 때는 항상 "a = ?, b = ?, d = ?, $b^d$ = ? → 케이스" 네 칸을 적는다.
16. **사전 문서의 `{def}` 는 슬라이드 영어 원문 정의가 먼저**, 그 아래 한국어. (예: Big-O — "T(n) = O(g(n)) iff ∃ c, n₀ > 0 s.t. ∀ n ≥ n₀, 0 ≤ T(n) ≤ c·g(n)")
17. 손코딩 대비: 알고리즘 문서(`insertion sort`, `merge`, `select`, `counting sort`, `radix sort`, `randomized quicksort`, `분할정복 majority`, `h_{a,b}`)에는 **코드 빈칸 `{quiz}`** 를 하나씩 둔다(예: `return select(right, ____, c)` → `k - len(left) - 1`).

## 5. 정식 문서 키 목록 (링크는 이 키로만)
그룹명(= category 첫 항목)을 괄호 안에 적었다. 정렬번호 접두는 `[ ]`. **키는 백틱 안의 문자열 그대로**(키 안에 `·`, `,`, `/`, `{}` 가 들어갈 수 있으므로 구분자 ` · ` 가 아니라 백틱이 경계다).

### 안내 (`안내`) [00_–04_]
`main`(대문) · `읽는 순서` · `시험 정보` · `자주 틀리는 함정 모음` · `시뮬레이터·그림 색인`(04_, 2026-11-12: 대문에서 분리. 문서 속 `[[sim:]]`·`[[anim:]]` 을 훑어 만든 표)

### 시험 (`시험`) [E0_–E3_]
`HW1 복기` · `계산·증명 문제 모음` · `공식·점화식 모음` · `9/29 수업 전 1시간`(수업 직전 1시간 복습·예습 플랜, 답 포함; 파일 `E3_9_29 수업 전 1시간.wiki`) · `HW2 복기`(L5–L7 과제 5문제, 2번 발표 대본; 파일 `E5_HW2 복기.wiki`)

### 1강 L1 Algorithmic Analysis I (`1강 Analysis I`) [10_–]
**메인**: `L1 Algorithmic Analysis I`
**사전**: `알고리즘` · `두 가지 질문` · `정렬 문제` · `distinct 가정` · `insertion sort` · `삽입 한 번의 성질` · `correctness` · `invariant` · `loop invariant` · `iterative algorithm` · `귀납법` · `귀납법 4요소` · `inductive hypothesis` · `base case` · `inductive step` · `귀납법의 결론` · `Initialization/Maintenance/Termination` · `selection sort`

### 2강 L2 Algorithmic Analysis II (`2강 Analysis II`) [20_–]
**메인**: `L2 Algorithmic Analysis II`
**사전**: `runtime` · `worst-case와 best-case` · `average-case` · `asymptotic analysis` · `상수와 저차항 무시` · `Big-O` · `Big-Ω` · `Big-Θ` · `upper bound와 lower bound` · `tight bound` · `c와 n₀` · `O임을 증명하기` · `O가 아님을 증명하기` · `max{c, n₀}+1 트릭` · `L2 연습 Claim` · `삽입 정렬의 worst-case` · `삽입 정렬의 best-case` · `증가율 사다리` · `교차점 계산`

### 3강 L3 Divide and Conquer I (`3강 D&C I`) [30_–]
**메인**: `L3 Divide and Conquer I`
**사전**: `divide and conquer` · `incremental approach와 parallel approach` · `mergesort` · `merge` · `merge의 loop invariant` · `recursive algorithm` · `recursion invariant` · `입력 크기에 대한 귀납법` · `강한 귀납법` · `증명 레시피` · `반복 vs 재귀 증명 표` · `T(n)` · `점화식` · `closed-form` · `점화식 단순화 3단계` · `2의 거듭제곱 가정` · `점화식 풀이 4가지` · `recursion tree method` · `iteration method` · `master method` · `master method 매개변수` · `master method 세 케이스` · `eternal struggle` · `bushy tree와 tall and skinny tree` · `master method의 한계` · `substitution method` · `미정 상수 C` · `Karatsuba 곱셈` · `inversion`

### 4강 L4 Divide and Conquer II (`4강 D&C II`) [40_–]
**메인**: `L4 Divide and Conquer II`
**사전**: `selection 문제` · `select` · `naive_select` · `MIN과 MAX` · `median` · `pivot` · `partition_about_pivot` · `한쪽만 재귀` · `k-len(left)-1 보정` · `select의 정확성 증명` · `select의 점화식` · `피벗 시나리오 3종` · `닭과 달걀 문제` · `median of medians` · `sub-median` · `5개씩 그룹` · `3n/10 논증` · `T(n/5) + T(7n/10) + O(n)` · `부분 문제 크기의 합` · `linear-time selection` · `두 종류의 worst-case`

### 5강 L5 Linear-Time Sorting (`5강 Linear Sorting`) [50_–]
**메인**: `L5 Linear-Time Sorting`
**사전**: `comparison-based sorting` · `genie 비유` · `deterministic algorithm` · `decision tree` · `리프와 깊이` · `Ω(n log n) 하한` · `log(n!)` · `linear-time sorting` · `counting sort` · `counts 배열` · `Θ(n+k)` · `bucket sort` · `get_bucket` · `num_buckets와 k` · `bucket sort의 최악 케이스` · `stable sort` · `radix sort` · `least-significant digit` · `make_pairs` · `Θ(d(n+k))` · `in-place` · `비교 기반 정렬을 여전히 쓰는 이유`

### 6강 L6 Randomized Algorithms I (`6강 Randomized I`) [60_–]
**메인**: `L6 Randomized Algorithms I`
**사전**: `randomized algorithm` · `Las Vegas와 Monte Carlo` · `Karger's algorithm` · `adversary` · `두 시나리오` · `expected running time` · `randomized worst-case` · `random variable` · `bogosort` · `quicksort` · `quicksort의 좋은 경우와 나쁜 경우` · `randomized quicksort` · `비교 횟수 세기` · `X_{a,b}` · `P(X_{a,b}=1)` · `quicksort 기대 비교 횟수 증명` · `in-place partition` · `QuickSort vs MergeSort` · `randomized select` · `majority element` · `equals` · `분할정복 majority` · `랜덤 majority`

### 7강 L7 Randomized Algorithms II (`7강 Hashing`) [70_–]
**메인**: `L7 Randomized Algorithms II`
**사전**: `hash table` · `자료구조 비교표` · `INSERT/DELETE/SEARCH` · `direct addressing` · `버킷` · `universe U` · `M과 n` · `hash function` · `chaining` · `linked list` · `open addressing` · `좋은 해시 함수의 조건` · `hash collision` · `결정론적 해시 함수의 한계` · `해싱 게임` · `uniformly random hash function` · `기대 버킷 크기` · `load factor` · `log(s) 비트` · `hash family` · `universal hash family` · `h_{a,b}` · `소수 p` · `H의 크기` · `해시 테이블 공간 복잡도` · `Python dict와 해시 테이블`

### 8강 L8 Tree Algorithms (`8강 Tree`) [80_–]
**메인**: `L8 Tree Algorithms`
**사전**: `binary tree 용어` · `binary search tree` · `BST property` · `BST SEARCH` · `BST INSERT` · `BST DELETE` · `immediate successor` · `height` · `O(height)` · `편향 트리` · `BST와 quicksort` · `self-balancing BST` · `rotation` · `proxy for balance` · `red-black tree` · `red-black 규칙 5가지` · `NIL` · `black height b(x)` · `height ≤ 2 log(n+1) 증명` · `2^b(x) − 1 claim` · `rb_insert` · `recolor` · `uncle` · `RB 삽입 세 경우` · `best of both worlds 표` · `CLRS 12와 13`

### 기타 용어 (`용어`) [Z0_–]
`지표 확률변수` · `기대값의 선형성` · `확률과 기댓값` · `조화급수` · `등비급수` · `기하분포` · `로그 계산법` · `합 공식` · `Stirling 근사` · `순열과 n!` · `비둘기집 원리` · `귀류법` · `modular arithmetic` · `floor와 ceil` · `이진 트리` · `슬라이스 표기` · `의사코드 읽는 법` · `CLRS` · `교수 소개`

(2026-10-04 L8 추가 후: 안내 4 + 시험 6 + 메인 8 + 사전 203. 사전 문서가 메인의 10배 이상인 것이 정상이다.)

### 키별 메모 (헷갈리기 쉬운 것 — 쓰는 사람이 이 범위를 지킬 것)
* `두 가지 질문` = "Does it work? / Is it fast?" 프레임(L1 p.8–9, 이후 모든 강의). `두 시나리오` = L6 p.5 의 Scenario 1(적이 입력만) / Scenario 2(적이 randomness 까지) — 이름이 비슷하니 서로 링크만 하고 섞지 말 것. `두 종류의 worst-case` = L4 p.24·0910 녹음 "입력이 정하는 worst-case(삽입 정렬) vs 입력+난수가 정하는 worst-case(랜덤 피벗 select)" — `randomized worst-case` 와 링크.
* `worst-case와 best-case` 는 개념(L2 p.3), `삽입 정렬의 worst-case`/`삽입 정렬의 best-case` 는 구체 입력(역순 → $O(n^2)$, 정렬됨 → $\Omega(n)$, L2 p.28–38).
* `c와 n₀` = Big-O/Ω 정의의 두 상수. `미정 상수 C` = 치환법에서 귀납 가설 $T(k) \le Ck$ 의 C(L3 p.114 C=10, L4 p.103 C=max{7,10d}, HW1 6-b C=8). 대소문자 구분해서 설명.
* `master method 매개변수` = a(부분 문제 수), b(크기 축소 비율), d(분할·병합 일 $n^d$). `master method 세 케이스` = $a = b^d$ / $a < b^d$ / $a > b^d$ 와 결과. `eternal struggle` = 세 케이스의 직관(L3 p.92–98, "branching vs shrinking").
* `M과 n` (L7): M = |U| (universe 크기, 엄청 큼), n = 등장하는 키 수 = 버킷 수. L1–L6 의 n(입력 크기)과 다르다는 것을 문서 첫 줄에 적을 것.
* `load factor` 는 슬라이드에 없다(CLRS 11.2 의 $\alpha = n/m$). 슬라이드 설정에서는 키 n 개·버킷 n 개라 $\alpha = 1$ 이라는 연결만 짧게, `{info}` 로 "슬라이드 밖 CLRS 용어" 표시.
* `inversion` = HW1 5번(역전 쌍 수, mergesort 에 카운터). `selection sort` = HW1 3번. `교차점 계산` = HW1 4번(128n vs 2n log₂n vs 0.125n²: 교차점 n=1024, n=2⁶⁴, n≈108).
* `Karger's algorithm` 은 L6 p.4 에서 "Monte Carlo 예, 나중에" 로만 언급 — 짧게.
* L8 (10/4 추가; 10/6 수업 녹음 `1006_13_컴알_L8_RedBlack.txt` 반영 — rotation~삽입 case, 삭제 생략; 시험 10/15 목 13:00, 범위 L1–L8): `BST property` = "모든 LEFT descendant 는 작고 RIGHT descendant 는 크다"(p.11, '''child 가 아니라 descendant'''). `BST SEARCH` 는 p.19 의 "트리 밖으로 나가기 직전 마지막 노드를 반환"(4.5 검색 → 4) 까지 포함 — INSERT 가 이걸 쓴다. `BST DELETE` 세 경우(p.22–23: leaf / 자식 하나 / 자식 둘 → immediate successor 로 교체, successor 는 3.right 아래에서 SEARCH, successor 는 자식이 둘일 수 없음). `height` = 가장 긴 root→leaf 경로 길이; 모든 연산이 `O(height)`(p.24). `편향 트리` = 2,3,4,5,6,7,8 순 삽입 → depth n (p.25). `rotation` = p.28 YOINK 그림, O(1), BST property 유지. `proxy for balance` = p.31 "완벽한 균형 대신 [SOME PROPERTY] 를 유지". `red-black 규칙 5가지` = p.33 그대로(① red/black ② root black ③ NIL = black ④ red 의 자식은 black ⑤ 모든 x 에서 x→NIL 경로의 black 수 동일). `black height b(x)` = x 제외·NIL 포함한 black 수(p.37). `2^b(x) − 1 claim` = x 아래 non-NIL 노드 ≥ 2^{b(x)} − 1 (귀납). `height ≤ 2 log(n+1) 증명` = n ≥ 2^{b(root)} − 1 ≥ 2^{height/2} − 1 → height ≤ 2 log(n+1)(p.37; p.36 의 직관 "red 로 패딩해도 한 경로가 다른 경로의 두 배까지"). `RB 삽입 세 경우` = 새 노드는 항상 red 로 삽입(p.41) → 부모 black 이면 끝 / 부모 red·`uncle` red → p.47 색 뒤집기(p, uncle → black, grand_p → red) 후 grand_p 에서 재귀 / 부모 red·uncle black → p.54 rotation(yoink) + 색 교환. 코드는 p.56 `rb_insert`, p.57 `recolor`(슬라이드는 `uncle = grand_p.right` 로 한쪽 경우만 적었다 → `{warn}` "대칭 경우 생략"). 교수 선언(p.39, 59): '''"You are not responsible for the nitty-gritty details — 규칙 5가지와 왜 균형이 보장되는지만 알면 된다"''' — 이 두 문장을 모든 RB 문서 `{exam}` 에. `best of both worlds 표` = p.9 / p.61 (Sorted array O(log n)/O(n), Linked list O(n)/O(1), Balanced BST O(log n)/O(log n)). `CLRS 12와 13` = p.3 reading 12.1–12.3, 13. `BST와 quicksort` = p.16 aside(루트 = 피벗, 왼쪽/오른쪽 부분 트리 = partition).
* `교수 소개`: Hoon Sung Chwa, DGIST. 강의 관련 사실만(영어 강의, 출석 체크, HW1 팀 발표 방식). 모르는 경력은 쓰지 말 것.

## 6. 시뮬레이터 (src/sims/*.js)
### 이름 (문서에서 `[[sim:이름]]`)
기대 최종값은 모두 `_text` / `_slides` 의 실제 슬라이드 값에서 가져왔다(열 "출처"의 p.N 은 인쇄 번호, 괄호 안은 PNG). 작성자는 build 결과가 이 값과 일치하는지 반드시 확인할 것.
"문서" 열(§7 목록도 같음)은 그 sim/anim 을 `[[sim:]]`/`[[anim:]]` 로 **반드시 싣는** 문서의 §5 키다(백틱이 키 경계 — `h_{a,b}` 처럼 쉼표가 든 키가 있다). 해당 문서 담당자가 넣는다.

| 이름 | 내용 (옵션) | 기대 최종값 | 출처 | 문서 |
|---|---|---|---|---|
| insertion_sort_trace | 삽입 정렬 한 줄씩: 패널 = 슬라이드 코드 8줄, vars = i, cur_value, j, A, shift 횟수. svg 로 배열 칸(정렬된 앞부분 음영, cur_value 는 위로 들림). 옵션 입력 = 슬라이드 [4,3,1,5,2] / 역순 [5,4,3,2,1] (worst) / 정렬됨 [1,2,3,4,5] (best) | 슬라이드: i=1→[3,4,1,5,2], i=2→[1,3,4,5,2], i=3→[1,3,4,5,2](이동 없음), i=4→[1,2,3,4,5], shift 총 6 · 역순: shift 10 = n(n−1)/2 · 정렬됨: shift 0 | L1 p.10–21 (PNG 10–21) | `insertion sort`, `L1 Algorithmic Analysis I`, `삽입 정렬의 worst-case`, `삽입 정렬의 best-case` |
| loop_invariant_check | 외부 루프 반복마다 invariant 를 검사하고 Base/Step/Conclusion 중 어느 단계인지 표시 (옵션 알고리즘 = insertion sort: "A[:i+1] is sorted" / selection sort(HW1 3번): "A[:i] sorted ∧ A[:i] ≤ A[i:]") 입력 [4,3,1,5,2] | insertion: 매 반복 invariant 참, 종료 i=n−1 에서 A[:n]=[1,2,3,4,5] · selection: i=0→[1,3,4,5,2], i=1→[1,2,4,5,3], i=2→[1,2,3,5,4], i=3→[1,2,3,4,5] | L1 p.44–52, HW1 3번 | `loop invariant`, `귀납법 4요소`, `Initialization/Maintenance/Termination`, `selection sort` |
| bigo_witness | Big-O/Θ 증명에서 c, n₀ 를 고르고 n = n₀, n₀+1, … 에서 부등식 확인; 반증은 n = max{c,n₀}+1 로 모순 (옵션 = p.17 n=O(n log n) / p.18–20 n²≠O(n), c=5·n₀=3 가정 / p.25 Claim I / p.26 Claim II) | p.17: c=1, n₀=2 성립 · 반증: n=max{5,3}+1=6 → 36 > 30 모순 · Claim I: $c=\frac{15}{2}$, $n_0=1$ ($\frac32 n^2+\frac52 n-3 < \frac{15}{2}n^2$) · Claim II: $c_1=\frac{1}{14}$, $c_2=\frac12$, $n_0=7$ | L2 p.17–20, 25–26 | `Big-O`, `Big-Θ`, `c와 n₀`, `O임을 증명하기`, `O가 아님을 증명하기`, `max{c, n₀}+1 트릭`, `L2 연습 Claim` |
| mergesort_tree | mergesort 재귀 호출 트리: 내려가며 반으로 쪼개고(Recurse!) 올라오며 merge(Merge!). svg 트리, 현재 호출 강조 (옵션 입력 = 슬라이드 [8,4,1,5,3,2,6,7] / [5,2,4,7,1,3,2,6]) | 슬라이드: 깊이 3 (log₂8), merge 7 회, 비교 총 16 회, 결과 [1,2,3,4,5,6,7,8]; 중간 [4,8],[1,5],[2,3],[6,7] → [1,4,5,8],[2,3,6,7] | L3 p.9–12, 25–32 | `mergesort`, `divide and conquer`, `L3 Divide and Conquer I`, `recursion invariant` |
| merge_step | merge 한 번을 포인터 l_idx, r_idx 로 한 줄씩 (패널 = 슬라이드 merge 코드). 옵션 모드 = merge / merge + inversion 카운트(HW1 5번: R 쪽을 뽑을 때 len(L)−l_idx 더하기) | L=[1,4,5,8], R=[2,3,6,7] → result [1,2,3,4,5,6,7,8], 비교 7 회, 남은 [8] extend · inversion 모드: cross 역전 8 (+3,+3,+1,+1); 전체 [8,4,1,5,3,2,6,7] 의 inversion 은 13 | L3 p.12, 18–24; HW1 5번 | `merge`, `merge의 loop invariant`, `inversion`, `mergesort` |
| recursion_tree_sum | 재귀 트리 레벨별 노드 비용과 레벨 합을 채워 가며 총합 (옵션 점화식 = 2T(n/2)+n / 4T(n/2)+n (bushy) / T(n/2)+n (tall and skinny); 옵션 방법 = recursion tree / iteration(2ᵏT(n/2ᵏ)+kcn 전개); n = 8, c = 1, T(1)=1) | 2T(n/2)+n: 레벨 합 8,8,8 + 리프 8 = 32 = n log₂n + n · 4T(n/2)+n: 8,16,32 + 리프 64 = 120 (리프 지배) · T(n/2)+n: 8,4,2,1 = 15 (루트 지배) · iteration: k = log₂8 = 3 에서 8T(1)+3·8 = 32 | L3 p.66–84 | `recursion tree method`, `iteration method`, `T(n)`, `eternal struggle`, `bushy tree와 tall and skinny tree` |
| master_method | a, b, d 입력 → $b^d$ 계산 → 케이스 판정 → 결과 (옵션 예제 = mergesort 2,2,1 / p.87 곱셈 4,2,1 / Karatsuba 3,2,1 / 2T(n/2)+O(n²) 2,2,2 / select 이상적 1,2,1 / select 합리적 1,10/7,1 / HW1 6-a 7,2,3 / 수업 연습 a=1·2·4, b=2, d=1) | mergesort: 2=2 → $O(n\log n)$ · 4>2 → $O(n^2)$ · 3>2 → $O(n^{\log_2 3}) \approx O(n^{1.585})$ · 2<4 → $O(n^2)$ · 1<2 → $O(n)$ · 1<10/7 → $O(n)$ · 7<8 → $O(n^3)$ · 수업 연습 a=1 → O(n), a=2 → O(n log n), a=4 → O(n²) | L3 p.86–91, L4 p.49–65, HW1 6-a | `master method`, `master method 세 케이스`, `master method 매개변수`, `Karatsuba 곱셈`, `공식·점화식 모음` |
| substitution_method | 치환법 3단계: guess → IH $T(k)\le Ck$ 대입 → 부등식에서 C 조건 추출 → C 확정 → "Pretend we knew C" (옵션 = L3 워밍업 2T(n/2)+n / L3 3n+T(n/5)+T(n/2) / L4 T(n/5)+T(7n/10)+dn / HW1 6-b T(n/2)+T(n/4)+T(n/8)+n) | 워밍업: $T(n) \le n(\log n + 1)$ · L3: $(3 + \frac{7C}{10})n \le Cn$ → C ≥ 10, base C ≥ 10 → **C = 10** · L4: base C ≥ 7 (log 100 ≈ 6.6), step $\frac{9C}{10}n + dn \le Cn$ → C ≥ 10d → **C = max{7, 10d}** · HW1 6-b: $\frac{7C}{8}n + n \le Cn$ → **C = 8** | L3 p.108–116, L4 p.101–104, HW1 6-b | `substitution method`, `미정 상수 C`, `T(n/5) + T(7n/10) + O(n)`, `부분 문제 크기의 합`, `master method의 한계` |
| select_partition | select(A,k) 재귀: pivot 선택 → partition_about_pivot → len(left) 와 k 비교 → 한쪽만 재귀(오른쪽이면 k-len(left)-1). svg 로 left│pivot│right, 버린 쪽 회색 (옵션 피벗 = 슬라이드 순서 36→1→9 / 불운(매번 최댓값) / (참고) 매번 진짜 median) A=[1,64,9,49,16,4,0,25,36,81], k=3 | 슬라이드: 36 → left 6개 > 3 → 왼쪽; 1 → left [0] 1개 < 3 → 오른쪽 [9,16,4,25], k=3−1−1=1; 9 → left [4] 1개 == 1 → **답 9**; partition 비용 10+6+4 = 20 · 불운: 81,64,49,36,25,16,9 순, 비용 10+9+8+7+6+5+4 = 49 · 정렬 확인: sorted = [0,1,4,9,16,25,36,49,64,81], index 3 = 9 | L4 p.6, 9–15, 16–24 | `select`, `pivot`, `partition_about_pivot`, `한쪽만 재귀`, `k-len(left)-1 보정`, `L4 Divide and Conquer II` |
| median_of_medians | 5개씩 그룹 → 그룹별 sub-median → sub-median 들의 median(재귀 select) → 그 값으로 partition, 3n/10 보장 개수 계산. svg 5열 격자 | A(23개) = [2,11,9,3,13, 5,16,4,6,12, 17,23,10,7,21, 8,18,15,1,20, 22,19,14] → g = ⌈23/5⌉ = 5, sub-medians [9,6,17,15,19] → **median of medians = 15** (실제 median 12) → len(left)=14, len(right)=8; 보장 개수 3(⌈g/2⌉−2)+2 = 5, 범위 3n/10−4 = 2.9 ≤ 8, 14 ≤ 7n/10+3 = 19.1 | L4 p.76–84, 85–93 | `median of medians`, `sub-median`, `5개씩 그룹`, `3n/10 논증` |
| counting_sort | counts 배열 채우기(값을 인덱스로) → result 에 counts[i] 개씩 extend. svg 로 A 와 counts 막대 | A=[0,0,3,1,1,3,1,0], k=4 → counts = [3,3,0,2] → result [0,0,0,1,1,1,3,3]; 단계 수 n + k = 8 + 4 = 12, 원소끼리 비교 0 회 | L5 p.17–34 (PNG 15–32) | `counting sort`, `counts 배열`, `Θ(n+k)`, `linear-time sorting` |
| bucket_sort | get_bucket(value) = value / ⌈k/num_buckets⌉ 로 버킷에 담고, num_buckets < k 면 버킷별 stable_sort 후 이어붙이기 (옵션 = p.45 k=30, 10 버킷 / p.46 극단 k=3000, 10 버킷) | p.45: A=[17,13,16,12,15,1,28,0,27] → 0-2:[1,0], 12-14:[13,12], 15-17:[17,16,15], 27-29:[28,27] → 결과 [0,1,12,13,15,16,17,27,28] · p.46: [380,370,340,320,410] 전부 300-599 한 버킷 → 사실상 전체를 stable_sort (worst Θ(n log n)) | L5 p.35–46 (PNG 33–44) | `bucket sort`, `get_bucket`, `num_buckets와 k`, `bucket sort의 최악 케이스`, `stable sort` |
| radix_sort | 자리 i = 0,1,2 마다 make_pairs → 그 자릿값으로 안정 bucket sort. svg 로 현재 자리 강조, 같은 자릿값 원소의 순서 유지 표시 | A=[31,5,210,14,95,477,555,125], radix_sort(A,3,10): i=0 → [210,031,014,005,095,555,125,477] · i=1 → [005,210,014,125,031,555,477,095] · i=2 → **[005,014,031,095,125,210,477,555]**; 비용 d(n+k) = 3(8+10) = 54 | L5 p.47–58 (PNG 45–56) | `radix sort`, `least-significant digit`, `make_pairs`, `stable sort`, `Θ(d(n+k))` |
| randomized_quicksort | quicksort 재귀: 피벗 선택 → partition → 양쪽 재귀, 비교 횟수 누적 + X_{a,b}=1 인 쌍 기록 (옵션 피벗 = 슬라이드(첫 호출 5, 이후 부분리스트 첫 원소) / 항상 첫 원소 / 매번 median / 정렬 입력 [0..11] + 첫 원소(worst)) A=[0,11,7,4,8,3,2,9,6,10,5,1] | 첫 분할: [0,4,3,2,1] 5 [11,7,8,9,6,10], X_{3,5}=1, X_{4,6}=0 · 비교 총: 슬라이드 33 / 첫 원소 42 / median 25 / 정렬+첫 원소 66 = n(n−1)/2 · 기대값 $\sum 2/(b-a+1)$ (n=12) ≈ 32.68 | L6 p.11–17 (PNG 10–16), 23–29, 32–41 | `randomized quicksort`, `quicksort`, `X_{a,b}`, `P(X_{a,b}=1)`, `비교 횟수 세기`, `quicksort 기대 비교 횟수 증명` |
| geometric_expectation | 성공 확률 p 인 시행을 성공할 때까지 반복할 때 기대 시행 1/p, 한 번 비용 × 기대 시행 = 기대 비용. 표로 i 번째 시행까지 갈 확률 $(1-p)^{i-1}p$ 누적 (옵션 = bogosort n=3 / n=4 / n=5 / 랜덤 majority p=1/2) | bogosort: p = 1/n! → 기대 셔플 6 / 24 / 120, 기대 비용 n·n! = 18 / 96 / 600 · majority: p ≥ 1/2 → $E[\#iter] \le \sum (1/2)^i = 2$, $E[\#checks] \le 2n$ | L6 p.6–9, 73–77 (PNG 6–8, 70–74) | `bogosort`, `랜덤 majority`, `기하분포`, `등비급수`, `expected running time` |
| majority_dc | 분할정복 majority: 반으로 재귀 → m1, m2 → m1 의 count 로 선택 (슬라이드 코드의 mid 인덱스 문제는 §1 대로 반으로 나누기로 수정). equals 호출 수 누적 (옵션 = n=8 [2,1,2,3,2,2,4,2] 전체 재귀 / 슬라이드 p.63 [0,1,2,3,4,5,2,2,2,2,2,2] 최상위 한 번만: m_left=5, m_right=2) | n=8: 왼쪽 [2,1,2,3] → 3, 오른쪽 [2,2,4,2] → 2, count(3)=1 ≤ 4 → **답 2**; equals 24 회 = n log₂n · 슬라이드: count(5)=1 ≤ 6 → m_right **2** (2 는 7 번 등장) | L6 p.55–66 (PNG 52–63) | `분할정복 majority`, `majority element`, `equals` |
| hash_chaining | 버킷 배열 + 체인(연결 리스트). INSERT 는 체인 끝에 O(1)(꼬리 포인터; 슬라이드 그림 순서 13→43), SEARCH 는 체인 길이만큼 훑기 (옵션 = p.28 h=일의 자리, n=9, INSERT 13,22,43,9, SEARCH 43 / p.34 게임 순서 INSERT 13,22,43,92,7, SEARCH 43, DELETE 92, SEARCH 7, INSERT 92 / p.57 적의 입력 {11,101,111,121,131,141} with H={h0=최상위 자리, h1=일의 자리} / p.70 $h_{2,1}$, U={0..4}, n=3) | p.28: 버킷2 [22], 버킷3 [13→43], 버킷9 [9], SEARCH 43 은 2 칸 훑음 · p.57: h0 이든 h1 이든 6개 전부 버킷 1 → search O(n) · p.70: f = [1,3,0,2,4] (x=0..4), h = f mod 3 = [1,0,0,2,1] → x=1,2 충돌, x=0,4 충돌 | L7 p.26–28, 34, 55–57 (PNG 26–28, 34, 53–55), p.70 (PNG 66) | `chaining`, `hash table`, `hash function`, `hash collision`, `h_{a,b}`, `해싱 게임` |
| universal_hash_check (모드 digits 추가 2026-10-09: {일의 자리, 십의 자리} 두 함수 family — (10,11) 등 쌍별 충돌 확률 0/1/2/1 → 1/2 > 1/10 → universal 아님, |H| ≥ n 필요) | ① 기대 버킷 크기 $1 + \sum_{j\ne i} P\{h(u_i)=h(u_j)\} = 1 + \frac{n-1}{n}$ 를 n 에 대해 계산 ② $h_{a,b}$ (p=5, n=3) 의 20 개 (a,b) 를 전부 나열해 각 쌍 x≠y 의 충돌 횟수 세기 (옵션 = 기대 버킷 크기 n=3 / n=10 / h_{a,b} 전수 조사) | n=3: 1 + 2/3 ≈ 1.67 ≤ 2 · n=10: 1.9 ≤ 2 · h_{a,b}: \|H\| = p(p−1) = 20, 모든 쌍 충돌 4/20 = 1/5 ≤ 1/n = 1/3 → universal | L7 p.41 (PNG 40), 59–72 (PNG 57–67) | `기대 버킷 크기`, `universal hash family`, `h_{a,b}`, `H의 크기`, `지표 확률변수`, `기대값의 선형성` |
| close_pair_bucket | HW2 2번 "거리 T 이내 쌍": (c) 폭 T 버킷 index=⌊x/T⌋ 에 넣다 같은 버킷이면 즉시 True, 아니면 이웃 버킷 i,i+1 만 검사 / (b) mergesort + 인접 / (a) 모든 쌍. vars = x, i, B(비어 있지 않은 idx:값), checked_pairs, comparisons(연산 수), bound, result. svg 버킷(빈 구간 "…" 생략)·정렬 배열·쌍 격자 (옵션 mode = c/b/a × data = hw [10,5,15,25,20,26,5000,500] T=2 / nopair [3,30,11,50,22] T=3 / same [14,9,40,15,33] T=4) | hw: True (25,26), 버킷 12·13 · nopair: False · same: True (14,15), 버킷 3 에서 즉시. comparisons — c: 13 / 9 / 4 (삽입 + 인접 검사), b: 18 / 11 / 8 (mergesort 비교 + 인접), a: 20 / 10 / 3 (early return; 최악 C(n,2)) | HW2 2번 | `HW2 복기`, `bucket sort`, `비둘기집 원리` |
| hb_mod13_check | HW2 5번 $h_b(x) = (85x+b) mod 13$: 패널 = 손 유도 6줄(85 mod 13 = 7 → b 소거 → x ≡ y). b = 0..12 전수로 한 쌍의 충돌 횟수 세기 / 잉여류별 쌍 수 세기 (옵션 mode = same (0,13) 같은 잉여류 / diff (0,1) 다른 잉여류 / count 최대 충돌 쌍 세기). svg: 13 칸에 x·y 공, b 다이얼, 간격 7(x−y) 화살표 / 잉여류 13 열 | same: 13/13 = 1 > 1/13 → universal 아님 · diff: 0/13 = 0 (간격 7 고정) · count: 잉여 0–3 은 3개씩 → 12, 4–12 는 2개씩 → 9, 합 '''21 쌍''' P = 1, 나머지 414 쌍 P = 0 | HW2 5번 | `HW2 복기` |
| toad_algorithms | HW2 3번 toad 세 알고리즘: 패널 = HW 의사코드 그대로(lang c). n = 8, trustworthy = {1,2,4,5,7} (toad 0 은 tricky), 고정 난수열 (옵션 alg = 1 while true / 2 100 iterations / 3 shuffle+scan × luck = typical 보통 운 / bad 불운(적이 주사위 고정)). svg: toad 8 칸(확인 전 회색 → 확인 후 초록/빨강), 비용 카운터, Alg 3 은 섞인 순서 줄, 마지막 step 에 표 한 줄 | 1/typical: 3 회 만에 toad 4 반환 · 1/bad: 0,3,6 반복 → 반환 없음, worst ∞ 노트 · 2/typical: toad 4 · 2/bad: 100 회 뒤 '''toad 0 (tricky, 틀린 답)''' 반환 → Monte Carlo 노트 · 3/typical: 셔플 8 + 2 회, toad 1 · 3/bad: 셔플 8 + 4 회, toad 1. 결론 vars: Alg1 LV/Θ(1)/∞/1, Alg2 MC/Θ(1)/Θ(1)/≥1−(1/2)^100, Alg3 LV/Θ(n)/Θ(n)/1 | HW2 3번, L6 p.4–5 | `HW2 복기` |
| collinear_points | HW2 4번 최대 collinear 집합: n = 8, k = 2, P = [(1,2),(4,1),(2,4),(6,3),(3,6),(7,9),(5,10),(8,5)], 직선 y = 2x 위에 {P0,P2,P4,P6} (옵션 mode = a 한 점 고정 + 기울기 정렬 / b 랜덤 두 점). svg: 2D 평면 + 정렬된 기울기 상자(run 강조) / 시도 직선(실패 빨강·성공 초록) | a: i = 0 기울기 정렬 [−1/3, 1/5, 3/7, 7/6, 2, 2, 2] → run 3 → 크기 4; i = 1 은 [−5, −3/2, −1/3, 1, 1, 8/3, 9] → run 2 → 크기 3 (P1,P3,P7 은 y = x−3 위); 최종 best = 4 {P0,P2,P4,P6} · b: 시도 (P1,P3) 3 ≠ 4 ✗ → (P0,P3) 2 ✗ → (P2,P6) y = 2x, 4 == n/k → return; q = 12/56 = 3/14 ≈ 0.21 (1/k² = 0.25), 기대 시도 14/3 ≈ 4.7 ≤ 2k² = 8, expected O(k²n), worst ∞, Las Vegas | HW2 4번, L6 | `HW2 복기` |
| bst_ops | 슬라이드 트리 {5,3,7,2,4,8,1}(p.10) 위에서 BST 연산을 한 줄씩. 패널 = search / insert / delete 의사코드(p.19–23 의 설명을 Python 풍으로), vars = cur(현재 노드), key, path(지나온 키), case, 트리 svg(현재 노드 강조, 새 노드 초록, 삭제 노드 빨강). 옵션 op = SEARCH 4 / SEARCH 4.5 (없는 키 → 마지막 노드 4 반환) / INSERT 4.5 (4 의 오른쪽 자식) / DELETE 2 (Case 2: 자식 하나 → 1 이 올라감) / DELETE 1 (Case 1: leaf) / DELETE 3 (Case 3: 자식 둘 → immediate successor 4 로 교체) / BUILD 2,3,4,5,6,7,8 (p.25 편향 삽입 → depth 7) / BUILD 5,3,7,2,4,8,1 (균형, height 3) | SEARCH 4: path 5→3→4, 비교 3회 · SEARCH 4.5: path 5→3→4, 4.right = NIL → return 4 · INSERT 4.5: 4.right = 4.5 · DELETE 2: 3.left = 1 · DELETE 3: successor = min(3.right) = 4, 3 자리에 4 · BUILD 2..8: height 7 = n, 각 삽입 비교 0,1,2,…,6 (합 21) · BUILD 5,3,7,2,4,8,1: height 3 · (구현 기록 10/4) sim 은 height = 간선 수, 층 수 = 노드 수를 같이 표시: BUILD 2..8 → height 6 · 층 7 = n, BUILD 5,3,7,2,4,8,1 → height 3 · 층 4, 비교 0,1,1,2,2,2,3 (합 11) · DELETE 1: 2.left = NIL · DELETE 3 결과 5(4(2(1), ·), 7(·, 8)) | L8 p.10, 19–25 | `binary search tree`, `BST SEARCH`, `BST INSERT`, `BST DELETE`, `편향 트리`, `L8 Tree Algorithms` |
| rb_insert_fix | p.56–57 `rb_insert` + `recolor` 를 한 줄씩. vars = v, p, grand_p, uncle, 각 색, 트리 svg(red/black 노드, 삼각형 부분 트리). 옵션 case = p.41 "부모 black" (6B, 3B, 7B 에 0 삽입 → 바로 끝) / p.47 "uncle red → flip" (−1B 아래 6B(3R,7R) 에 0 삽입 → 3,7 black·6 red, 6 에서 recolor 재귀 → 부모 −1 black 이라 종료) / p.54 "uncle black → rotate" (6B(3R, 7B) 에 0 삽입 → 3 black·6 red·right_rotate(6) → 3 이 루트, 자식 0R·6R) / BUILD 1..7 순 삽입 (편향이 어떻게 교정되는지, 최종 height ≤ 2 log 8 = 6 확인) | p.41: recolor 는 return 1줄 · p.47: 색 뒤집기 후 트리 −1B / 6R(3B(0R), 7B) · p.54: 3B(0R, 6R(·,7B)) · BUILD 1..7: 최종 루트 2 또는 4 계열의 균형 트리, height 3~4 (구현 결과를 §6 기대값으로 기록할 것) · (구현 결과 10/4) BUILD 1..7 → 2B(1B, 4R(3B, 6B(5R, 7R))), height 3 (간선; 층 4) ≤ 6, 회전 3번(3·5·7 삽입, 모두 대칭 경우 = left_rotate) · 색 뒤집기 2번(4·6 삽입; 4 때 루트 2 가 red → black) | L8 p.41–57 | `red-black tree`, `rb_insert`, `recolor`, `RB 삽입 세 경우`, `uncle`, `L8 Tree Algorithms` |

(총 18 개. `test_sims.js` 는 모든 옵션 조합을 돌리므로 옵션 수를 3~8 개로 유지할 것.)

### 엔진 API (`src/sims/_engine.js`, 모든 sim 파일이 따를 것 — 참조 구현 `src/sims/_reference_ticket_lock.js.txt`)
```js
window.SIMS = window.SIMS || {};
SIMS["crc_division"] = {
  title: "CRC 나눗셈 — 1001000 ÷ 1011",
  desc: "한 줄 설명 (무엇을 보여주는지)",
  options: [ { key:"mode", label:"모드", values:[{value:"enc",label:"Encoder"},{value:"dec_ok",label:"Decoder (오류 없음)"}] } ],
  build(opts) {           // opts = {mode:"enc"} (기본값 = 각 option 의 첫 value)
    return {
      panels: [ { id:"P", title:"절차", lang:"txt", lines:["1. dataword 뒤에 000 붙이기","2. 최상위 비트가 1이면 1011 로 XOR","3. …"] }, ... ],
      vars:   [ { name:"dividend", group:"나눗셈" }, { name:"remainder", group:"나눗셈" }, ... ],   // 표시 순서
      steps:  [
        { desc:"설명 (인라인 위키문법 가능: '''굵게''', [[링크]])",
          pc: { P: 1 },                    // 패널별 현재 줄 (1-based, null=대기)
          vars: { dividend:"1001000", remainder:"?", ... },   // 전체 스냅샷 (엔진이 이전 step 과 diff 해서 바뀐 값 강조)
          status: { P:"running" },         // 선택. 패널 헤더에 배지
          note: "warn 텍스트 (선택, 빨간 박스)",
          svg: "<svg …>" 또는 function(step, i) → string (선택. 커스텀 그림)
        }, ...
      ]
    };
  }
};
```
(위 예시는 템플릿 과목의 것이다. 구조만 따르고, 이 과목의 이름은 §6 표의 것을 쓴다.)
엔진 동작 (`SimEngine.mount(containerEl, simName)`):
- 헤더(제목·설명) → 옵션 select 들(바꾸면 build 재실행, step 0) → 컨트롤(⏮ ◀ ▶ ⏭, ▶ 자동재생(속도), 슬라이더, "n / N") → 코드 패널 가로 나열(현재 줄 하이라이트, status 배지) → 변수표(그룹별, 바뀐 값 노란 배경 + 이전값 표시) → 설명 박스 → svg 영역.
- 이 과목은 **의사코드가 곧 패널**이다: 알고리즘 sim(insertion_sort_trace, merge_step, select_partition, counting_sort, bucket_sort, radix_sort, randomized_quicksort, majority_dc, hash_chaining)은 패널 lines 에 **슬라이드 코드를 한 줄씩 그대로** 넣고 pc 로 현재 줄을 가리킨다(lang:"c"). 증명·점화식 sim(loop_invariant_check, bigo_witness, recursion_tree_sum, master_method, substitution_method, geometric_expectation, universal_hash_check)은 패널 lines 에 "손으로 푸는 순서"(lang:"txt")를 적는다. 배열 상태는 svg 로 칸을 그리고 현재 인덱스·피벗·정렬된 구간을 색으로 강조(색은 §7 팔레트).
- 수식은 패널·vars 안에서 KaTeX 가 아니다 → `T(n) <= 2T(n/2) + cn`, `n^2`, `log2(n)` 처럼 평문. desc 에서는 인라인 위키문법만.
- 모바일에서 세로 배치. 키보드 ← → 지원. 각 sim 은 순수 데이터 + build 만 갖는다 (DOM 접근 금지). 난수를 쓰는 sim 은 **고정 피벗열/고정 시드**로 결정적으로 만든다(테스트가 매번 같은 결과를 기대).
- 자동 테스트: `src/test_sims.js` (node) 가 모든 sims 를 로드해 각 옵션 조합으로 build() 를 실행, steps.length>0 이고 pc 가 존재하는 패널 줄 범위 안인지 검사.

## 7. 움직이는 그림 (src/anims/*.js, `[[anim:이름|캡션]]`)

시뮬레이터(§6)가 "값을 한 단계씩 보는 디버거"라면, 움직이는 그림은 '''보고만 있어도 흐름이 들어오는 10초짜리 만화'''다.
문서에서는 보통 `{def}`/`{analogy}` 다음, `[[sim:]]` 앞에 둔다 — 먼저 그림으로 감을 잡고, 그다음 시뮬레이터로 값을 확인하는 순서.

### 파일 형식 (참조 구현: `src/anims/_reference_ctx_switch.js.txt` — 운체위키의 컨텍스트 스위치. 반드시 읽고 같은 구조로)
```js
window.ANIMS = window.ANIMS || {};
ANIMS["csma_cd_abort"] = {              // 이름 == 파일명(csma_cd_abort.js). 영문 소문자+밑줄
  title: "CSMA/CD — 충돌을 감지하고 중단하는 10초",
  desc: "한 줄 설명. 인라인 위키 문법([[링크]], '''굵게''') 허용",
  duration: 10,                         // 초. 엔진이 0→duration 을 반복 재생
  build: function () { return '<svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg">…</svg>'; }
};
```
(위 예시 이름은 템플릿 과목의 것이다. 구조만 따르고, 이 과목의 이름은 아래 목록의 것을 쓴다.)
- `build()` 는 '''순수 문자열'''만 돌려준다. DOM 접근 금지 (`node src/test_anims.js` 가 document 없이 실행한다).
- 시간축은 '''SMIL''' (`<animate>`, `<animateTransform>`, `<animateMotion>`, `<set>`) 로만 만든다. CSS animation·JS 타이머 금지 — 엔진이 `svg.setCurrentTime(t)` 로 시간을 직접 움직이므로 SMIL 만 스크러버/배속/정지에 반응한다.
- 모든 애니메이션 요소는 `begin + dur ≤ duration`. `repeatCount="indefinite"` 를 쓰려면 `dur` 을 반드시 지정. `fill="freeze"` 로 마지막 상태를 유지.
- "t초~t'초에만 보이기"는 `opacity` 를 `values="0;0;1;1;0;0" keyTimes="0;a;a+0.02;b;b+0.02;1" dur="D s"` 로 (참조 구현의 `show()` 헬퍼). keyTimes 는 0 에서 시작해 1 로 끝나고 단조증가.
- `viewBox="0 0 760 H"` (H 는 260~380). `<svg>` 에 고정 `width`/`height` 쓰지 말 것 — CSS 가 100% 폭으로 맞춘다.
- 텍스트 안의 `<`, `>`, `&` 는 `&lt;` `&gt;` `&amp;` 로. (`a < b^d` → `a &lt; b^d`, `T(n) <= Cn` → `T(n) &lt;= Cn`)
- `<marker id>` 등 id 는 anim 이름을 접두어로 (`ms_arrow`) — 한 문서에 그림이 여럿 실린다.
- 크기 60KB 이하. 글자 크기 11~15px, 한국어 산문 + 영어 용어 (§4-1 그대로).
- 색 (이 과목용 팔레트 — 템플릿 규약의 역할만 바꿈): 배열 칸 기본 `#1d65b3`(연한 `#dbe8f7`), 정렬 완료·invariant 가 성립하는 구간·정답 `#2e9e4f`(`#dff3e4`), pivot·현재 원소(cur_value)·현재 자리 `#e09a40`(`#fdeec2`), 재귀 트리 노드·자료구조 틀·버킷 `#3b2f4a`(`#efe9f6`), 충돌·반례·worst-case·적(adversary) `#d6465f`, 보조 글씨·버려진 쪽 `#777`. 그래프 곡선: $T(n)$ `#1d65b3`, $c \cdot g(n)$ `#d6465f`, 보조선 `#777`.
- 구성 규칙: 맨 위 한 줄 '''단계 자막'''(지금 무슨 일이 일어나는지, 시간대별로 바뀜) → 가운데 그림 → 맨 아래 한 줄 '''요점'''. 자막 문장은 문서 본문의 표현과 일치시킬 것 (시험 답안에 그대로 쓸 수 있게).
- 시간 설계: 첫 1~2초는 초기 상태를 보여주고, 각 단계 1.5초 내외, 마지막 1.5초는 결과 상태 유지. 8~14초.
- 곡선(그래프)은 `<path d="M …">` 로 점을 20~40개 찍어 그린다. 계산은 build() 안에서 JS 로 해도 된다(순수 함수). 배열 값은 §6 표의 슬라이드 예제 값을 그대로 쓴다.

### 검증 (작성자가 반드시)
```sh
node src/test_anims.js                  # 계약 검사 (태그 균형, viewBox, SMIL 유무, begin+dur ≤ duration, 이스케이프)
python3 build.py                        # index.html 재생성 + 문서에서 안 쓰는 anim 경고
./shot.sh <이름> <초> [출력.png]         # headless Chrome 으로 t초에 멈춘 화면 캡처 → Read 로 열어 눈으로 확인
```
캡처는 최소 3개 시각(초반·중반·끝)에서 찍어 '''글자 겹침·잘림·화살표 방향·색 대비'''를 확인하고 고친 뒤에 끝낸다.
문서에 넣을 때는 `[[anim:이름|캡션]]` 한 줄, 캡션에는 "무엇을 보고 나서 무엇을 하라"를 쓴다.

### 목록 (이름 → 문서)
| 이름 | 내용 | 문서 |
|---|---|---|
| two_questions | 알고리즘 상자 하나에 두 질문 카드가 차례로: ① "Does it work?" → 증명 도구(loop invariant / recursion invariant / 귀납법) 가 붙음 ② "Is it fast?" → 도구(asymptotic analysis / 점화식 / expected running time) 가 붙음. 마지막에 L1~L7 알고리즘 이름이 두 칸에 채워짐 | `main`, `읽는 순서`, `두 가지 질문`, `L1 Algorithmic Analysis I` |
| insertion_card | 카드 놀이 비유: 왼손(정렬된 [4])에 카드 3,1,5,2 를 하나씩 집어 올바른 자리에 끼움. 큰 카드가 오른쪽으로 한 칸씩 밀리는 모습 (슬라이드 [4,3,1,5,2] → [1,2,3,4,5]) | `insertion sort`, `L1 Algorithmic Analysis I`, `삽입 한 번의 성질` |
| loop_invariant_flow | 3단 흐름: Initialization(A[:1] 정렬, 초록 1칸) → Maintenance(초록 구간이 1칸씩 늘며 "invariant 유지" 체크) → Termination(전체 초록 = 정렬 완료). 옆에 귀납법 4요소 라벨이 대응되어 켜짐 | `loop invariant`, `귀납법 4요소`, `Initialization/Maintenance/Termination`, `귀납법` |
| bigo_graph | 좌표평면에 $T(n)$(요동치는 곡선)과 $c \cdot g(n)$ 이 그려지고, n₀ 세로선이 오른쪽으로 이동하다 멈춤 → 그 이후 구간이 초록으로 칠해지며 "∀ n ≥ n₀, T(n) ≤ c·g(n)". 이어서 부등호가 뒤집혀 Big-Ω, 둘 다 → Big-Θ(샌드위치) | `Big-O`, `Big-Ω`, `Big-Θ`, `c와 n₀`, `L2 Algorithmic Analysis II` |
| divide_conquer_flow | Big 문제 상자가 Divide(둘로 쪼개짐 ×2 → ×4), Conquer(가장 작은 상자들이 풀림 ✓), Combine(아래서부터 합쳐져 올라옴) 3막 | `divide and conquer`, `L3 Divide and Conquer I`, `incremental approach와 parallel approach` |
| mergesort_split_merge | [8,4,1,5,3,2,6,7] 이 내려가며 1칸까지 쪼개지고(Recurse!), 올라오며 [4,8],[1,5],[2,3],[6,7] → [1,4,5,8],[2,3,6,7] → [1..8] 로 merge. 오른쪽에 깊이 = log₂8 = 3 | `mergesort`, `merge`, `recursion invariant` |
| recursion_tree_levels | T(n)=2T(n/2)+cn 재귀 트리가 한 레벨씩 자라고, 각 레벨 옆에 합 "cn" 이 채워짐 → 레벨 수 log₂n → 총합 cn log n + cn | `recursion tree method`, `iteration method`, `T(n)`, `점화식` |
| master_struggle | 줄다리기 3판: a > bᵈ (가지치기 승, 리프 쪽 막대가 굵어짐, bushy) / a = bᵈ (무승부, 레벨 막대가 모두 같음) / a < bᵈ (일의 크기 승, 루트 막대가 가장 굵음, tall and skinny). 예: 4T(n/2)+n, 2T(n/2)+n, T(n/2)+n | `master method 세 케이스`, `eternal struggle`, `bushy tree와 tall and skinny tree`, `master method` |
| pivot_partition | [1,64,9,49,16,4,0,25,36,81] 에서 피벗 36 이 주황으로 뽑히고 원소들이 좌(작음)·우(큼)로 흩어짐 → k=3 이라 오른쪽은 회색으로 버려짐 → 피벗 1 → 오른쪽으로 가며 k 가 3→1 로 바뀜 → 피벗 9, 답 | `select`, `pivot`, `partition_about_pivot`, `한쪽만 재귀`, `k-len(left)-1 보정` |
| mom_grid | 23개 원소가 5개씩 5열로 서고, 각 열이 세로 정렬되어 sub-median(가운데)에 동그라미 → 열들이 sub-median 순으로 가로 정렬 → 가운데 15 에 별 → "15 보다 확실히 작은" 왼쪽 위 영역 음영(3n/10) | `median of medians`, `3n/10 논증`, `sub-median`, `5개씩 그룹` |
| decision_tree_leaves | 원소 3개(a,b,c)의 비교 트리: 루트 "a ≤ b?" 에서 YES/NO 로 갈라져 3! = 6 개 리프(순열)가 생김 → 가장 긴 경로가 빨갛게 → "리프 ≥ n! 이면 깊이 ≥ log₂(n!) = Ω(n log n)" | `decision tree`, `Ω(n log n) 하한`, `log(n!)`, `리프와 깊이`, `comparison-based sorting` |
| counting_sort_flow | A=[0,0,3,1,1,3,1,0] 의 원소가 하나씩 counts[값] 칸으로 떨어져 막대가 3,3,0,2 로 자람 → counts 를 왼쪽부터 풀어 result [0,0,0,1,1,1,3,3] | `counting sort`, `counts 배열`, `Θ(n+k)` |
| radix_lsd | [31,5,210,14,95,477,555,125] 를 3자리로(031, 005 …) 두고 일의 자리 → 십의 자리 → 백의 자리 순으로 버킷 0–9 에 떨어졌다 모임. 현재 자리 숫자 주황 강조 | `radix sort`, `least-significant digit`, `make_pairs` |
| stable_sort | [1ᵃ, 3, 2, 1ᵇ] 에서 안정 정렬은 1ᵃ, 1ᵇ 순서 유지 / 불안정 정렬은 뒤바뀔 수 있음 → radix sort 두 번째 라운드에서 순서가 깨지면 결과가 틀리는 장면 | `stable sort`, `radix sort`, `bucket sort` |
| expected_vs_worst | 두 장면: Scenario 1 — 적(빨강)이 입력을 고르고, 내가 주사위를 굴림 → 수행 시간 분포 막대(기댓값 선) / Scenario 2 — 적이 입력 + 주사위 눈까지 고정 → 항상 최악 한 값(worst-case) | `두 시나리오`, `adversary`, `expected running time`, `randomized worst-case`, `L6 Randomized Algorithms I` |
| quicksort_random_pivot | [0,6,8,11,1,10,2,7,3,9,4,5] 에서 6 과 10 사이 값 {6,7,8,9,10} 이 강조 → 7 이 먼저 피벗으로 뽑히면 6 과 10 이 갈라져 영원히 비교 안 됨 / 6 이나 10 이 먼저면 비교됨 → P = 2/(10−6+1) = 2/5 | `randomized quicksort`, `X_{a,b}`, `P(X_{a,b}=1)`, `비교 횟수 세기` |
| harmonic_sum | 폭 1 막대 높이 1, 1/2, 1/3, … 1/n 이 차례로 서고, 그 위에 곡선 1/x 가 겹쳐 넓이 ≈ ln n → "$\sum 1/c \approx \ln n$ ⇒ 2n·ln n = O(n log n)" | `조화급수`, `quicksort 기대 비교 횟수 증명` |
| majority_random_pick | 절반 넘게 초록(majority)인 배열에서 무작위 화살이 떨어짐: 빨강(실패) → 다시, 초록(성공) → count 로 확인 → 반환. 옆에 1/2 + 1/4 + … = 2 누적 막대 | `랜덤 majority`, `majority element`, `기하분포`, `등비급수` |
| hash_pigeonhole | 거대한 universe U(M 개 점)를 n 개 버킷으로 보냄 → 어떤 버킷은 ≥ M/n 개 → 적이 그 버킷에서 n 개를 골라 입력 → 한 체인에 n 개가 매달려 search O(n) | `결정론적 해시 함수의 한계`, `비둘기집 원리`, `해싱 게임` |
| universal_hash_pick | 작은 H(쥐)에서 주사위로 a=2, b=1 을 뽑아 $h_{2,1}$ 생성 → U={0..4} 가 mod 5 원(충돌 없음, 전단사) → mod 3 버킷(여기서만 충돌) → 요점 "충돌 확률 ≤ 1/n, 저장 O(log M) 비트" | `universal hash family`, `h_{a,b}`, `hash family`, `소수 p`, `L7 Randomized Algorithms II` |
| close_pair_buckets | HW2 2번 (c), 12초: 수직선 위 A=[10,5,15,25,20,26,5000,500](500·5000 은 ≈ 뒤 압축), T=2 → 폭 T 격자(index 0–13, 250, 2500)로 점이 떨어짐 → 같은 버킷 개수 모두 1 (비둘기집: 같은 칸이면 거리 ≤ T−1) → 주황 괄호가 이웃 버킷 쌍 2,5,7,10,12 를 훑다 12·13 에서 25·26 빨강, "26 − 25 = 1 ≤ 2 → True" → O(n). (id 를 쓰는 요소 없음; 추가 시 접두어 `cpb_`) | `HW2 복기`, `bucket sort`, `비둘기집 원리` |
| hb_shift_only | HW2 5번, 12초: 13 칸 위에 b = 0 의 키 {0,13,26}→칸 0, {1,14,27}→칸 7, 2→1, 5→9 → b 다이얼 0→1→2→3 에 모든 키가 한 칸씩 같이 밀림(초록 괄호 "간격 7(x−y) 불변") → 두 스택이 빨강 "P = 1 > 1/13 → universal 아님" → 대비 패널: $h_{a,b}$ (예시 p = 31, b = 0) 에서 a = 1 → 5 로 바꾸면 0,13,26 이 흩어짐 → 요점 "더해지는 무작위(b)는 소거, 무작위는 차에 곱해지는 자리(a)에" | `HW2 복기` |
| toad_three_algorithms | HW2 3번, 14초: 세 레인(Alg 1/2/3)에 toad 8 마리(tricky 3,6 + 0) → Alg 1 화살이 3 ✗, 6 ✗, 4 ✓ return, 옆에 "기대 시도 1/p < 2 → Θ(1)" 과 점선 "…? worst ∞" → Alg 2 카운터 1/100…100/100 ✗ 뒤 toad 0 으로 점프 "return toad 0 — 확인 안 함 → Monte Carlo" → Alg 3 toad 들이 섞인 순서로 슬라이드(shuffle O(n) 막대) 후 포인터가 첫 초록에서 return "expected Θ(n)" → 끝에 3 행 표(LV/MC · expected · worst · P) + 요점 "틀린 답을 낼 수 있나?" | `HW2 복기` |
| collinear_random_pair | HW2 4번, 13초: 왼쪽 2D 평면에 점 8개(정답 직선 위 4개는 점선 고리) → 시도 1 다트 P1,P3 빨간 점선 "직선 위 점 수 = 3 ≠ 4 ✗" → 시도 2 P0,P3 "2 ≠ 4 ✗" → 시도 3 P2,P6 초록 y = 2x, 4 점 초록 "4 = n/k → return ✓"; 오른쪽 패널에 시도 기록 + "q = (n/k)(n/k−1)/(n(n−1)) ≈ 1/k²" → "기대 시도 1/q ≈ k² (기하분포)" → "시도당 O(n) → expected O(k²n) = O(n)" → "worst ∞ → Las Vegas"; 요점 "무작위 후보 → O(n) 확인 → 통과하면 반환 — 랜덤 majority 와 같은 틀" | `HW2 복기` |
| bst_skew_vs_balanced | 10초 두 화면: 왼쪽은 2,3,4,5,6,7,8 을 순서대로 삽입 → 오른쪽으로만 자라는 사슬(depth 7, SEARCH 8 이 7칸), 오른쪽은 5,3,7,2,4,8,1 삽입 → height 3 트리(SEARCH 8 이 2칸). 아래 요점 "모든 연산 = O(height) → 균형이 전부" (p.24–25) | `편향 트리`, `O(height)`, `height`, `L8 Tree Algorithms` |
| rotation_yoink | p.28 그대로 12초: X(Y(A,B),C) 에서 손이 Y 를 YOINK → 잠시 "That's not binary!!"(Y 의 자식 3개) → B 가 X 의 왼쪽으로 떨어져 Y(A, X(B,C)). 아래 요점 "BST property 유지, 시간 O(1) — 포인터 3개만 바뀜". 이어서 p.29 의 3→5 회전 예(숫자 트리)를 2초 | `rotation`, `self-balancing BST`, `red-black tree`, `L8 Tree Algorithms` |
| rb_height_padding | p.36–37 12초: black 노드만으로 된 균형 트리(b(root)=3) 위에 한 경로에만 red 노드가 끼어들어 길이가 두 배(6)까지 늘어남 → 그 이상은 "red 의 자식은 black" 에 걸려 멈춤 → 수식 n ≥ 2^{b} − 1 ≥ 2^{height/2} − 1 ⇒ height ≤ 2 log(n+1) 이 한 줄씩 켜짐 | `height ≤ 2 log(n+1) 증명`, `black height b(x)`, `red-black 규칙 5가지`, `L8 Tree Algorithms` |
| rb_insert_cases | p.41→47→54 14초 세 장면: 0 을 red 로 삽입 → ① 부모 black 이면 끝 ② 부모 red·uncle red → 부모·uncle black, 조부모 red 로 '색 뒤집기', 조부모로 올라가 반복 ③ 부모 red·uncle black → YOINK(rotation) + 색 교환. 각 장면 끝에 규칙 5가지 체크표가 전부 초록 | `RB 삽입 세 경우`, `recolor`, `rb_insert`, `uncle` |

(총 28 개.)

---

## 8. 기말 범위 추가 (2026-11-02) — L9 · L10 · L11 · L12(예습)

중간고사(10/15, L1–L8)가 끝나고 기말 범위가 L9 부터 시작됐다. 사용자는 **중간 이후 수업을 하나도 못 따라간 상태**이므로, L9–L11 메인 문서는 "처음 보는 사람이 이 문서 하나로 수업을 따라잡는다"를 기준으로 쓴다. L12 는 11/3(화) 수업 예정 — 슬라이드 기준 예습 문서(`{info}` 로 "수업 전 작성" 표시).
위 §1–§7 규칙이 모두 적용된다. 여기 적힌 키·sim·anim 이 §5–§7 목록의 연장이다.

### 8.1 슬라이드 (`_slides/`, `_text/`)
| 덱 | PDF (`_text/` 이름) | PNG 수 | 인쇄 p.N → PNG 번호 | 숨김 | 해설본 (OneDrive `…/컴퓨터알고리즘/기말고사/정리본/`) |
|---|---|---|---|---|---|
| L9 | `L9 _ Graph Algorithms I` | 114 | p.1–11 = 같음 · p.13–92 → PNG 12–91 (p−1) · p.95–117 → PNG 92–114 (p−3) | 12, 93, 94 | `L9_해설.md` |
| L10 | `L10 _ Graph Algorithms II` | 70 | p.1–8 = 같음 · p.10–71 → PNG 9–70 (p−1) | 9 | `L10_해설.md` |
| L11 | `L11 _ Graph Algorithms III` | 88 | p.1–57 = 같음 · p.59–89 → PNG 58–88 (p−1) | 58 | `L11_해설.md` |
| L12 | `L12 _ Dynamic Programming I` | 60 | p.1–38 = 같음 · p.41–62 → PNG 39–60 (p−2) | 39, 40 | `L12_해설.md` |
PNG 이름은 `L9-05.png`, `L10-05.png`, `L11-105` 없음(최대 88). 한 자리 페이지는 `L10-5.png` 복사본도 있다.

녹음본(OneDrive `…/컴퓨터알고리즘/기말고사/녹음본/`): `1020_17_컴알_L9_Graph1.txt`(L9 전반, 10/20 화) · `1022_18_컴알_L9_Graph1_후반.txt`(L9 후반, 10/22 목) · `1027_19_컴알_L10_SCC_L11_시작.txt`(10/27 화: L10 전체 + L11 p.1–22 Dijkstra 직관까지) · `1029_20_컴알_L11_ShortestPath.txt`(10/29 목). 10/27·10/29 는 faster-whisper 영어 전사라 용어가 깨져 있다. 슬라이드가 용어·수치의 권위, 녹음은 강조·공지의 권위. 실제 진도 범위는 `L10_해설.md`·`L11_해설.md` 의 🎙 절을 따를 것.
중간고사 결과: 64/125. 약점 Top(빈칸 의사코드 설계, Circle all 과잉 선택, 분석 템플릿 생략, 그림 위 규칙 적용) → 메인 문서 `{warn}` 에 그래프 판 함정으로 반영: $O(nm)$ vs $O(n+m)$, start vs finish time, BFS 는 weighted 최단경로를 주지 않음, Dijkstra 는 음수 간선 불가, DFS tree 는 유일하지 않음.

### 8.2 문서 키 (정렬 접두 L9 `90_–`, L10 `A0_–`, L11 `B0_–`, L12 `C0_–`)
#### 9강 L9 Graph Algorithms I (`9강 Graph I`) [90_–]
**메인**: `L9 Graph Algorithms I`
**사전**: `graph` · `vertex와 edge` · `n과 m (그래프)` · `degree` · `in-degree와 out-degree` · `directed graph` · `undirected graph` · `adjacency matrix` · `adjacency list` · `matrix vs list 비교표` · `DFS` · `DFS 세 가지 색` · `start time과 finish time` · `DFS tree와 DFS forest` · `parenthesis theorem` · `connected component` · `O(n+m)` · `DAG` · `topological ordering` · `topological sort` · `tree traversal과 DFS` · `BFS` · `layer` · `무가중치 최단거리` · `bipartite graph` · `odd cycle`
#### 10강 L10 Graph Algorithms II (`10강 Graph II`) [A0_–]
**메인**: `L10 Graph Algorithms II`
**사전**: `strongly connected` · `strongly connected component` · `웹 그래프와 SCC` · `SCC graph` · `SCC graph는 DAG` · `G^T` · `SCC 알고리즘` · `sink SCC와 source SCC` · `SCC finish time 보조정리` · `SCC 알고리즘 정확성 증명` · `Kosaraju 알고리즘`
#### 11강 L11 Graph Algorithms III (`11강 Shortest Path`) [B0_–]
**메인**: `L11 Graph Algorithms III`
**사전**: `weighted graph` · `shortest path problem` · `d(s,v)` · `최단경로의 부분경로` · `single-source shortest path` · `Dijkstra` · `Dijkstra 줄과 중력 직관` · `d 값과 sure·not-sure` · `relaxation` · `Dijkstra 정확성 증명` · `Dijkstra 수행 시간` · `priority queue와 heap` · `Fibonacci heap` · `음수 간선 가중치` · `Bellman-Ford` · `d^(i) 배열` · `Bellman-Ford 정확성 증명` · `negative cycle` · `최단경로 알고리즘 비교표` · `OSPF와 RIP`
#### 12강 L12 Dynamic Programming I (`12강 DP I`) [C0_–]
**메인**: `L12 Dynamic Programming I`
**사전**: `dynamic programming` · `optimal substructure` · `overlapping subproblems` · `Fibonacci 수 계산` · `bottom-up` · `top-down과 memoization` · `Bellman-Ford는 DP` · `all-pairs shortest path` · `Floyd-Warshall` · `D^(k)(u,v)` · `simple path` · `longest simple path`

키별 메모:
* `n과 m (그래프)` = |V|, |E|. L7 의 `M과 n`(universe 크기·키 수)과 다르다는 것을 첫 줄에.
* `O(n+m)` 문서의 핵심 문장(교수): "each vertex is visited once, each edge is looked at ≤ 2 times (undirected)". $O(nm)$ 이 함정이라는 `{warn}`.
* `start time과 finish time`: **슬라이드 규약은 시각 0 부터**(CLRS 는 1부터) — `{info}` 로.
* `topological ordering` = 순서(정의), `topological sort` = 그것을 구하는 알고리즘(DFS finish time 내림차순). 교수: start time 순은 반례가 있다.
* `SCC finish time 보조정리` = L10 p.58–63 의 "SCC DAG 에서 A→B 이면 A.finish > B.finish"(Case 1 A 먼저 도달 / Case 2 B 먼저 도달) + Corollary 1(reversed graph). `SCC 알고리즘` = DFS 로 finish time → 간선 뒤집기 → finish 내림차순으로 $G^T$ 에서 DFS → 각 tree = SCC. `Kosaraju 알고리즘` 은 이 알고리즘의 고전 이름(슬라이드엔 없음, `{info}`).
* `d(s,v)` = 진짜 최단거리(수학적 값), `d[v]` = 알고리즘이 들고 있는 추정치. 둘을 구분하는 것이 Dijkstra 증명의 전부다 — 두 문서가 서로 링크.
* `Dijkstra 수행 시간`: array $O(n^2)$, RB tree $O((n+m)\log n)$, Fibonacci heap $O(n\log n + m)$ (L11 p.54–60, 슬라이드 수치 확인).
* `d^(i) 배열` = "최대 i 개 간선을 쓰는 경로 중 최단 비용". Bellman-Ford 는 n−1 라운드, $O(nm)$. n 번째 라운드에서 값이 바뀌면 `negative cycle`.
* `D^(k)(u,v)` = 중간 정점이 {1..k} 안에 있는 u→v 최단 비용. 점화식 $D^{(k)}[u,v]=\min\{D^{(k-1)}[u,v],\ D^{(k-1)}[u,k]+D^{(k-1)}[k,v]\}$. Floyd-Warshall $O(n^3)$.

### 8.3 시뮬레이터 (§6 엔진 API 그대로; 기대값은 작성자가 슬라이드 그래프로 Python 검산해서 파일 머리 주석에 적을 것)
| 이름 | 내용 | 문서 |
|---|---|---|
| dfs_trace | L9 슬라이드 DFS 예제 그래프(인접 리스트 순서 슬라이드 그대로): 정점 색(white/gray/black), 재귀 스택, start/finish 시각(0 부터). 옵션 = L9 예제 / topo sort 예제(L9 DAG; 끝에 finish 내림차순 리스트) | `DFS`, `start time과 finish time`, `topological sort`, `L9 Graph Algorithms I` |
| bfs_layers | L9 BFS 예제: 큐 대신 layer $L_0, L_1, …$ 리스트, parent, 옵션 = 예제 / bipartite 판별(같은 layer 내 edge 발견 시 "odd cycle ⇒ not bipartite") | `BFS`, `layer`, `bipartite graph`, `L9 Graph Algorithms I` |
| scc_two_pass | L10 p.12–47 예제 그래프: 1차 DFS finish 시각 → 간선 뒤집기 → finish 내림차순으로 2차 DFS, 찾은 SCC 를 색칠 | `SCC 알고리즘`, `L10 Graph Algorithms II` |
| kosaraju_stack | SCC 알고리즘 문서의 파이썬 scc(G) 를 한 줄씩: order 스택 쌓기 → GT 만들기 → reversed(order) 로 pop 하며 dfs2. 그래프 = CLRS 22.9 / 작은 예, 실행 = 정상 / 버그①(2차를 G 에서) / 버그②(오름차순). 기대값: CLRS 정상 comps = [a,e,b],[c,d],[g,f],[h]; 버그①·② = 한 덩어리 | `Kosaraju 알고리즘`, `SCC 알고리즘` |
| dijkstra_trace | L11 p.24–37 의 Gates/Dormitory/E3/… 그래프: d[v] 표, sure/not-sure, 매 단계 최소 not-sure 선택과 이웃 갱신 | `Dijkstra`, `L11 Graph Algorithms III` |
| bellman_ford_table | L11 p.70–75 / L12 p.9–13 표: $d^{(0)}…d^{(n-1)}$ 행을 한 칸씩 채움. 옵션 = 음수 간선 없음 / 음수 간선 있음(p.80–82) / negative cycle(n 번째 라운드에서 변화) | `Bellman-Ford`, `d^(i) 배열`, `negative cycle`, `L11 Graph Algorithms III` |
| fib_memo | Fibonacci(8): 옵션 = 순수 재귀(호출 수 카운트) / top-down memo(F 배열 채워지는 순서) / bottom-up | `Fibonacci 수 계산`, `top-down과 memoization`, `L12 Dynamic Programming I` |
| floyd_warshall_table | L12 Floyd-Warshall 예제(슬라이드에 수치 그래프가 없으면 4정점 작은 그래프를 만들고 명시): k=0..n 마다 D 행렬, 바뀐 칸 강조 | `Floyd-Warshall`, `D^(k)(u,v)`, `L12 Dynamic Programming I` |

### 8.4 움직이는 그림 (§7 규약 그대로)
| 이름 | 내용 | 문서 |
|---|---|---|
| dfs_three_colors | L9 p.24–38 미로 예제 그대로: 7 정점 그래프에서 탐험가가 s→a→b→c→d 로 들어가며 주황, 막히면 초록(d, e, c, b, a, f, s 순), 빨간 실 = 현재 경로, 오른쪽에 call stack·finish 순서 (19초) | `DFS 세 가지 색` |
| dfs_parenthesis | DFS 가 내려가며 정점에 "(" start, 올라오며 ")" finish 가 찍히고, 아래 시간축에 괄호가 중첩된 구간으로 그려짐 → "중첩 or 분리, 엇갈림 없음" | `parenthesis theorem`, `DFS` |
| bfs_wave | 시작점에서 물결처럼 $L_1, L_2, L_3$ 가 퍼짐 → 같은 layer 안 edge 가 빨갛게 → "odd cycle" | `BFS`, `bipartite graph` |
| topo_finish_order | DAG 위 DFS 가 끝나는 정점을 리스트 앞에 차례로 끼워 넣음 → 완성 리스트가 왼→오 모든 화살표 방향과 일치 | `topological sort`, `DAG` |
| scc_reverse_edges | SCC DAG(덩어리 4개) → 간선이 뒤집히며 sink 가 source 로 → finish 가 가장 큰 덩어리에서 2차 DFS 가 시작해 그 덩어리에 갇힘 → 다음 덩어리 | `SCC 알고리즘`, `G^T`, `L10 Graph Algorithms II` |
| kosaraju_stack_pop | CLRS 22.9: 1차 DFS 에서 finish 순으로 스택에 push → 간선 뒤집기 → 스택 맨 위부터 pop 하며 G^T DFS, SCC 4개 색칠 (20초) | `Kosaraju 알고리즘` |
| dijkstra_yoink | 줄로 이어진 공(정점)을 Gates 에서 들어 올리면 가까운 것부터 땅에서 떨어짐(sure) — 팽팽한 줄 = 최단경로 트리 | `Dijkstra 줄과 중력 직관`, `Dijkstra` |
| bellman_ford_rounds | 라운드 i 마다 "간선 i 개까지 쓰는 경로"가 퍼져 나가며 d 값이 줄어듦 → n−1 라운드 후 고정, negative cycle 은 계속 줄어듦 | `Bellman-Ford`, `negative cycle` |
| fib_tree_repeat | Fib(8) 재귀 트리가 자라며 같은 부분문제(Fib(5), Fib(4)…)가 같은 색으로 여러 번 → memo 를 켜면 가지가 잘려 사슬이 됨 | `overlapping subproblems`, `top-down과 memoization` |
| floyd_k_layers | 정점 k 를 "중간 경유지 허용"에 하나씩 추가할 때 u→v 경로가 k 를 거치는 쪽으로 바뀌는 순간(Case 2) | `Floyd-Warshall`, `D^(k)(u,v)` |

## 9. L13 · L14 추가 + 문체 정리 (2026-11-10)

### 9.1 슬라이드
| 덱 | PDF (`_text/` 이름) | PNG 수 | 인쇄 p.N → PNG 번호 | 숨김 | 해설본 |
|---|---|---|---|---|---|
| L13 | `L13 _ Dynamic Programming II` | 113 | **슬라이드에 번호가 인쇄돼 있지 않다** → 문서의 p.N = PDF 페이지 = PNG 번호 | 확인 불가(번호 없음) | `L13_해설.md` |
| L14 | `L14 _ Greedy Algorithms I` | 98 | 전부 같음 (p.1–98) | 없음 | `L14_해설.md` |
PNG 는 `L13-05.png`, `L13-105.png`, 한 자리는 `L13-5.png` 도 있다. `_slides` 는 `pdftoppm -scale-to-x 900 -scale-to-y 675` 로 다시 만든 것(2026-11-10, 3자리 패딩은 2자리로 바꿈).

녹음: L13(11/5 목 수업 추정)·L14(11/10 화~) 녹음은 아직 없다. 두 메인 문서 맨 위에 `{info}` 로 "슬라이드 기준 작성, 녹음 들어오면 🎙 반영" 을 짧게 적는다. `{exam}` 에서 교수 강조가 아닌 추론은 "(예상)" 을 붙인다.
L12 는 11/3 녹음(`1103_21_컴알_L12_DP.txt`)이 있고, 정리는 OneDrive `…/기말고사/정리본/L12_해설.md` 의 `🎙 실제 수업 기록` 절에 있다 → L12 메인에 반영하고 "수업 전 작성" 안내는 지운다.

### 9.2 문서 키
#### 13강 L13 Dynamic Programming II (`13강 DP II`) [D0_–]
**메인**: `L13 Dynamic Programming II`
**사전**: `DP 레시피 4단계` · `longest common subsequence` · `subsequence와 prefix` · `C(i,j) (LCS)` · `LCS 역추적` · `knapsack problem` · `unbounded knapsack` · `0/1 knapsack` · `K(x) (unbounded)` · `K(x,j) (0/1)` · `pseudo-polynomial` · `independent set` · `트리의 maximal independent set` · `A(u)와 B(u)` · `DP 예제 비교표`
#### 14강 L14 Greedy Algorithms I (`14강 Greedy I`) [F0_–]
**메인**: `L14 Greedy Algorithms I`
**사전**: `greedy algorithm` · `greedy가 실패하는 knapsack` · `activity selection` · `A(i) (activity selection)` · `activity selection 정확성 증명` · `greedy 증명 전략` · `sub-problem graph 비교` · `job scheduling` · `cost/time 비율` · `Huffman coding` · `prefix-free code` · `코드 트리의 cost` · `Huffman 정확성 증명`

키 메모:
* 슬라이드는 "maximal independent set" 이라 쓰지만 뜻은 **가중치 합이 최대인** independent set(maximum-weight). `{warn}` 으로 한 줄.
* `C(i,j) (LCS)` 의 C 는 L12 의 무엇과도 다르다. `K(x) (unbounded)` 는 1차원, `K(x,j) (0/1)` 는 2차원 — 왜 0/1 은 "어떤 item 을 썼는지" 를 j 로 기억해야 하는지(p.63, p.92)가 두 문서의 핵심.
* `pseudo-polynomial`: $O(nW)$ 는 W 의 **값**에 비례, 입력 길이(비트 수 log W)에는 지수. 다항 시간 knapsack 은 open problem (P vs NP, p.46).
* `A(i) (activity selection)` 는 L13 의 `A(u)와 B(u)` 와 이름만 같다. 첫 줄에 구분.
* `greedy 증명 전략` = "매 선택이 최적해를 배제하지 않는다(never rule out an optimal solution)" 를 귀납법 4요소로(L14 p.33–37, p.54, p.86).
* L14 의 키·비유는 L12·L13 의 DP 문서와 서로 링크(Greedy 는 sub-problem 이 **하나**만 남는 DP, p.39–42).

### 9.3 시뮬레이터 · 움직이는 그림 (§6 · §7 규약 그대로)
sim: `lcs_table`(X=ACGGA, Y=ACTG: 표 채우기 → 역추적, 답 길이 3 "ACG") · `knapsack_unbounded`(p.50–57 예제) · `knapsack_01`(p.73–89 예제) · `activity_selection`(finish time 순 greedy) · `huffman_build`(A45 B13 C12 D16 E9 F5 → 기대 길이 2.24)
anim: `mis_tree_dp`(트리 bottom-up 으로 A[u]·B[u] 채우기) · `subproblem_graph_shapes`(D&C 트리 / DP DAG / greedy 사슬, L14 p.39–42) · `huffman_merge`(가장 작은 두 개를 합치는 장면) · `job_swap`(두 job 순서 맞바꾸기, $w/y \le z/x$, L14 p.50)

#### 9.3a sim 기대값
검산: `python3 src/sims/_check_L13_L14.py > src/sims/_check_L13_L14.txt`. 각 sim 파일 머리 주석에도 같은 값이 있다.

| 이름 | 옵션 | 기대 최종값 | 출처 |
|---|---|---|---|
| lcs_table | `ex=slide` X=ACGGA, Y=ACTG | C[5,4] = 3, LCS "ACG". 표 행 = [0,1,1,1,1] [0,1,2,2,2] [0,1,2,2,3] [0,1,2,2,3] [0,1,2,2,3]. 역추적 (5,4)위 → (4,4)대각 G → (3,3)위 → (2,3)왼 → (2,2)대각 C → (1,1)대각 A | L13 p.18, p.23–30 |
| lcs_table | `ex=clrs` X=ABCBDAB, Y=BDCABA | C[7,6] = 4, LCS "BCBA" (같은 값이면 위 우선) | CLRS 15.4 (슬라이드 밖) |
| knapsack_unbounded | `ex=slide` 거북이 w1 v1 · 전구 w2 v4 · 수박 w3 v6, W=4 | K = [0,1,4,6,8], ITEMS[4] = {전구, 전구}. K[4] 는 7(ITEMS[3]+거북이) → 8(ITEMS[2]+전구) | L13 p.49–57 |
| knapsack_unbounded | `ex=p36` w 6,2,4,3,11 · v 20,8,14,13,35, W=10 | K[10] = 42, ITEMS[10] = {item4, item4, item2, item2} (무게 10) | L13 p.36–37 |
| knapsack_01 | `ex=slide` 같은 3 item, W=3 | 행 j=1 [0,1,1,1], j=2 [0,1,4,5], j=3 [0,1,4,6] → K[3,3] = 6, 고른 item {수박} | L13 p.72–89 |
| knapsack_01 | `ex=p36` | K[10,5] = 35, 고른 item {2,3,4}, 무게 9 | L13 p.36–37 |
| activity_selection | (옵션 없음) 그림에서 읽은 시간 a1[2,6) a2[0,5) a3[13,18) a4[8,13) a5[6,12) a6[15,22) a7[19,23) | 선택 a2 → a5 → a3 → a7 (4개), 버림 a1·a4·a6 | L14 p.10–17 |
| huffman_build | `lr=p76` (p.76 그림 좌우) | 합침 14, 25, 30, 55, 100. A=0, B=100, C=101, D=110, E=1110, F=1111, 기대 길이 2.24 | L14 p.71–76 |
| huffman_build | `lr=p77` (Z.left = 작은 X) | 합침 순서 같음. A=0, C=100, B=101, F=1100, E=1101, D=111, 기대 길이 2.24 | L14 p.77 |

**링크 키에 `]` 금지** (렌더러 정규식이 깨짐) → 위 다섯 키는 소괄호로 쓴다. 본문 수식은 $C[i,j]$ 그대로.

### 9.4 문체 규칙 (기말 문서 전체 — 사용자 요청 "AI 문체 빼고 읽기 쉽게")
사용자는 AI 특유의 문체를 싫어한다. 문서는 **조교가 칠판 옆에서 차근차근 설명하는 노트**처럼 쓴다.
하지 말 것:
1. 극적인 첫 문장·결론 문장: "X 의 질문은 하나다", "이게 전부다", "이게 핵심이다/열쇠다/요점이다", "거창한 이름", "먼저 10초 —", "놀랍게도", "바로 여기서", "한 문장으로 말하면".
2. "단순히 A 가 아니라 B 다", "A 도 B 도 아니다, C 다" 같은 대구. 운율을 위한 세 개짜리 나열.
3. em dash(—)로 문장 잇기. 한 문단에 `—` 가 2개 이상이면 문장을 나눈다. (제목·캡션의 `—` 는 괜찮다.)
4. 굵은 글씨 남발. 한 문단에 `'''…'''` 은 최대 1–2개(정의된 용어, 최종 결과). 교수 인용 영어 원문만 따옴표로.
5. 메타 발언: "아래에서 살펴보자", "정리하면", "다시 말해", "주목할 점은", "중요한 것은". 그냥 내용을 쓴다.
6. 수사 의문문 연발, 과장 형용사("엄청난", "아름다운", "마법 같은").
할 것:
1. 한 문장에 한 가지. 짧게. 어미는 "~다" 로 통일.
2. 순서: 슬라이드 그림 → 이 슬라이드가 하는 일 2–4문장 → 코드/표/계산 → 주의할 점.
3. 처음 나오는 기호는 바로 뜻을 적는다("$C[i,j]$ 는 X 의 앞 i 글자와 Y 의 앞 j 글자의 LCS 길이다").
4. 예제는 숫자를 끝까지 따라간다(한 줄 = 한 단계).
5. 그림을 많이: 메인 문서의 `== p.N ==` 절마다 슬라이드 캡처 1장 이상(그림·표·예제가 있는 슬라이드, 연속 애니메이션 슬라이드는 완성된 마지막 장). 사전 문서도 관련 그림 슬라이드가 있으면 1장.

#### 9.4a 번역투 고치기 (2026-11-10 사용자 2차 피드백)
문장을 짧게 자르기만 하면 딱딱한 번역투가 남는다. 사용자가 "말투가 어색하다" 고 짚은 예와 고친 예:
<pre>
전: Bellman-Ford algorithm 은 Dijkstra 와 같은 갱신 식(relaxation)을 쓰되, 정점을 똑똑하게 고르지 않고 "just update for all of the u's" — 모든 간선을 한 라운드에 다 relax 하는 일을 n−1 번 반복한다. 느리지만(O(nm)) 음수 간선 가중치 를 처리하고, 한 라운드 더 돌려 negative cycle 을 검출하며, weight 가 바뀌어도 계속 돌리면 변화가 퍼진다.
후: Bellman-Ford 는 Dijkstra 와 똑같은 갱신 식(relaxation)을 쓰는 최단경로 알고리즘이다. 차이는 갱신할 정점을 고르는 방식에 있다. Dijkstra 는 매번 가장 가까운 정점 하나를 골라서 그 이웃만 갱신한다. Bellman-Ford 는 고르지 않고 모든 간선을 한 번씩 다 갱신한다. (…) 매번 모든 간선을 다 보니까 시간은 O(nm) 이고, Dijkstra 보다 느리다. 대신 Dijkstra 가 못 하는 일을 할 수 있다.
* 음수 간선이 있어도 정답이 나온다.
* n−1 번 돌린 뒤 한 번 더 돌렸는데 값이 또 줄어들면, 그래프에 negative cycle 이 있다는 뜻이다.
</pre>
규칙:
1. 사람이 옆에서 말로 설명하듯 쓴다. 접속 표현으로 이유를 잇는다("그래서", "대신", "~니까", "왜냐하면", "즉").
2. 딱딱한 한자어 동사를 쉬운 말로: "처리한다" → "~가 있어도 된다/답이 나온다", "검출한다" → "찾아낸다/~라는 뜻이다", "수행한다" → "한다/돌린다", "변화가 퍼진다" → "바뀐 값이 반영된다", "다시 본다" → "~라는 것을 보인다".
3. "~되," "~하며," "~하고," 로 세 가지 이상을 한 문장에 늘어놓지 않는다. 세 개 이상이면 불릿.
4. 영어 인용은 문장 중간 괄호에 끼우지 말고 "슬라이드 표현으로는 "…" 다." 처럼 따로 문장으로.
5. 무엇을 하는지 → 왜 그런지 → 그래서 어떻게 되는지 순서. 결과만 나열하지 말고 이유를 한마디 붙인다.
6. 주어를 빼먹지 않는다("다른 점은 ~ 것이다" 대신 "Dijkstra 는 ~ 한다. Bellman-Ford 는 ~ 한다.").

## 10. 중간·기말 분리 (2026-11-12)
사용자 요청 "위키 중간/기말 세션 나누고 읽기 쉽게".
- 사이드바 맨 위에 **[기말 L9– · 중간 L1–L8 · 공통]** 탭. `build.py` 의 `nav_section()` 이 그룹 이름으로 정한다: `N강 …` 은 N ≤ 8 이면 중간, 9 이상이면 기말. `시험` 그룹(HW1·HW2·모의 v1 등)은 중간. 나머지(`안내`, `용어`)는 공통. **L15 이후 그룹도 `15강 …` 처럼 지으면 자동으로 기말 탭에 들어간다.**
- 그룹은 접혀 있고 현재 문서가 든 그룹만 펼쳐진다. 탭 선택과 펼친 그룹은 localStorage(`algo-nav-tab`, `algo-nav-open`)에 남는다. 강의 메인 문서(`L# …`)는 굵게 보인다.
- 대문·`읽는 순서`·`시험 정보` 는 `== 기말고사 범위 ==` → `== 중간고사 범위 ==` → `== 공통 ==` 순서의 h2 아래에 h3 로 내용을 둔다. 새 강의를 추가하면 대문 기말 표·진도 목록, `읽는 순서` 기말 단계, `시험 정보` 기말 진도표에 한 줄씩 넣고 `시뮬레이터·그림 색인` 을 다시 생성한다.

## 11. L15 Greedy Algorithms II — MST (2026-11-12)

### 11.1 슬라이드
| 덱 | PDF (`_text/L15.txt`, PyMuPDF 로 뽑음) | PNG 수 | 인쇄 p.N → PNG 번호 | 숨김 | 해설본 |
|---|---|---|---|---|---|
| L15 | `L15 _ Greedy Algorithms II` | 118 | p.1–68 → 같은 번호 · **p.71–118 → PNG = p−2** · p.120–121 → PNG = p−3 | **p.69, 70, 119** | `L15_해설.md` |
PNG 는 이 Windows PC 에서 PyMuPDF `Matrix(1.25,1.25)` (900×675) 로 만든 `L15-01.png` … `L15-118.png` (2자리 패딩, 100 이상은 3자리). 문서의 p.N 은 **인쇄 번호**, `[[img:]]` 는 PNG 번호 — 예: 인쇄 p.96 Kruskal 의사코드 = `L15-94.png`.

예제 그래프(p.4 이후 전부 같은 그래프, 무방향 9정점 14간선 — CLRS 그림 23.1 과 같은 모양, 이름만 다름):
A–B 4, A–H 8, B–C 8, B–H 11, C–D 7, C–I 2, C–F 4, D–E 9, D–F 14, E–F 10, H–I 7, I–G 6, H–G 1, G–F 2.
슬라이드의 MST(p.8, cost 37) = A–B 4, B–C 8, C–I 2, C–D 7, C–F 4, D–E 9, H–G 1, G–F 2. **A–H 8 이 아니라 B–C 8** 이 들어간다. Prim 은 A 에서 시작(p.27, p.50 의 새).

### 11.2 문서 키 — 15강 L15 Greedy Algorithms II (`15강 Greedy II`) [G0_–]
**메인**: `L15 Greedy Algorithms II`
**사전**: `minimum spanning tree` · `spanning tree` · `cut` · `cut이 S를 respect` · `light edge` · `MST 보조정리` · `Prim's algorithm` · `k(v)와 p(v) (Prim)` · `Prim 정확성 증명` · `Dijkstra vs Prim` · `Kruskal's algorithm` · `forest` · `union-find` · `inverse Ackermann function` · `Kruskal 정확성 증명` · `Prim vs Kruskal 비교표`

키 메모:
* `MST 보조정리`(p.16–24): "cut 이 S 를 respect 하고 S ⊆ 어떤 MST 이면, cut 을 건너는 light edge (u,v) 를 더해도 S ∪ {(u,v)} 를 포함하는 MST 가 있다". 증명은 **교환 논증**: (u,v) 를 T 에 넣으면 cycle → cycle 위 다른 crossing edge (x,y) → T' = T − (x,y) + (u,v), $w(u,v) \le w(x,y)$ 라 cost 안 늘어남. L14 의 "never rule out success" 레시피(→ [[greedy 증명 전략]])와 같은 틀이라고 문서에 연결.
* `Prim 정확성 증명`(p.38–43)과 `Kruskal 정확성 증명`(p.108–114)은 같은 귀납법 4요소(IH: t 번째 간선까지 안전). 다른 점은 쓰는 cut 하나: Prim 은 {visited, unvisited}, Kruskal 은 {T1, V − T1}. 슬라이드도 "This is exactly the same slide that we had for Prim's" (p.114).
* `Dijkstra vs Prim`(p.66–68, 71–72): 코드가 거의 같고 갱신 식만 다르다. Dijkstra $d[v] = \min(d[v], d[u] + w(u,v))$, Prim $k[v] = \min(k[v], w(u,v))$. p.68 의 S·U·T 세 정점 예가 차이를 보여 준다(그림을 Read 로 보고 숫자를 옮길 것). 수행 시간은 똑같다: RB tree $O(m\log n)$, Fibonacci heap $O(m + n\log n)$ amortized.
* `k(v)와 p(v) (Prim)`: 키에 `]` 금지라 소괄호. 본문은 $k[v]$, $p[v]$. L11 의 `d 값과 sure·not-sure` 와 짝.
* `union-find`(p.93–95): makeSet / find / union. Kruskal 수행 시간(p.106): 정렬 $O(m\log n)$(작은 정수면 radixSort 로 $O(m)$) + makeSet n 번 + find 2m 번 + union n−1 번. 각 연산은 amortized $O(\alpha(n))$ → `inverse Ackermann function`(우주의 원자 수보다 작은 n 이면 $\alpha(n) \le 4$).
* `Prim vs Kruskal 비교표`(p.117–118): tree 를 키움 vs forest 를 키움, dense 에는 Prim, sparse·작은 정수 가중치에는 Kruskal. 둘 다 "optimal substructure: cut 이 만드는 부분 그래프, safe choice = light edge".
* `forest` 는 L9 의 `DFS tree와 DFS forest` 와 다른 문서. 첫 줄에서 구분하고 서로 링크.

### 11.3 시뮬레이터 · 움직이는 그림 (§6 · §7 규약 그대로)
sim: `prim_trace` (p.49–65: 정점마다 k[x]·p[x] 표, unreached / active / reached, 매 단계 "가장 작은 key 를 활성화 → 이웃 k 갱신 → reached, (p[u],u) 를 MST 에 추가") · `kruskal_union_find` (p.74–84, p.97–105: 정렬된 간선 목록을 하나씩, find(u)≠find(v) 이면 추가·union, 같으면 cycle 이라 건너뜀; 집합들을 색으로)
anim: `mst_cut_swap` (보조정리 증명: cut, light edge (u,v), cycle, (x,y) 를 빼고 (u,v) 를 넣는 교환) · `prim_vs_kruskal_grow` (같은 그래프에서 Prim 은 한 덩어리 tree 가 자라고 Kruskal 은 여러 조각 forest 가 합쳐지는 장면을 나란히)

#### 11.3a sim 기대값
검산: `py -3.12 src/sims/_check_L15.py > src/sims/_check_L15.txt` (sim 작성자가 만든다). **동점 처리**(A–H 8 대 B–C 8, A–B 4 대 C–F 4, H–I 7 대 C–D 7)는 슬라이드 연속 장면(Prim p.28–35·53–65, Kruskal p.75–84·99–105)을 PNG 로 보고 **슬라이드가 고른 순서**를 그대로 따르고, 그 순서를 이 표와 파일 머리 주석에 적는다. 최종 MST 는 반드시 p.8 의 8개 간선, cost 37.

**동점 순서 (슬라이드 PNG 연속 장면을 픽셀 비교로 확인, 2026-11-12):**
* Prim(p.28–35 = PNG 28–35, p.52–65): A→B 다음 C(8, B 에서) 와 H(8, A 에서) 동점 → **C**. 그 뒤로는 동점 없음. sim 은 "key 같으면 이름 알파벳순" 으로 같은 결과.
* Kruskal(p.75–84 = PNG 73–82, p.98–105 = PNG 96–103): 2 는 C–I → G–F, 4 는 A–B → C–F, 7 은 C–D → H–I(버림), 8 은 **B–C → A–H(버림)**. p.80(PNG 78)은 I–G 6 을 칠했다가 "!!!!!" 로 cycle 을 보여 주고 버린다.
* sim 의 Prim 은 **unreached 이웃만** 갱신한다(CLRS 23.2). 슬라이드 코드대로 reached 이웃까지 min 하면 H 활성화 때 reached G 의 key 가 2→1, p[G] 가 F→H 로 바뀌어 기록이 깨진다.

| 이름 | 옵션 | 기대 최종값 | 출처 |
|---|---|---|---|
| prim_trace | (옵션 없음) s = A | reached 순서 A B C I F G H D E. MST 추가 순서 A–B 4, B–C 8, C–I 2, C–F 4, F–G 2, G–H 1, C–D 7, D–E 9 → **cost 37**. 최종 k = A0 B4 C8 D7 E9 F4 G2 H1 I2, p = B←A C←B D←C E←D F←C G←F H←G I←C. key 가 여러 번 준 정점: H 8→7→1, G 6→2, E 10→9 | L15 p.49–65 |
| kruskal_union_find | `stop=all` (p.96 코드) | 추가 H–G 1, C–I 2, G–F 2, A–B 4, C–F 4, C–D 7, B–C 8, D–E 9 → **cost 37**. 버림 I–G 6, H–I 7, A–H 8, E–F 10, B–H 11, D–F 14. 집합 {GH}→{CI}→{FGH}→{AB}→{CFGHI}→{CDFGHI}→{ABCDFGHI}→{ABCDEFGHI} | L15 p.74–105 |
| kruskal_union_find | `stop=early` (p.105 "Stop when we have one big tree") | 같은 8개 추가, D–E 9 뒤 멈춤(E–F·B–H·D–F 는 안 봄) | L15 p.105 |

anim: `mst_cut_swap`(16초, p.18–23 도식 u·x | y·a·v·b, S = u–x·y–a·v–b, T 에 x–y·a–b 추가, cycle u–x–y–a–b–v–u, (x,y) 를 빼고 (u,v) 를 넣음) · `prim_vs_kruskal_grow`(17초, 위 두 순서를 나란히, Kruskal 버림 간선에 ✕, 정점 색 = Prim 은 tree 에 들어오면 초록 / Kruskal 은 집합 색).


### 11.4 녹음 반영 상태 (2026-11-12)
11/12 녹음 `1112_24_컴알_L14_Huffman_L15_MST.txt` 반영: L14 Huffman(p.56–97) 전부, L15 p.1–44(MST 정의 → cut·respect·light edge → 보조정리 → Prim 예제·slowPrim → Prim 정확성). 교수 발언은 `{exam}` 에 "교수(11/12)" 로, 전사 오류·여담은 각주로. **L15 p.45– 는 11/17 수업 예정**이라 그쪽 `{exam}` 의 "(예상)" 은 그대로 둔다(G0 의 Dijkstra vs Prim · 의사코드 · 비교표 박스, GA). 녹음이 들어오면 교수 발언으로 바꾼다.

### 11.5 녹음 반영 상태 (2026-11-23)
11/17 은 HW3 팀 발표 + L15 p.45–79 추정(녹음 없음). 11/19 녹음 `1119_26_컴알_L15끝_Kruskal_Karger.txt` 는 p.80 I–G 장면부터 시작해 L15 끝까지 간 뒤, 23:57 부터 새 단원 "Advanced Algorithms Part 1"(global minimum cut, Karger) 으로 넘어간다. 반영: G0 의 Kruskal·union-find·정확성·비교 `{exam}` 을 "교수(11/19)" 로 바꾸고, p.121 뒤에 `=== 교수의 greedy 단원 마무리 (11/19) ===` 를 추가. GB·GF·GG 의 "(예상)" 도 교수 발언으로. **Dijkstra vs Prim(G0·GA) 은 11/17 이라 "(예상)" 유지.**

## 13. L16 Advanced Algorithms I · L17 Advanced Algorithms II (2026-11-23)

### 13.1 슬라이드
| 덱 | PDF (`_text/L16.txt`, `_text/L17.txt`, PyMuPDF) | PNG 수 | 인쇄 p.N → PNG | 해설본 |
|---|---|---|---|---|
| L16 | `L16 _ Advanced Algorithms I` | 77 | p.1–76 → 같은 번호, **마지막 장(Next time)은 인쇄 p.115 = PNG 77** (Karger-Stein p.77–114 는 배포본에 없음) | `L16_해설.md` |
| L17 | `L17 _ Advanced Algorithms II` | 77 | p.1–77 → 같은 번호 | `L17_해설.md` |
PNG 는 PyMuPDF `Matrix(1.25,1.25)` 로 `_slides/L16-01.png` … 를 만들었다(2자리 패딩).

### 13.2 문서 키
* 16강 `16강 Advanced I` [H0_–H5_]: 메인 `L16 Advanced Algorithms I` · `Karger's algorithm`(L6 의 `63_` stub → 11/19 녹음판 `I0_` → 지금 `H1_`) · `global minimum cut` · `super node와 contraction` · `반복으로 성공 확률 올리기` · `Karger 성공 확률 증명`
* 17강 `17강 Advanced II` [I0_–I9_]: 메인 `L17 Advanced Algorithms II` · `s-t cut` · `flow` · `max-flow min-cut theorem` · `residual graph` · `augmenting path` · `Ford-Fulkerson` · `Edmonds-Karp` · `maximum bipartite matching` · `assignment problem`
* `HW3 복기` 는 `Y0_`(그룹 `기말 시험`, 11/14 커밋 37d275a, 11/23 오케스트레이터가 `H0_`→`Y0_` 로 옮김 69bc8eb). **HW4 복기는 11/29 마감 뒤에.** L17 문서에도 HW4 4번 풀이는 싣지 않는다.

### 13.3 녹음 반영 상태
* L16 p.1–57: 11/19 녹음(23:57–70:26) 반영. 시각 ↔ 쪽: 23:57 p.1–3 · 26:24 p.4–10 · 28:18 p.11 · 29:36 p.13–14 · 32:07 p.15–17 · 35:11 p.19–35 · 41:41 p.37–38(45:12 "n−2") · 45:30–48:55 p.40–44 · 49:00 p.45·51 · 53:13–56:22 p.46–48 · 56:30 p.49–50 · 63:15 p.52–55 · 67:25–70:26 p.55–57.
* 11/24 녹음 `1124_27_컴알_L16끝_L17_MaxFlow.txt`: 0:34–25:20 = L16 p.56–76(반복 횟수, $O(n^4)$, Claim 증명 12:22–21:29), 25:26–70:40 = L17 p.1–53(s-t cut 27:20, 철도 30:17, flow 32:23, theorem 36:09, Lemma 1 39:43, residual 45:33, augmenting 53:05, ⇒ 방향 cut 선 긋기 60:05–64:30, FF 64:59, 예제 67:25–70:31). L17 p.54–77 은 다음 수업 예정, 슬라이드 기준.
* 공지(00:00–00:34): 다음 주 화요일(12/1) 발표, 기말고사는 시험 주간 화요일.
* 사용자 요청(11/24 "cut 선 긋는 증명 이해가 1도 안 됨") → `I3a_max-flow min-cut 증명 (cut 선 긋기)` 문서와 sim `cut_from_residual`(예제 p39: S={s,a,b}, cut a→t 2 + b→t 3 = 5 / 예제 p14: S={s,B,C,F}, S→T s→A·B→E·F→t = 11, T→S A→B·E→F flow 0; 검산 `src/sims/_check_cut.py`). p.39 오른쪽 Gf 의 a–b 값 5·1 은 옛 flow 값(맞는 값 4·2), 문서 각주에 적음.

### 13.4 sim 기대값 (`src/sims/_check_L16_L17.py` → `.txt`)
| 이름 | 옵션 | 기대 최종값 | 출처 |
|---|---|---|---|
| karger_contract | `seq=slide` | a–b, e–h, c–d, {a,b}–{c,d}(b–d), {e,h}–g, {e,h,g}–f → {a,b,c,d} \| {e,f,g,h}, cut 2 | L16 p.20–35 |
| karger_contract | `seq=unlucky` | b–e, a–c, f–g, f–h, c–d, a–b → {a,b,c,d,e} \| {f,g,h}, cut 3 | L16 p.41–42 (뒤 순서는 위키가 정함) |
| ford_fulkerson_trace | 없음 | 정점 이름 A–F 는 위키가 붙임(왼쪽 열 위→아래 A,B,C, 오른쪽 열 D,E,F). 경로 s→A→E→t 4, s→C→F→t 4, s→B→E⇢A→D→t 2, s→C→F→B→E⇢A→D→t 1 → 11. 최종 f: sA4 sB2 sC5 AD3 AE1 BE3 FB1 CF5 Dt3 Et4 Ft4, s 쪽 {s,B,C,F}, cut 11 | L17 p.43–53 |
예제 그래프 8정점 Karger 성공률 실측 21.6%(10만 번), 무작위 cut 2/254.

- 헤더에 `📱 한입 학습` 버튼(`duo/index.html`, psy-wiki 의 `.pocket-btn` 과 같은 스타일). `duo/` 는 다른 작업자 담당이라 이 repo 커밋에 넣지 않는다.

### 13.5 L17 움직이는 그림 11 개 (2026-11-26, 사용자 "17단원 이해 1도 안 됨, 연두색 자르는 부분, 움직이는 그림 많이")
공용 그리기 도구 `src/anims/_flow_kit.js`(`FLOWKIT(D, 접두어)`, ANIMS 등록 없음; 정점 색 S = 짙은 초록 + **연두 동그라미 배경**, T = 연한 민트, Gf forward 파랑 / backward 연두). 숫자 검산 `src/sims/_check_L17_anims.py` → `.txt` (64 개 cut 중 min 11 이 {s,B,C,F}·{s,A,B,C,E,F} 둘).
| 이름 | 내용 | 문서 |
|---|---|---|
| flow_fill_conservation | p.11 flow(4) 가 파이프를 흐르고 A·E 보존 확인 → p.14 max flow 11 | `flow`, `L17 …` |
| st_cut_sweep | cut 4 개 {s} 12 / {s,C} 16 / t 뺀 전부 12 / {s,B,C,F} 11, S→T 만 주황으로 더하고 T→S 는 회색 ✗ | `s-t cut`, `L17 …` |
| flow_across_any_cut | Lemma 1: p.11 flow 를 {s,A} 19 / {s,B,C} 17 / {s,B,C,F} 11 에서 "넘어감 − 되돌아옴 = 4 ≤ cost" | `max-flow min-cut 증명 …`, `L17 …` |
| residual_build | p.22 G(값 4) → Gf 를 간선마다 파랑 c−f · 연두 f, a→t 는 파랑 없음 | `residual graph`, `L17 …` |
| augment_backward | p.30–34: 경로 s→a⇢b→t x=1, 모두 +1 하면 보존 깨짐, 맞게는 +1/−1/+1 → 값 3 | `augmenting path`, `L17 …` |
| ff_full_run | p.43–53 경로 4·4·2·1, E⇢A 로 A→E 4→2→1, 끝에 BFS S={s,C,F,B}, cut 11 | `Ford-Fulkerson`, `L17 …` |
| cut_proof_reachable | p.39 Gf(맞는 값 a→b 4, b→a 2)에서 s→b→a 칠하기, t 못 감, 선, G 에서 a→t 2/2·b→t 3/3, "b→t 2/3 이었다면" 모순, 5 = 5 | `max-flow min-cut 증명 …`, `L17 …` |
| cut_proof_two_facts | p.14 max flow 에서 S={s,B,C,F}: S→T 꽉(s→A, B→E, F→t), T→S 0(A→B, E→F), 각각 "아니었다면 E 가 칠해짐" | `max-flow min-cut 증명 …` |
| inequality_squeeze | 수직선: min cut ≤ 5, max flow ≥ 5, Lemma 1 로 둘이 5 에서 만남, 사슬의 ≥ 가 = 로 | `max-flow min-cut 증명 …`, `max-flow min-cut theorem` |
| bad_path_zigzag | C 예제: 운 나쁜 경로 6 번(가운데 0/1↔1/1) vs BFS 2 번 | `Edmonds-Karp`, `L17 …` |
| matching_as_flow | p.68 학생 5·동아리 5, 경로 4 개(둘째가 backward 로 학생 1 을 가→나), 학생 5 막힘, 크기 4 | `maximum bipartite matching`, `L17 …` |
AnimEngine 에 운체위키의 「⛶ 크게」(`toggleBig`, 전체 화면 + 세로 폰이면 90° 회전, Esc 닫기)와 `head.html` 의 `.anim.anim-full` CSS 를 옮겼다.

## 12. 메인 문서 전면 재작성 — 나무위키처럼 (2026-11-12)

사용자 피드백(그대로 옮김): "재미없다. 내용도 영양가 없다. ppt 수업자료는 동기 같은 걸 잘 설명해서 차라리 ppt 를 그대로 읽는 게 더 도움이 된다. ① 요약을 너무 많이 한다 ② 설명을 너무 못 쓴다 ③ 눈에 안 읽히고 재미가 없다. 섹션마다 ppt 그림을 돌려막기 해서 이해가 더 어렵고, 흐름도 이상하다." 참고로 든 것은 나무위키 문서(예: irasutoya 문서) — 이야기하듯 풀어 가고, 각주에 여담·뒷얘기가 붙고, 읽다 보면 다음 문단이 궁금해지는 글.

### 12.1 목표
메인 문서 하나 = **"슬라이드를 처음부터 끝까지 따라가며, 슬라이드보다 더 친절하게 풀어 준 강의 노트"**. 요약본이 아니다. 슬라이드가 하는 설명(특히 "왜 이걸 하나", "순진한 방법은 왜 안 되나", "Can we do better?", "Why does it work?" 같은 동기 질문)은 하나도 빼지 않고, 거기에 살을 붙인다.

### 12.2 흐름 (슬라이드의 이야기 순서를 지킨다)
각 알고리즘·개념 절은 대체로 이 순서로 흐른다. 절 제목도 이 흐름이 보이게 짓는다("p.23–35 — Prim" 같은 목록식 제목 대신 "== 그럼 트리를 한 덩어리로 키워 보자: Prim ==").
1. **문제 상황**: 무엇을 하고 싶은가. 슬라이드의 예시(지도, 학교 시간표, DNA…)로 시작.
2. **순진하게 해 보면**: 제일 먼저 떠오르는 방법과 그게 왜 느리거나 틀리는지. 슬라이드에 있으면 반드시.
3. **아이디어**: 핵심 관찰 한 가지를 말로.
4. **알고리즘**: 의사코드(슬라이드 그대로, `<pre class="c">`) + 줄마다 무슨 뜻인지.
5. **손으로 돌려 보기**: 슬라이드 예제를 처음부터 끝까지, 숫자 그대로. 여기에 그림/sim.
6. **왜 맞나**: 증명을 슬라이드 흐름대로 풀어서(귀납법 4요소면 4칸이 보이게).
7. **얼마나 빠르나**: 수행 시간을 어디서 어떻게 세는지.
8. **한계와 다음 이야기**: 이 방법이 안 되는 경우 → 그래서 다음 절/강의가 나온다는 연결.
그리고 절 바로 뒤에 `{mini}` 새끼문제.

### 12.3 문체 — 나무위키 톤
* "~다" 체 서술. 하지만 딱딱한 요약문이 아니라 **이야기하듯**. 독자에게 말을 거는 문장 OK("여기서 한번 생각해 보자. …").
* **각주 `[* …]`** 를 적극적으로: 여담, 역사, 용어 유래, 교수 수업 중 발언, 슬라이드 오타, 시험에 안 나올 깊은 얘기, 가벼운 드립. 본문 흐름을 끊는 내용은 각주로 뺀다. 각주 안에도 `[[링크]]`·`$수식$` 가능. 한 문서 각주 10–25개 정도.
  * 사실만 쓴다. 확실한 역사 예: Dijkstra 는 1956년 암스테르담 카페에서 약혼녀와 쇼핑하다가 20분 만에 종이·연필 없이 고안했다고 회고했다 / Bellman 은 국방장관 Wilson 이 "research", 특히 "mathematical" 이라는 말을 싫어해서 연구 내용을 감추려고 "dynamic programming" 이라는 이름을 골랐다고 자서전에 썼다 / Huffman 은 MIT 대학원생 시절 Fano 교수 수업에서 기말고사 대신 텀페이퍼를 고른 덕에 이 코드를 만들었다 (교수 Fano 자신도 못 푼 문제였다) / Kruskal 1956, Prim 1957, 그보다 먼저 Jarník 1930 / Floyd·Warshall 1962. 모르면 쓰지 말 것.
* **취소선 `~~…~~`** 은 가벼운 드립에만, 문서당 0–5개. 과하면 역효과.
* 굵게는 정의된 용어와 결론에만.
* §9.4·§9.4a 금지 목록(AI 투: "이게 핵심이다", em dash 로 잇기, 메타 발언, 번역투)은 그대로 유효.
* **요약 박스·표를 줄인다.** 문서 맨 위 "두 가지 질문으로 보면" 류 목록, 같은 내용을 표로 한 번 더 정리하는 것, 절마다 붙은 `{exam}` 남발을 없앤다. `{exam}` 은 교수가 녹음에서 실제로 강조한 것만(문서당 3–6개). 맨 끝 `== 시험 직전 체크 ==` 는 10줄 이내 한 번만.

### 12.4 그림 — 돌려막기 금지
* 그림은 **본문이 그 그림을 보면서 설명할 때만** 넣는다. 넣었으면 본문에서 "위 그림에서 A 에서 출발한 화살표가 …" 처럼 그림을 가리키며 읽어 준다.
* 글자만 있는 슬라이드(정의, Outline, Recap, 문장 목록)는 캡처하지 않는다. 그 내용은 본문으로 쓴다.
* 같은 그래프가 연속 슬라이드로 진행되면 **결정적인 장면 1–2장**만(시작 상태, 또는 핵심 순간, 또는 완성). 나머지 진행은 sim 이나 `<pre class="txt">` 단계표로.
* "절마다 1장" 같은 할당량은 없다. 그림이 필요 없는 절은 그림 없이.
* 캡션은 "p.N — 무엇을 보라" 한 줄.

### 12.5 새끼문제 `{mini}` + `{answer}`
* 큰 절(알고리즘 하나, 증명 하나) 끝마다 바로 아래에 `{mini}…{/mini}` 1개(문항 2–4개) + `{answer}…{/answer}`.
* 문항은 방금 읽은 내용을 바로 써먹는 것: 작은 그래프/배열로 손 추적 한 단계, 의사코드 빈칸 한 줄, "다음 중 옳은 것을 모두 고르라(Circle all)", 왜 그런지 한 문장, 반례 찾기. 중간고사 약점(빈칸 의사코드, Circle all 과잉 선택, 분석 템플릿 생략, 그림 위 규칙 적용)을 의식해서.
* 정답에는 답 + 짧은 이유(틀리기 쉬운 지점 포함). 계산은 직접 검산해서 맞을 것.
* 기존 `{quiz}` 예상문제는 정리해서 `{mini}` 로 흡수하거나 문서 끝 한 곳으로 모은다(중복 금지).

### 12.6 보존
* 링크 키, `[[sim:]]`/`[[anim:]]`(재배치는 OK, 삭제는 하지 말 것 — 테스트가 unused anim 을 경고), 슬라이드 수치·예제 값, 의사코드, 녹음 강조(`{exam}`·🎙 절의 사실), 공지.
* 링크 키에 `]` 금지. 없는 키로 링크 금지(`grep -h '^key:' src/articles/*.wiki`).
* `== 관련 문서 ==` 는 끝에 유지.

### 12.7 본보기
파일럿 `F0_L14 Greedy Algorithms I.wiki`(2026-11-12)가 §12 의 기준이다. 절 제목·각주·새끼문제·그림 쓰는 법을 이 문서에서 보고 따른다. 각주 안에서 `$A[i]$` 같은 대괄호 한 겹은 써도 된다.

## 14. L18 NP-completeness · L19 Summary (2026-12-03, 마지막 수업)

### 14.1 자료
| 덱 | 자료 | PNG | p.N |
|---|---|---|---|
| L18 | **슬라이드 덱 없음**(배포 안 됨). 12/3 녹음 `1203_29_컴알_1부.txt`(영어 51분, NP) + L19 p.44–47 + CLRS 34장 | 없음 — NP 그림은 L19 것만 쓴다 | 문서의 p.N 은 L19 PDF 쪽 |
| L19 | `L19 _ Summary.pdf` 57쪽, `_text/L19.txt`(### p.N 구분, `study/2학기/_tools/duo_scratch/algo19.txt` 복사) | PyMuPDF `Matrix(1.25,1.25)` → `_slides/L19-01.png` … `L19-57.png` | **p.N = PDF 쪽 = PNG 번호**. 인쇄 번호는 원래 덱 번호라 들쭉날쭉(p.12 = 인쇄 14, p.44 = 53, p.56 = 65, p.57 = 130) |
녹음 `1203_29_컴알_2부.txt`(한국어 판별 24분): 시험 불참 공지(출장, TA 감독) → L19 전체(NP 부분은 skip) → "기말고사 범위는 중간고사 이후". 1부 전사 오류: MP = NP, Q-click/click queue/QlikView = clique, cloth/close = clause, liters = literals, anti-complete = NP-complete, Oiler's/Euler's torus = Euler tour. 1부 28:07–32:12 전사 누락(CNF 자르기 칠판 설명).

### 14.2 문서 키 — 18강 `18강 NP-completeness · 총정리` [J0_–J9_]
메인 `L18 NP-completeness`(J0) · `L19 Summary`(J9, 같은 그룹) / 사전 `P와 NP` · `polynomial reduction` · `NP-complete와 NP-hard` · `NP-complete 증명 레시피` · `SAT와 3-CNF-SAT` · `clique` · `3-CNF-SAT에서 CLIQUE로 환원` · `Euler tour와 Hamiltonian cycle`.
* 환원 예제는 CLRS 그림 34.14 의 φ = (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3)(수업 그림의 라벨은 전사로 복원 불가). 간선 C1–C2 6 · C1–C3 7 · C2–C3 8 = 21, 3-clique 12 개, 만족 배정 (x1x2x3) 001·010·101·110·111.
* CNF 자르기 예: (x1∨…∨x6) → (x1∨x2∨y1)∧(¬y1∨x3∨y2)∧(¬y2∨x4∨y3)∧(¬y3∨x5∨x6), 64 배정 전수 검산.
* 슬라이드 오류: L19 p.41 "at most 1/C(n,2)" 는 at least 가 맞다(J9 각주).

### 14.3 sim · anim
sim `clique_reduction`(옵션 mode = sat001 / sat111 / unsat100 / contra / back; 기대값은 파일 머리 주석) · anim `cnf_clique_build`(15초, 같은 배치·수치).
`시뮬레이터·그림 색인` 은 이제 `node src/gen_sim_index.js` 로 다시 만든다(문서의 `[[sim:]]`·`[[anim:]]` 을 훑어 처음 쓰는 강의 순; 메인 문서 링크 먼저, 5 개 넘으면 "외 N").
