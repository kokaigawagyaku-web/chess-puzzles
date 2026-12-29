import { Chess } from './vendor/chess.esm.js';

const DATA = window.PUZZLE_DATA;
const PROBLEMS = DATA.problems;
const STORE_KEY = 'chess1700-interactive-progress-v1';
const FILES = 'abcdefgh';
const UI = Object.assign({
  navFirst: '最初へ', navPrev: '1手戻る', navNext: '1手進む', navLast: '最後へ',
  backToPuzzle: '問題の局面に戻る', puzzleLabel: '問題の局面', startLabel: '開始局面',
  bestLine: '最善手順', playedLine: '実戦',
  beforeNote: '◀ で、この局面までの対局の流れを見られるよ。',
  historyNote: '対局の流れを見ているよ。駒は動かせない。▶ で問題の局面に戻れる。',
  afterNote: '◀ ▶ で、最善手順や実戦の進行を前後に見られるよ。',
  lineNote: '手順を見ているよ。',
  evalTitle: '評価値（白視点）',
}, DATA.ui || {});

const $ = (id) => document.getElementById(id);
const boardEl = $('board');

let progress = loadProgress();
let idx = 0;
let state = null; // per-problem state

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    return { solved: obj.solved || {}, current: obj.current || null };
  } catch (e) { return { solved: {}, current: null }; }
}
function saveProgress() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) { /* 保存できなくても続行 */ }
}

function pieceSrc(color, type) {
  return 'assets/pieces/' + (color === 'w' ? 'w' : 'b') + type.toUpperCase() + '.svg';
}

function sqToRC(sq, orientation) {
  const f = FILES.indexOf(sq[0]);
  const r = parseInt(sq[1], 10) - 1;
  if (orientation === 'white') return { row: 7 - r, col: f };
  return { row: r, col: 7 - f };
}
function rcToSq(row, col, orientation) {
  let f, r;
  if (orientation === 'white') { f = col; r = 7 - row; } else { f = 7 - col; r = row; }
  return FILES[f] + (r + 1);
}

// ---------- rendering ----------
function renderBoard(chess, opts) {
  const o = Object.assign({ orientation: 'white', highlights: [], kind: 'line', selected: null, targets: [], hintFrom: null, interactive: false }, opts || {});
  boardEl.innerHTML = '';
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const sq = rcToSq(row, col, o.orientation);
      const f = FILES.indexOf(sq[0]);
      const r = parseInt(sq[1], 10) - 1;
      const div = document.createElement('div');
      const isLight = (f + r) % 2 === 1; // a1 (0,0) は暗いマス
      div.className = 'sq ' + (isLight ? 'light' : 'dark');
      div.dataset.sq = sq;
      if (o.highlights.includes(sq)) div.classList.add(o.kind);
      if (o.selected === sq) div.classList.add('sel');
      if (o.hintFrom === sq) div.classList.add('hint-from');
      const p = chess.get(sq);
      if (p) {
        const img = document.createElement('img');
        img.className = 'piece';
        img.src = pieceSrc(p.color, p.type);
        img.alt = '';
        img.draggable = false;
        div.appendChild(img);
      }
      if (o.targets.includes(sq)) {
        const m = document.createElement('div');
        m.className = p ? 'ring' : 'dot';
        div.appendChild(m);
      }
      if (col === 0) {
        const c = document.createElement('span'); c.className = 'coord rank'; c.textContent = sq[1]; div.appendChild(c);
      }
      if (row === 7) {
        const c = document.createElement('span'); c.className = 'coord file'; c.textContent = sq[0]; div.appendChild(c);
      }
      boardEl.appendChild(div);
    }
  }
}

function showStartPosition() {
  renderView();
}

function renderPuzzleBoard() {
  const p = state.problem;
  const chess = new Chess(p.fen);
  const prev = p.prevMove ? [p.prevMove.uci.slice(0, 2), p.prevMove.uci.slice(2, 4)] : [];
  const targets = state.selected ? legalTargets(state.selected) : [];
  renderBoard(chess, {
    orientation: p.orientation,
    highlights: prev, kind: 'prev',
    selected: state.selected, targets,
    hintFrom: state.hintFrom,
  });
  // 間違えた手を一瞬見せる
  if (state.wrongMove) {
    const chess2 = new Chess(p.fen);
    chess2.move({ from: state.wrongMove.slice(0, 2), to: state.wrongMove.slice(2, 4), promotion: state.wrongMove[4] });
    renderBoard(chess2, { orientation: p.orientation, highlights: [state.wrongMove.slice(0, 2), state.wrongMove.slice(2, 4)], kind: 'user' });
  }
}

