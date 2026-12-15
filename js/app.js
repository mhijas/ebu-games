import { GAMES, esc } from "./games.js";

const $ = (s) => document.querySelector(s);
const STORE_KEY = "petit_francais_players"; // { [name]: { totalPoints, games: {...} } }

let players = load();
let user = null;     // current player name
let profile = null;  // players[user]
let stopGame = null;

// ---------- local storage ----------
function load() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
  catch { return {}; }
}
function save() {
  localStorage.setItem(STORE_KEY, JSON.stringify(players));
}

// ---------- screens ----------
function show(id) {
  document.querySelectorAll(".screen").forEach((s) => (s.hidden = s.id !== id));
  $("#topbar-user").hidden = id === "auth-screen";
}

function renderUser() {
  $("#player-name").textContent = user;
  $("#points").textContent = profile.totalPoints;
}

function renderPlayers() {
  const names = Object.keys(players);
  $("#player-list").innerHTML = names.length
    ? names.map((n) => `<button class="chip" data-name="${esc(n)}">🙂 ${esc(n)} · ⭐ ${players[n].totalPoints}</button>`).join("")
    : "";
  document.querySelectorAll("#player-list .chip").forEach((b) => (b.onclick = () => choosePlayer(b.dataset.name)));
}

function renderMenu() {
  $("#game-list").innerHTML = Object.entries(GAMES)
    .map(([id, g]) => `
      <button class="game-card" data-game="${id}">
        <span class="game-emoji">${g.emoji}</span>
        <b>${g.title}</b>
        <small>${g.desc}</small>
        <span class="game-pts">⭐ ${profile.games[id] || 0}</span>
      </button>`)
    .join("");
  document.querySelectorAll(".game-card").forEach((b) => (b.onclick = () => openGame(b.dataset.game)));
}

function enterMenu() {
  renderUser();
  renderMenu();
  show("menu-screen");
}

function stopCurrent() {
  if (stopGame) { stopGame(); stopGame = null; }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  $("#game-area").innerHTML = "";
}

function openGame(id) {
  stopCurrent();
  const g = GAMES[id];
  $("#game-title").textContent = `${g.emoji} ${g.title}`;
  show("game-screen");
  stopGame = g.start($("#game-area"), api) || null;
}

// ---------- speech (French voice) ----------
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "fr-FR";
  const v = speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith("fr"));
  if (v) u.voice = v;
  u.rate = 0.85;
  speechSynthesis.speak(u);
}

// ---------- points ----------
function addPoints(game, n) {
  profile.totalPoints += n;
  profile.games[game] = (profile.games[game] || 0) + n;
  save();
  renderUser();
}

const api = { addPoints, speak };

// ---------- players ----------
function choosePlayer(name) {
  user = name;
  profile = players[name];
  $("#auth-msg").textContent = "";
  enterMenu();
}

$("#new-player-form").onsubmit = (e) => {
  e.preventDefault();
  const name = $("#new-name").value.trim().slice(0, 20);
  if (!name) return ($("#auth-msg").textContent = "Type a nickname first.");
  if (!players[name]) {
    players[name] = { totalPoints: 0, games: {} };
    save();
  }
  $("#new-name").value = "";
  choosePlayer(name);
};

// ---------- leaderboard (players on this device) ----------
function showBoard() {
  stopCurrent();
  show("board-screen");
  const rows = Object.entries(players)
    .map(([name, p]) => ({ name, pts: p.totalPoints }))
    .sort((a, b) => b.pts - a.pts)
    .slice(0, 10);
  $("#board-list").innerHTML =
    rows.map((r, i) => `<li class="${r.name === user ? "me" : ""}"><span>${["🥇", "🥈", "🥉"][i] || i + 1}</span><span>${esc(r.name)}</span><b>⭐ ${r.pts}</b></li>`).join("") ||
    "<li>No scores yet</li>";
}

$("#signout-btn").onclick = () => {
  stopCurrent();
  user = null;
  profile = null;
  renderPlayers();
  show("auth-screen");
};
$("#back-btn").onclick = () => { stopCurrent(); enterMenu(); };
$("#board-btn").onclick = showBoard;
$("#board-back").onclick = enterMenu;

// ---------- start ----------
renderPlayers();
show("auth-screen");
