import { firebaseConfig } from "./firebase-config.js";
import { GAMES, esc } from "./games.js";

const $ = (s) => document.querySelector(s);
const FB = "https://www.gstatic.com/firebasejs/10.12.2/";
const configured = !!firebaseConfig?.apiKey && !firebaseConfig.apiKey.startsWith("PASTE");

let fb = null;            // { auth, db, a: authModule, fs: firestoreModule }
let user = null;          // { uid, name }
let profile = { totalPoints: 0, games: {} };
let stopGame = null;
let pending = {};
let saveTimer = null;
let signupName = "";

// ---------- screens ----------
function show(id) {
  document.querySelectorAll(".screen").forEach((s) => (s.hidden = s.id !== id));
  $("#topbar-user").hidden = id === "auth-screen";
}

function renderUser() {
  $("#player-name").textContent = user.name;
  $("#points").textContent = profile.totalPoints;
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
  renderUser();
  pending[game] = (pending[game] || 0) + n;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 1500);
}

async function flush() {
  clearTimeout(saveTimer);
  const p = pending;
  pending = {};
  const total = Object.values(p).reduce((a, b) => a + b, 0);
  if (!total || !user) return;
  if (!fb) {
    localStorage.setItem("fq_local", JSON.stringify({ name: user.name, profile }));
    return;
  }
  const { doc, setDoc, increment, serverTimestamp } = fb.fs;
  const games = {};
  for (const k in p) games[k] = increment(p[k]);
  try {
    await setDoc(
      doc(fb.db, "users", user.uid),
      { name: user.name, totalPoints: increment(total), games, updatedAt: serverTimestamp() },
      { merge: true }
    );
  } catch (e) {
    console.error("Save failed, will retry", e);
    for (const k in p) pending[k] = (pending[k] || 0) + p[k];
    saveTimer = setTimeout(flush, 5000);
  }
}

const api = { addPoints, speak };

// ---------- leaderboard ----------
async function showBoard() {
  stopCurrent();
  show("board-screen");
  const list = $("#board-list");
  list.innerHTML = "<li>Loading…</li>";
  try {
    let rows;
    if (fb) {
      await flush();
      const { collection, query, orderBy, limit, getDocs } = fb.fs;
      const snap = await getDocs(query(collection(fb.db, "users"), orderBy("totalPoints", "desc"), limit(10)));
      rows = snap.docs.map((d) => ({ name: d.data().name || "Player", pts: d.data().totalPoints || 0, me: d.id === user.uid }));
    } else {
      rows = [{ name: user.name, pts: profile.totalPoints, me: true }];
    }
    list.innerHTML =
      rows.map((r, i) => `<li class="${r.me ? "me" : ""}"><span>${["🥇", "🥈", "🥉"][i] || i + 1}</span><span>${esc(r.name)}</span><b>⭐ ${r.pts}</b></li>`).join("") ||
      "<li>No scores yet</li>";
  } catch (e) {
    list.innerHTML = `<li>Could not load scores: ${esc(e.message)}</li>`;
  }
}

// ---------- auth ----------
const ERR = {
  "auth/invalid-credential": "Wrong email or password.",
  "auth/wrong-password": "Wrong email or password.",
  "auth/user-not-found": "No account with that email. Try Create account.",
  "auth/email-already-in-use": "That email already has an account. Try Sign in.",
  "auth/weak-password": "Password needs at least 6 letters.",
  "auth/invalid-email": "That email does not look right.",
  "auth/popup-closed-by-user": "The sign-in window was closed.",
  "auth/unauthorized-domain": "Add this website to Firebase > Authentication > Authorized domains."
};
function authMsg(text, ok = false) {
  const m = $("#auth-msg");
  m.textContent = text;
  m.className = ok ? "msg ok" : "msg";
}
const authError = (e) => authMsg(ERR[e.code] || e.message);

async function initFirebase() {
  const [appM, authM, fsM] = await Promise.all([
    import(FB + "firebase-app.js"),
    import(FB + "firebase-auth.js"),
    import(FB + "firebase-firestore.js")
  ]);
  const app = appM.initializeApp(firebaseConfig);
  fb = { auth: authM.getAuth(app), db: fsM.getFirestore(app), a: authM, fs: fsM };
  authM.onAuthStateChanged(fb.auth, (u) => {
    if (u) onSignedIn(u).catch(authError);
    else { user = null; show("auth-screen"); }
  });
}

async function onSignedIn(u) {
  const { doc, getDoc, setDoc, serverTimestamp } = fb.fs;
  const ref = doc(fb.db, "users", u.uid);
  const snap = await getDoc(ref);
  const fallback = u.displayName || (u.email || "Player").split("@")[0];
  if (snap.exists()) {
    const d = snap.data();
    user = { uid: u.uid, name: d.name || fallback };
    profile = { totalPoints: d.totalPoints || 0, games: d.games || {} };
  } else {
    user = { uid: u.uid, name: (signupName || fallback).slice(0, 20) };
    profile = { totalPoints: 0, games: {} };
    await setDoc(ref, { name: user.name, totalPoints: 0, games: {}, createdAt: serverTimestamp() });
  }
  authMsg("");
  enterMenu();
}

$("#auth-form").onsubmit = async (e) => {
  e.preventDefault();
  if (!fb) return;
  authMsg("Signing in…", true);
  try {
    await fb.a.signInWithEmailAndPassword(fb.auth, $("#auth-email").value.trim(), $("#auth-pass").value);
  } catch (err) { authError(err); }
};

$("#signup-btn").onclick = async () => {
  if (!fb) return;
  const name = $("#auth-name").value.trim();
  if (!name) return authMsg("Type a nickname first.");
  signupName = name;
  authMsg("Creating account…", true);
  try {
    const cred = await fb.a.createUserWithEmailAndPassword(fb.auth, $("#auth-email").value.trim(), $("#auth-pass").value);
    await fb.a.updateProfile(cred.user, { displayName: name });
  } catch (err) { authError(err); }
};

$("#google-btn").onclick = async () => {
  if (!fb) return;
  try {
    await fb.a.signInWithPopup(fb.auth, new fb.a.GoogleAuthProvider());
  } catch (err) { authError(err); }
};

$("#offline-btn").onclick = () => {
  const name = $("#offline-name").value.trim() || "Player";
  const saved = JSON.parse(localStorage.getItem("fq_local") || "null");
  user = { uid: "local", name };
  profile = saved && saved.name === name ? saved.profile : { totalPoints: 0, games: {} };
  enterMenu();
};

$("#signout-btn").onclick = async () => {
  stopCurrent();
  await flush();
  if (fb) await fb.a.signOut(fb.auth);
  else { user = null; show("auth-screen"); }
};

$("#back-btn").onclick = () => { stopCurrent(); flush(); enterMenu(); };
$("#board-btn").onclick = showBoard;
$("#board-back").onclick = enterMenu;
document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && flush());

// ---------- start ----------
show("auth-screen");
if (configured) {
  $("#offline-box").hidden = true;
  initFirebase().catch((e) => authMsg("Could not load Firebase: " + e.message));
} else {
  $("#auth-form").hidden = true;
  const saved = JSON.parse(localStorage.getItem("fq_local") || "null");
  if (saved) $("#offline-name").value = saved.name;
}