function legalTargets(from) {
  const chess = new Chess(state.problem.fen);
  return chess.moves({ square: from, verbose: true }).map((m) => m.to);
}


// ---------- 局面の前後移動と評価値バー ----------
function puzzleIndex() {
  return (state.problem.history || []).length;
}

// 表示できる局面の並び：対局の流れ（古い順）→ 問題の局面 →（回答後）手順
function timeline() {
  const p = state.problem;
  const items = [];
  (p.history || []).forEach((h) => {
    items.push({ fen: h.fen, uci: h.uci, label: h.label || UI.startLabel, eval: h.eval, kind: 'history' });
  });
  items.push({ fen: p.fen, uci: p.prevMove ? p.prevMove.uci : null, label: p.prevMove ? p.prevMove.label : UI.startLabel, eval: p.eval, kind: 'puzzle' });
  if (state.done) {
    const chess = new Chess(p.fen);
    currentLine().forEach((m) => {
      chess.move({ from: m.uci.slice(0, 2), to: m.uci.slice(2, 4), promotion: m.uci[4] });
      items.push({ fen: chess.fen(), uci: m.uci, label: m.label, eval: m.eval, kind: state.mode === 'played' ? 'played' : 'best' });
    });
  }
  return items;
}

function atPuzzle() {
  return state.cursor === puzzleIndex();
}

function canMovePieces() {
  return state && !state.done && !state.wrongMove && atPuzzle();
}

function setCursor(c) {
  const tl = timeline();
  state.cursor = Math.max(0, Math.min(tl.length - 1, c));
  if (!atPuzzle()) { state.selected = null; }
  renderView();
}

function evalLabel(ev) {
  if (ev == null) return '';
  return /^[+-]?#0$/.test(String(ev).trim()) ? '詰み' : String(ev);
}

