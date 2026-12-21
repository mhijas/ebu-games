import { GAMES, esc, setLanguage } from "./games.js";
import { LANGUAGES } from "./languages/index.js";

const $ = (s) => document.querySelector(s);
// Keep this key: changing it would lose the stars already saved on devices.
const STORE_KEY = "petit_francais_players"; // { [name]: { langs: { [code]: { totalPoints, games } } } }

let players = load();
let user = null;     // current player name
let lang = null;     // current language (meta + words)
let profile = null;  // players[user].langs[lang.code]
let stopGame = null;

// ---------- local storage ----------
function load() {
  let data;
  try { data = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
  catch { data = {}; }
  // Old saves (French only) had { totalPoints, games } per player: move them under "fr".
  for (const name in data) {
    const p = data[name];
    if (!p.langs) data[name] = { langs: { fr: { totalPoints: p.totalPoints || 0, games: p.games || {} } } };
  }
  return data;
}
function save() {
  localStorage.setItem(STORE_KEY, JSON.stringify(players));
}
const allStars = (p) => Object.values(p.langs).reduce((sum, l) => sum + l.totalPoints, 0);

// ---------- screens ----------
function show(id) {
  document.querySelectorAll(".screen").forEach((s) => (s.hidden = s.id !== id));
  $("#topbar-user").hidden = id === "auth-screen";
  $("#lang-btn").hidden = !lang || id === "lang-screen";
  $("#board-btn").hidden = !lang;
}

function renderUser() {
  $("#player-name").textContent = user;
  $("#points").textContent = profile ? profile.totalPoints : allStars(players[user]);
  $("#lang-flag").textContent = lang ? lang.flag : "";
}

function renderPlayers() {
  $("#player-list").innerHTML = Object.keys(players)
    .map((n) => `<button class="chip" data-name="${esc(n)}">🙂 ${esc(n)} · ⭐ ${allStars(players[n])}</button>`)
    .join("");
  document.querySelectorAll("#player-list .chip").forEach((b) => (b.onclick = () => choosePlayer(b.dataset.name)));
}

function renderLanguages() {
  const mine = players[user].langs;
  $("#lang-list").innerHTML = Object.entries(LANGUAGES)
    .map(([code, l]) => `
      <button class="game-card" data-lang="${code}">
        <span class="game-emoji">${l.flag}</span>
        <b>${esc(l.name)}</b>
        <small>${esc(l.label)}</small>
        <span class="game-pts">⭐ ${mine[code]?.totalPoints || 0}</span>
      </button>`)
    .join("");
  document.querySelectorAll("#lang-list .game-card").forEach((b) => (b.onclick = () => chooseLanguage(b.dataset.lang)));
}

function renderMenu() {
  $("#menu-title").textContent = `${lang.flag} ${lang.name}: choose a game!`;
  $("#game-list").innerHTML = Object.entries(lang.GAMES || GAMES)
    .map(([id, g]) => `
      <button class="game-card" data-game="${id}">
        <span class="game-emoji">${g.emoji}</span>
        <b>${g.title}</b>
        <small>${g.desc}</small>
        <span class="game-pts">⭐ ${profile.games[id] || 0}</span>
      </button>`)
    .join("");
  document.querySelectorAll("#game-list .game-card").forEach((b) => (b.onclick = () => openGame(b.dataset.game)));
}

function enterMenu() {
  renderUser();
  renderMenu();
  show("menu-screen");
}

function stopCurrent() {
  if (stopGame) { stopGame(); stopGame = null; }
  clearTimeout(speechTimer);
  if (hasSpeech) speechSynthesis.cancel();
  $("#game-area").innerHTML = "";
}

function openGame(id) {
  stopCurrent();
  const g = (lang.GAMES || GAMES)[id];
  $("#game-title").textContent = `${g.emoji} ${g.title}`;
  show("game-screen");
  stopGame = g.start($("#game-area"), api) || null;
}

// ---------- speech ----------
const hasSpeech = "speechSynthesis" in window;
let speechTimer = null;

function utter(text, voiceLang) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = voiceLang;
  const prefix = voiceLang.slice(0, 2).toLowerCase();
  const v = speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith(prefix));
  if (v) u.voice = v;
  u.rate = 0.85;
  return u;
}