function evalToNumber(ev) {
  if (ev == null) return null;
  ev = String(ev).trim();
  const m = ev.match(/^([+-]?)#(\d+)$/);
  if (m) {
    const sign = m[1] === '-' ? -1 : 1;
    const n = parseInt(m[2], 10);
    if (n === 0) return sign * 100; // すでに詰み
    return sign * (100 - Math.min(n, 20) * 0.5); // 詰みは大きく
  }
  const v = parseFloat(ev);
  return isNaN(v) ? null : v;
}

function renderEvalBar(ev, orientation) {
  const bar = $('eval-bar');
  const fill = $('eval-white');
  const num = $('eval-num');
  bar.classList.toggle('flipped', orientation === 'black');
  const v = evalToNumber(ev);
  let whitePct = 50;
  if (v != null) {
    const clamped = Math.max(-10, Math.min(10, v));
    whitePct = 50 + clamped * 5;
  }
  fill.style.height = whitePct + '%';
  num.textContent = evalLabel(ev);
  // 数字は優勢な側の端に置く（バーの下側がどちらか）
  const whiteAtBottom = orientation !== 'black';
  const whiteBetter = v == null ? true : v >= 0;
  const atBottom = whiteBetter === whiteAtBottom;
  num.classList.toggle('bottom', atBottom);
  num.classList.toggle('top', !atBottom);
  num.classList.toggle('on-white', whiteBetter);
  num.classList.toggle('on-black', !whiteBetter);
  bar.setAttribute('aria-label', UI.evalTitle + ' ' + evalLabel(ev));
}

function renderView() {
  const p = state.problem;
  const tl = timeline();
  if (state.cursor == null) state.cursor = puzzleIndex();
  state.cursor = Math.max(0, Math.min(tl.length - 1, state.cursor));
  const pi = puzzleIndex();
  const cur = tl[state.cursor];

  if (state.cursor === pi && !state.done) {
    renderPuzzleBoard();
  } else {
    const chess = new Chess(cur.fen);
    let highlights = cur.uci ? [cur.uci.slice(0, 2), cur.uci.slice(2, 4)] : [];
    let kind = 'prev';
    if (cur.kind === 'best') kind = 'line';
    if (cur.kind === 'played') kind = 'user';
    renderBoard(chess, { orientation: p.orientation, highlights, kind });
  }
  renderEvalBar(cur.eval, p.orientation);

  // 盤の下の表示
  let cap;
  if (state.cursor === pi) {
    cap = UI.puzzleLabel + (p.prevMove ? '（直前の手 ' + p.prevMove.label + '）' : '');
  } else if (state.cursor < pi) {
    cap = '対局の流れ：' + cur.label;
  } else {
    cap = (state.mode === 'played' ? UI.playedLine : UI.bestLine) + '：' + cur.label;
  }
  $('move-caption').textContent = cap;

  $('nav-first').disabled = state.cursor === 0;
  $('nav-prev').disabled = state.cursor === 0;
  $('nav-next').disabled = state.cursor >= tl.length - 1;
  $('nav-last').disabled = state.cursor >= tl.length - 1;
  $('nav-puzzle').hidden = state.cursor === pi;

  const modes = $('mode-toggle');
  modes.hidden = !state.done;
  $('mode-best').classList.toggle('on', state.mode !== 'played');
  $('mode-played').classList.toggle('on', state.mode === 'played');
  $('mode-best').setAttribute('aria-pressed', state.mode !== 'played' ? 'true' : 'false');
  $('mode-played').setAttribute('aria-pressed', state.mode === 'played' ? 'true' : 'false');

  let note;
  if (state.cursor < pi) note = UI.historyNote;
  else if (state.cursor > pi) note = UI.lineNote;
  else note = state.done ? UI.afterNote : UI.beforeNote;
  if (!(p.history || []).length && !state.done) note = '';
  $('nav-note').textContent = note;

  if (state.done) {
    state.linePos = Math.max(0, state.cursor - pi);
    renderLine();
  }
  boardEl.classList.toggle('locked', !canMovePieces());
}

function setMode(mode) {
  if (!state.done) return;
  const pi = puzzleIndex();
  const step = Math.max(0, state.cursor - pi); // 手順の何手目を見ていたか
  state.mode = mode;
  const len = currentLine().length;
  state.cursor = state.cursor > pi ? pi + Math.min(step, len) : state.cursor;
  renderView();
}

// ---------- problem flow ----------
function loadProblem(i, pushHash, fresh) {
  idx = (i + PROBLEMS.length) % PROBLEMS.length;
  const p = PROBLEMS[idx];
  state = { problem: p, selected: null, done: false, revealed: false, wrongMove: null, hintFrom: null, attempts: 0, userMove: null, userCorrect: false, linePos: 0, mode: 'best', cursor: (p.history || []).length };
  progress.current = p.id;
  saveProgress();
  if (pushHash !== false) { try { history.replaceState(null, '', '#' + p.id); } catch (e) {} }

  const sec = DATA.sections.find((s) => s.id === p.section);
  $('p-section').textContent = sec ? sec.title : '';
  $('p-title').textContent = '第' + (idx + 1) + '問　' + p.title;
  $('p-meta').textContent = p.meta + '　（' + p.ratings + '）';
  $('turn-label').textContent = p.sideToMove === 'white' ? '白番' : '黒番';
  $('prompt').textContent = DATA.prompt;
  $('prev-label').innerHTML = p.prevMove ? '<span class="legend-prev"></span>黄色いマスは相手の直前の手（' + p.prevMove.label + '）' : '';
  setFeedback('', '');
  $('hint-box').hidden = true;
  $('hint-box').textContent = '';
  $('result').hidden = true;
  $('controls').hidden = false;
  $('btn-retry').hidden = true;
  $('btn-hint').disabled = false;
  $('btn-answer').disabled = false;
  showStartPosition();
  renderList();
  if (progress.solved[p.id] && !fresh) {
    // すでに解いた問題は結果を表示（もう一度考えたいときは「やり直す」）
    finish(null, true);
  }
}

function setFeedback(text, cls) {
  const el = $('feedback');
  el.textContent = text;
  el.className = 'feedback' + (cls ? ' ' + cls : '');
}

function isAccepted(uci) {
  return state.problem.accepted.some((a) => a.uci === uci || a.uci === uci.slice(0, 4));
}

function tryMove(from, to, promotion) {
  if (state.done || state.wrongMove) return;
  const chess = new Chess(state.problem.fen);
  const piece = chess.get(from);
  if (!piece) return;
  const moves = chess.moves({ square: from, verbose: true }).filter((m) => m.to === to);
  if (!moves.length) return;
  if (moves.some((m) => m.promotion) && !promotion) {
    askPromotion(piece.color, (pr) => tryMove(from, to, pr));
    return;
  }
  const uci = from + to + (promotion || '');
  const mv = chess.move({ from, to, promotion: promotion || undefined });
  state.selected = null;
  if (isAccepted(uci)) {
    state.userMove = { uci, san: mv.san };
    finish(state.userMove, false);
  } else {
    state.attempts += 1;
    state.wrongMove = uci;
    showStartPosition();
    setFeedback('残念、その手ではないみたい。もう一度考えてみよう。', 'ng');
    $('btn-retry').hidden = false;
    setTimeout(() => {
      if (state.wrongMove === uci && !state.done) {
        state.wrongMove = null;
        showStartPosition();
      }
    }, 1100);
  }
}

function askPromotion(color, cb) {
  const box = $('promo');
  const ch = $('promo-choices');
  ch.innerHTML = '';
  ['q', 'r', 'b', 'n'].forEach((t) => {
    const b = document.createElement('button');
    b.type = 'button';
    const img = document.createElement('img');
    img.src = pieceSrc(color, t);
    img.alt = t;
    b.appendChild(img);
    b.onclick = () => { box.hidden = true; cb(t); };
    ch.appendChild(b);
  });
  box.hidden = false;
}

function moveLabelFor(uci) {
  const chess = new Chess(state.problem.fen);
  const mv = chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  const n = new Chess(state.problem.fen).moveNumber();
  return (state.problem.sideToMove === 'white' ? n + '.' : n + '...') + mv.san;
}

function finish(userMove, alreadySolved) {
  const p = state.problem;
  state.done = true;
  state.selected = null;
  $('controls').hidden = true;
  $('result').hidden = false;
  $('hint-box').hidden = true;
  if (userMove) {
    progress.solved[p.id] = true;
    saveProgress();
    const bestUci = p.best.uci;
    const same = userMove.uci === bestUci || userMove.uci.slice(0, 4) === bestUci;
    setFeedback(same ? '正解！ ' + p.best.label + ' が最善手。' : '正解！ 最善手は ' + p.best.label + ' だけど、この手もほぼ同じくらいいい手。', 'ok');
    $('r-user').textContent = moveLabelFor(userMove.uci);
  } else if (alreadySolved && progress.solved[p.id] && !state.revealed) {
    setFeedback('この問題はもう解いたよ。', 'info');
    $('r-user').textContent = '—';
  }
  if (state.revealed) {
    $('r-user').textContent = userMove ? moveLabelFor(userMove.uci) : '（答えを見た）';
  }
  const played = p.played;
  $('r-played').textContent = played.label + played.mark + '　評価 ' + evalLabel(played.eval);
  $('r-best').textContent = p.best.label + '　評価 ' + evalLabel(p.best.eval);
  const others = p.accepted.filter((a) => a.uci !== p.best.uci);
  $('r-accepted-row').hidden = others.length === 0;
  $('r-accepted').textContent = p.accepted.map((a) => a.label).join('、');
  $('r-expl').textContent = p.explanation;
  const ga = $('r-game');
  ga.href = p.gameUrl || '#';
  ga.parentElement.hidden = !p.gameUrl;
  state.mode = 'best';
  state.linePos = 1;
  // 答えたら最善手を指したあとの局面を見せる
  state.cursor = puzzleIndex() + (currentLine().length ? 1 : 0);
  renderView();
  renderList();
  updateProgress();
}

function currentLine() {
  const p = state.problem;
  if (state.mode === 'played') {
    return [{ uci: p.played.uci, label: p.played.label + p.played.mark, eval: p.played.afterEval }].concat(p.played.continuation || []);
  }
  return p.best.line;
}

function renderLine() {
  const box = $('line-moves');
  box.innerHTML = '';
  const line = currentLine();
  document.querySelector('.line-head').textContent = state.mode === 'played' ? '実戦の手からの進行（エンジンの読み筋）' : '最善手順';
  line.forEach((m, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = m.label;
    if (state.linePos === i + 1) b.classList.add('on');
    b.onclick = () => { state.cursor = puzzleIndex() + i + 1; renderView(); };
    box.appendChild(b);
  });
}

function showLinePosition() {
  // 旧来の手順送り。いまは盤の下の前後ボタンに統合したので renderView を使う
  renderView();
}
function showLinePositionOld() {
  const p = state.problem;
  const chess = new Chess(p.fen);
  const line = currentLine();
  let last = null;
  for (let i = 0; i < state.linePos; i++) {
    const u = line[i].uci;
    chess.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
    last = u;
  }
  let highlights, kind;
  if (last) { highlights = [last.slice(0, 2), last.slice(2, 4)]; kind = state.mode === 'played' ? 'user' : 'line'; }
  else { highlights = p.prevMove ? [p.prevMove.uci.slice(0, 2), p.prevMove.uci.slice(2, 4)] : []; kind = 'prev'; }
  renderBoard(chess, { orientation: p.orientation, highlights, kind });
}

// ---------- list & progress ----------
function renderList() {
  const nav = $('plist');
  nav.innerHTML = '';
  DATA.sections.forEach((sec) => {
    const wrap = document.createElement('div');
    wrap.className = 'sec';
    const t = document.createElement('div');
    t.className = 'sec-title';
    t.textContent = sec.title;
    wrap.appendChild(t);
    const nums = document.createElement('div');
    nums.className = 'nums';
    PROBLEMS.forEach((p, i) => {
      if (p.section !== sec.id) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = String(i + 1);
      b.title = p.title;
      b.setAttribute('aria-label', '第' + (i + 1) + '問 ' + p.title);
      if (progress.solved[p.id]) b.classList.add('solved');
      if (i === idx) b.classList.add('current');
      b.onclick = () => { loadProblem(i); $('problem').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
      nums.appendChild(b);
    });
    wrap.appendChild(nums);
    nav.appendChild(wrap);
  });
}

function updateProgress() {
  const total = PROBLEMS.length;
  const solved = PROBLEMS.filter((p) => progress.solved[p.id]).length;
  $('progress-text').textContent = '解いた数 ' + solved + '/' + total;
  $('progress-fill').style.width = (total ? (100 * solved / total) : 0) + '%';
}

// ---------- input: tap-tap and drag ----------
let drag = null;
function squareFromPoint(x, y) {
  const el = document.elementFromPoint(x, y);
  const sq = el && el.closest ? el.closest('.sq') : null;
  return sq && boardEl.contains(sq) ? sq.dataset.sq : null;
}
function ownPieceAt(sq) {
  const chess = new Chess(state.problem.fen);
  const pc = chess.get(sq);
  return pc && pc.color === chess.turn();
}

boardEl.addEventListener('pointerdown', (e) => {
  if (!canMovePieces()) return;
  const sqEl = e.target.closest('.sq');
  if (!sqEl) return;
  const sq = sqEl.dataset.sq;
  e.preventDefault();
  drag = { from: sq, startX: e.clientX, startY: e.clientY, moved: false, ghost: null, hadSelection: state.selected };
  try { boardEl.setPointerCapture(e.pointerId); } catch (err) {}
});

boardEl.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.startX, dy = e.clientY - drag.startY;
  if (!drag.moved && Math.hypot(dx, dy) > 8) {
    if (!ownPieceAt(drag.from)) { drag = null; return; }
    drag.moved = true;
    state.selected = drag.from;
    showStartPosition();
    const chess = new Chess(state.problem.fen);
    const pc = chess.get(drag.from);
    const g = document.createElement('img');
    g.className = 'ghost';
    g.src = pieceSrc(pc.color, pc.type);
    document.body.appendChild(g);
    drag.ghost = g;
    const size = boardEl.getBoundingClientRect().width / 8 * 1.15;
    g.style.width = size + 'px'; g.style.height = size + 'px'; g.style.maxWidth = 'none'; g.style.maxHeight = 'none';
  }
  if (drag.moved && drag.ghost) {
    drag.ghost.style.left = e.clientX + 'px';
    drag.ghost.style.top = e.clientY + 'px';
  }
});

boardEl.addEventListener('pointerup', (e) => {
  if (!drag) return;
  const d = drag; drag = null;
  if (d.ghost) d.ghost.remove();
  const target = squareFromPoint(e.clientX, e.clientY);
  if (d.moved) {
    if (target && target !== d.from && legalTargets(d.from).includes(target)) {
      tryMove(d.from, target);
    } else {
      state.selected = null;
      showStartPosition();
    }
    return;
  }
  // タップ
  const sq = target || d.from;
  if (state.selected) {
    if (sq === state.selected) { state.selected = null; showStartPosition(); return; }
    if (legalTargets(state.selected).includes(sq)) { tryMove(state.selected, sq); return; }
    if (ownPieceAt(sq)) { state.selected = sq; showStartPosition(); return; }
    state.selected = null; showStartPosition(); return;
  }
  if (ownPieceAt(sq)) { state.selected = sq; showStartPosition(); }
});

boardEl.addEventListener('pointercancel', () => {
  if (drag && drag.ghost) drag.ghost.remove();
  drag = null;
});

// ---------- buttons ----------
$('btn-again').onclick = () => {
  loadProblem(idx, false, true);
  window.scrollTo({ top: document.getElementById('p-title').getBoundingClientRect().top + window.scrollY - 10, behavior: 'smooth' });
};
$('btn-retry').onclick = () => {
  state.wrongMove = null;
  state.selected = null;
  state.cursor = puzzleIndex();
  $('btn-retry').hidden = true;
  setFeedback('', '');
  showStartPosition();
};
$('btn-hint').onclick = () => {
  const p = state.problem;
  const box = $('hint-box');
  box.hidden = false;
  if (!state.hintShown) {
    state.hintShown = true;
    box.textContent = 'ヒント：' + p.hint;
  } else {
    state.hintFrom = p.best.uci.slice(0, 2);
    box.textContent = 'ヒント：' + p.hint + '（オレンジの枠の駒を動かす手を考えてみよう）';
    showStartPosition();
  }
};
$('btn-answer').onclick = () => {
  state.revealed = true;
  state.wrongMove = null;
  setFeedback('答えは ' + state.problem.best.label + '。', 'info');
  finish(null, false);
};
$('nav-first').onclick = () => setCursor(0);
$('nav-prev').onclick = () => setCursor(state.cursor - 1);
$('nav-next').onclick = () => setCursor(state.cursor + 1);
$('nav-last').onclick = () => setCursor(timeline().length - 1);
$('nav-puzzle').onclick = () => setCursor(puzzleIndex());
$('mode-best').onclick = () => setMode('best');
$('mode-played').onclick = () => setMode('played');
document.addEventListener('keydown', (e) => {
  if (!state || e.altKey || e.ctrlKey || e.metaKey) return;
  const t = e.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); setCursor(state.cursor - 1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); setCursor(state.cursor + 1); }
});
$('btn-prev').onclick = () => loadProblem(idx - 1);
$('btn-next').onclick = () => loadProblem(idx + 1);
$('reset-progress').onclick = () => {
  if (!confirm('解いた記録をリセットする？')) return;
  progress.solved = {};
  saveProgress();
  renderList();
  updateProgress();
};

window.addEventListener('hashchange', () => {
  const id = (location.hash || '').replace('#', '');
  const i = PROBLEMS.findIndex((p) => p.id === id);
  if (i >= 0 && i !== idx) loadProblem(i, false);
});

// ---------- init ----------
$('nav-first').setAttribute('aria-label', UI.navFirst); $('nav-first').title = UI.navFirst;
$('nav-prev').setAttribute('aria-label', UI.navPrev); $('nav-prev').title = UI.navPrev;
$('nav-next').setAttribute('aria-label', UI.navNext); $('nav-next').title = UI.navNext;
$('nav-last').setAttribute('aria-label', UI.navLast); $('nav-last').title = UI.navLast;
$('nav-puzzle').textContent = UI.backToPuzzle;
$('mode-best').textContent = UI.bestLine;
$('mode-played').textContent = UI.playedLine;

$('site-title').textContent = DATA.title;
document.title = DATA.title;
$('site-intro').textContent = DATA.intro;
let startIdx = 0;
const h = (location.hash || '').replace('#', '');
const want = h || progress.current;
if (want) {
  const i = PROBLEMS.findIndex((p) => p.id === want);
  if (i >= 0) startIdx = i;
}
updateProgress();
loadProblem(startIdx, false);