function speak(text, voiceLang = lang.voice) {
  if (!hasSpeech) return;
  clearTimeout(speechTimer);
  speechSynthesis.cancel();
  speechSynthesis.speak(utter(text, voiceLang));
}

// After a wrong answer: "The correct answer is ..." then the answer,
// then (optionally) the full word or sentence in the chosen language.
function sayCorrect(answer, answerLang = lang.voice, thenSay = "") {
  if (!hasSpeech) return;
  clearTimeout(speechTimer);
  speechSynthesis.cancel();
  speechTimer = setTimeout(() => {
    speechSynthesis.speak(utter("The correct answer is", "en-US"));
    speechSynthesis.speak(utter(answer, answerLang));
    if (thenSay && thenSay !== answer) speechSynthesis.speak(utter(thenSay, lang.voice));
  }, 450); // let the error tone play first
}

// ---------- sound effects (no files needed) ----------
let audioCtx = null;
function tone(kind) {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const t = audioCtx.currentTime;
    const notes = kind === "wrong"
      ? [[200, 0, 0.18, "sawtooth"], [140, 0.18, 0.3, "sawtooth"]]   // low "bzz-bzz"
      : [[660, 0, 0.1, "sine"], [880, 0.1, 0.18, "sine"]];            // happy "ding"
    for (const [freq, start, dur, type] of notes) {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t + start);
      g.gain.exponentialRampToValueAtTime(0.2, t + start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + start + dur);
      o.connect(g).connect(audioCtx.destination);
      o.start(t + start);
      o.stop(t + start + dur + 0.05);
    }
  } catch { /* sound not supported */ }
}

// ---------- points ----------
function addPoints(game, n) {
  profile.totalPoints += n;
  profile.games[game] = (profile.games[game] || 0) + n;
  save();
  renderUser();
}

const api = { addPoints, speak, sayCorrect, tone };

// ---------- player -> language -> menu ----------
function choosePlayer(name) {
  user = name;
  lang = null;
  profile = null;
  $("#auth-msg").textContent = "";
  openLanguages();
}

function openLanguages() {
  stopCurrent();
  renderUser();
  renderLanguages();
  show("lang-screen");
}

async function chooseLanguage(code) {
  const meta = LANGUAGES[code];
  const words = await meta.load();
  lang = {
    code, ...meta, ...words,
    ALL_WORDS: Object.values(words.CATEGORIES).flatMap((c) => c.words)
  };
  setLanguage(lang);
  players[user].langs[code] ||= { totalPoints: 0, games: {} };
  profile = players[user].langs[code];
  save();
  enterMenu();
}

$("#new-player-form").onsubmit = (e) => {
  e.preventDefault();
  const name = $("#new-name").value.trim().slice(0, 20);
  if (!name) return ($("#auth-msg").textContent = "Type a nickname first.");
  if (!players[name]) {
    players[name] = { langs: {} };
    save();
  }
  $("#new-name").value = "";
  choosePlayer(name);
};

// ---------- leaderboard (players on this device, current language) ----------
function showBoard() {
  stopCurrent();
  show("board-screen");
  $("#board-title").textContent = `🏆 Top players · ${lang.flag} ${lang.name}`;
  const rows = Object.entries(players)
    .map(([name, p]) => ({ name, pts: p.langs[lang.code]?.totalPoints || 0 }))
    .filter((r) => r.pts > 0 || r.name === user)
    .sort((a, b) => b.pts - a.pts)
    .slice(0, 10);
  $("#board-list").innerHTML =
    rows.map((r, i) => `<li class="${r.name === user ? "me" : ""}"><span>${["🥇", "🥈", "🥉"][i] || i + 1}</span><span>${esc(r.name)}</span><b>⭐ ${r.pts}</b></li>`).join("") ||
    "<li>No scores yet</li>";
}

$("#signout-btn").onclick = () => {
  stopCurrent();
  user = null;
  lang = null;
  profile = null;
  renderPlayers();
  show("auth-screen");
};
$("#lang-btn").onclick = openLanguages;
$("#back-btn").onclick = () => { stopCurrent(); enterMenu(); };
$("#board-btn").onclick = showBoard;
$("#board-back").onclick = enterMenu;

// ---------- start ----------
renderPlayers();
show("auth-screen");
