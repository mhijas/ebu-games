// The chosen language: { code, label, flag, voice, CATEGORIES, ALL_WORDS, SENTENCES, ALPHABET, LETTERS, ARTICLES, PRAISE }
// Words are { en, word, emoji }. "en2fr" = English -> chosen language, "fr2en" = the other way.
let L = null;
export function setLanguage(lang) { L = lang; }

// ---------- helpers ----------
export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const others = (pool, item, n) => shuffle(pool.filter((w) => w !== item)).slice(0, n);
const deck = (arr) => {
  let d = [];
  return () => {
    if (!d.length) d = shuffle(arr);
    return d.pop();
  };
};
const stripArticle = (word) => (L.ARTICLES ? word.replace(L.ARTICLES, "") : word);

// ---------- generic multiple-choice round runner ----------
// makeRound() -> { prompt (html), options [strings], answer, say?, sayAfter? }
function runQuiz(el, api, gameId, makeRound, total = 10) {
  let i = 0, score = 0, timer = null;

  function next() {
    if (i >= total) return finish();
    const r = makeRound();
    let locked = false;
    el.innerHTML = `
      <div class="quiz">
        <div class="progress">Question ${i + 1} / ${total} · ⭐ ${score}</div>
        <div class="prompt">${r.prompt}</div>
        ${r.say ? '<button class="say" title="Listen">🔊</button>' : ""}
        <div class="options">${r.options.map((o) => `<button class="opt" dir="auto">${esc(o)}</button>`).join("")}</div>
        <div class="feedback"></div>
      </div>`;
    if (r.say) el.querySelector(".say").onclick = () => api.speak(r.say);
    const btns = [...el.querySelectorAll(".opt")];
    btns.forEach((b, idx) => {
      b.onclick = () => {
        if (locked) return;
        locked = true;
        const fbk = el.querySelector(".feedback");
        btns.forEach((x, j) => r.options[j] === r.answer && x.classList.add("right"));
        let wait = 1700;
        if (r.options[idx] === r.answer) {
          score += 10;
          api.addPoints(gameId, 10);
          api.tone("right");
          fbk.textContent = pick(L.PRAISE);
          fbk.className = "feedback good";
          if (r.sayAfter) api.speak(r.sayAfter);
        } else {
          b.classList.add("wrong");
          api.tone("wrong");
          fbk.textContent = `Oops! The correct answer is: ${r.answer}`;
          fbk.className = "feedback bad";
          api.sayCorrect(r.answer, r.answerLang || L.voice, r.sayAfter);
          wait = 3800; // time to hear the narration
        }
        i++;
        timer = setTimeout(next, wait);
      };
    });
  }

  function finish() {
    const right = score / 10;
    el.innerHTML = `
      <div class="quiz">
        <h2>${right >= total * 0.7 ? "🏆" : "👏"} ${right >= total * 0.7 ? "Champion!" : "Well done!"}</h2>
        <p class="big-text">${right} / ${total}</p>
        <p>You earned ⭐ ${score} stars</p>
        <button class="big again">Play again</button>
      </div>`;
    el.querySelector(".again").onclick = () => { i = 0; score = 0; next(); };
  }

  next();
  return () => clearTimeout(timer);
}

// ---------- Game 1: missing letter ----------
function startLetters(el, api) {
  const wordPool = L.ALL_WORDS.filter((w) => /^[\p{L}-]+$/u.test(stripArticle(w.word)) && stripArticle(w.word).length >= 3);
  const nextWord = deck(wordPool);

  return runQuiz(el, api, "letters", () => {
    if (Math.random() < 0.35) {
      // alphabet sequence: A B _ D E
      const start = rand(0, L.ALPHABET.length - 5);
      const seq = L.ALPHABET.slice(start, start + 5).split("");
      const k = rand(0, 4);
      const answer = seq[k];
      seq[k] = "_";
      const opts = shuffle([answer, ...others(L.ALPHABET.split(""), answer, 3)]);
      return {
        prompt: `<div class="emoji">🔤</div><div class="big-text" dir="auto">${seq.join(" ")}</div><p>Which letter is missing?</p>`,
        options: opts,
        answer,
        sayAfter: L.ALPHABET.slice(start, start + 5).split("").join(", ")
      };
    }
    // word with a missing letter: ch_t
    const item = nextWord();
    const core = stripArticle(item.word);
    const spots = [...core].map((c, idx) => (/\p{L}/u.test(c) ? idx : -1)).filter((x) => x >= 0);
    const k = pick(spots);
    const letters = [...core];
    const answer = letters[k];
    letters[k] = "_";
    const opts = shuffle([answer, ...others(L.LETTERS.split(""), answer, 3)]);
    return {
      prompt: `<div class="emoji">${item.emoji}</div><div class="big-text" dir="auto">${esc(letters.join(""))}</div><p>${esc(item.en)} · Which letter is missing?</p>`,
      options: opts,
      answer,
      say: item.word,
      sayAfter: item.word
    };
  });
}

// ---------- setup screen: category + direction ----------
function setupScreen(el, title, onStart, withCategory = true) {
  let cat = "all", dir = "en2fr";
  const cats = [["all", "🌈 Everything"], ...Object.entries(L.CATEGORIES).map(([k, c]) => [k, c.label])];
  el.innerHTML = `
    <div class="quiz">
      <h2>${title}</h2>
      ${withCategory ? `<p>Pick a topic:</p><div class="chips cats">${cats
        .map(([k, l]) => `<button class="chip${k === cat ? " on" : ""}" data-v="${k}">${esc(l)}</button>`)
        .join("")}</div>` : ""}
      <p>Pick a way:</p>
      <div class="chips dirs">
        <button class="chip on" data-v="en2fr">🇬🇧 English → ${L.flag} ${L.label}</button>
        <button class="chip" data-v="fr2en">${L.flag} ${L.label} → 🇬🇧 English</button>
      </div>
      <button class="big go">▶ Start</button>
    </div>`;
  const bindChips = (sel, set) =>
    el.querySelectorAll(`${sel} .chip`).forEach((b) => {
      b.onclick = () => {
        el.querySelectorAll(`${sel} .chip`).forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        set(b.dataset.v);
      };
    });
  if (withCategory) bindChips(".cats", (v) => (cat = v));
  bindChips(".dirs", (v) => (dir = v));
  el.querySelector(".go").onclick = () => onStart(cat, dir);
}

// ---------- Game 2: translate words ----------
function startTranslate(el, api) {
  let stop = null;
  setupScreen(el, "🔁 Translate the word", (cat, dir) => {
    const pool = cat === "all" ? L.ALL_WORDS : L.CATEGORIES[cat].words;
    const nextItem = deck(pool);
    stop = runQuiz(el, api, "translate", () => {
      const item = nextItem();
      const wrong = others(pool, item, 3);
      if (dir === "en2fr") {
        return {
          prompt: `<div class="emoji">${item.emoji}</div><div class="big-text" dir="auto">${esc(item.en)}</div><p>How do you say it in ${L.label}?</p>`,
          options: shuffle([item, ...wrong].map((w) => w.word)),
          answer: item.word,
          sayAfter: item.word
        };
      }
      return {
        prompt: `<div class="emoji">${L.flag}</div><div class="big-text" dir="auto">${esc(item.word)}</div><p>What does it mean in English?</p>`,
        options: shuffle([item, ...wrong].map((w) => w.en)),
        answer: item.en,
        answerLang: "en-US",
        say: item.word
      };
    });
  });
  return () => stop && stop();
}

// ---------- Game 3: fill the sentence ----------
function startSentences(el, api) {
  const nextS = deck(L.SENTENCES);
  return runQuiz(el, api, "sentences", () => {
    const s = nextS();
    const shown = esc(s.text).replace("___", '<span class="blank">___</span>');
    return {
      prompt: `<div class="emoji">📝</div><div class="big-text" dir="auto">${shown}</div>
               <details><summary>💡 Hint</summary>${esc(s.en)}</details>`,
      options: shuffle(s.options),
      answer: s.answer,
      sayAfter: s.text.replace("___", s.answer)
    };
  });
}

// ---------- Game 4: fighter jet ----------
function startJet(el, api) {
  let raf = 0, timers = [], cleanupFns = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  setupScreen(el, "✈️ Jet Fighter: shoot the right word!", (_cat, dir) => play(dir), false);

  function play(dir) {
    cancelAnimationFrame(raf);
    cleanupFns.forEach((fn) => fn());
    cleanupFns = [];
    el.innerHTML = `
      <div class="jet-wrap">
        <div class="jet-top"><span class="jet-target"></span><span class="jet-stats"></span></div>
        <canvas width="480" height="640"></canvas>
        <div class="jet-controls">
          <button data-k="left">◀</button><button data-k="fire">🔥</button><button data-k="right">▶</button>
        </div>
        <p>⌨️ Arrows to move, Space to shoot. 📱 Drag to move, quick tap to shoot.</p>
      </div>`;
    const cv = el.querySelector("canvas");
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    const targetEl = el.querySelector(".jet-target");
    const statsEl = el.querySelector(".jet-stats");

    const jet = { x: W / 2, y: H - 60 };
    const keys = { left: false, right: false };
    let bullets = [], words = [], sparks = [], msg = null;
    let target = null, score = 0, lives = 3, hits = 0, lastShot = 0, running = true, last = 0, waveLock = false, waveDelay = 600;
    const stars = Array.from({ length: 60 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: Math.random() * 2 + 0.5 }));
    const nextTarget = deck(L.ALL_WORDS);
    const speed = () => 0.7 + Math.min(hits, 20) * 0.08;
    const label = (w) => (dir === "en2fr" ? w.word : w.en);

    function updateHud() {
      targetEl.textContent = dir === "en2fr" ? `Shoot: ${target.emoji} ${target.en}` : `Shoot: ${L.flag} ${target.word}`;
      statsEl.textContent = `⭐ ${score}  ${"❤️".repeat(lives)}`;
    }

    function wave() {
      waveLock = false;
      target = nextTarget();
      const choices = shuffle([target, ...others(L.ALL_WORDS, target, 2)]);
      const lanes = shuffle([90, 240, 390]);
      ctx.font = "bold 18px sans-serif";
      words = choices.map((w, i) => {
        const text = label(w);
        const width = ctx.measureText(text).width + 22;
        const x = Math.max(width / 2 + 4, Math.min(W - width / 2 - 4, lanes[i]));
        return { text, x, y: -20 - Math.random() * 60, w: width, correct: w === target };
      });
      if (dir === "fr2en") api.speak(target.word);
      updateHud();
    }

    function boom(x, y, color) {
      for (let i = 0; i < 18; i++)
        sparks.push({ x, y, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.5) * 6, life: 30, color });
    }

    function shoot(now = performance.now()) {
      if (!running || now - lastShot < 220) return;
      lastShot = now;
      bullets.push({ x: jet.x, y: jet.y - 24 });
    }

    function wrongSound() {
      api.tone("wrong");
      if (dir === "en2fr") api.sayCorrect(target.word, L.voice);
      else api.sayCorrect(target.en, "en-US", target.word);
    }

    function loseLife(text) {
      lives--;
      msg = { text, t: 90 };
      updateHud();
      if (lives <= 0) gameOver();
    }

    function update(f) {
      if (keys.left) jet.x -= 6 * f;
      if (keys.right) jet.x += 6 * f;
      jet.x = Math.max(24, Math.min(W - 24, jet.x));
      stars.forEach((s) => { s.y += s.s * f; if (s.y > H) { s.y = 0; s.x = Math.random() * W; } });
      bullets.forEach((b) => (b.y -= 10 * f));
      bullets = bullets.filter((b) => b.y > -10);
      words.forEach((w) => (w.y += speed() * f));

      for (const b of bullets) {
        for (const w of words) {
          if (!w.dead && Math.abs(b.x - w.x) < w.w / 2 && Math.abs(b.y - w.y) < 18) {
            w.dead = true; b.dead = true;
            if (w.correct) {
              hits++; score += 10;
              api.addPoints("jet", 10);
              api.tone("right");
              api.speak(target.word);
              boom(w.x, w.y, "#ffd23f");
              msg = { text: pick(L.PRAISE), t: 50 };
              words.forEach((o) => (o.dead = true));
              updateHud();
            } else {
              boom(w.x, w.y, "#ff4d5e");
              wrongSound();
              loseLife(`❌ "${w.text}" is wrong`);
            }
          }
        }
      }
      bullets = bullets.filter((b) => !b.dead);

      for (const w of words) {
        if (!w.dead && w.y > H - 95) {
          w.dead = true;
          if (w.correct) {
            wrongSound();
            loseLife(`It was: ${w.text}`);
            words.forEach((o) => (o.dead = true));
            waveDelay = 3000; // let the narration finish
          }
        }
      }
      words = words.filter((w) => !w.dead);
      if (running && !words.length && !waveLock) {
        waveLock = true;
        later(wave, waveDelay);
        waveDelay = 600;
      }

      sparks.forEach((p) => { p.x += p.vx * f; p.y += p.vy * f; p.life -= f; });
      sparks = sparks.filter((p) => p.life > 0);
      if (msg && (msg.t -= f) <= 0) msg = null;
    }

    function drawJet() {
      ctx.save();
      ctx.translate(jet.x, jet.y);
      ctx.fillStyle = "#ff8a00";
      ctx.beginPath(); ctx.moveTo(-6, 22); ctx.lineTo(0, 34 + Math.random() * 8); ctx.lineTo(6, 22); ctx.fill();
      ctx.fillStyle = "#c9d6ff";
      ctx.beginPath();
      ctx.moveTo(0, -26); ctx.lineTo(8, -4); ctx.lineTo(26, 10); ctx.lineTo(26, 16); ctx.lineTo(8, 12);
      ctx.lineTo(10, 22); ctx.lineTo(-10, 22); ctx.lineTo(-8, 12); ctx.lineTo(-26, 16); ctx.lineTo(-26, 10);
      ctx.lineTo(-8, -4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#2b6cff";
      ctx.beginPath(); ctx.ellipse(0, -6, 4, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function draw() {
      ctx.fillStyle = "#0b1636"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#fff";
      stars.forEach((s) => ctx.fillRect(s.x, s.y, s.s, s.s));
      ctx.fillStyle = "#ff4d5e33"; ctx.fillRect(0, H - 95, W, 2);
      ctx.font = "bold 18px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      words.forEach((w) => {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.roundRect(w.x - w.w / 2, w.y - 18, w.w, 36, 18); ctx.fill();
        ctx.fillStyle = "#1f2a44"; ctx.fillText(w.text, w.x, w.y + 1);
      });
      ctx.fillStyle = "#ffd23f";
      bullets.forEach((b) => ctx.fillRect(b.x - 2, b.y - 8, 4, 12));
      sparks.forEach((p) => { ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y, 4, 4); });
      drawJet();
      if (msg) {
        ctx.font = "bold 26px sans-serif"; ctx.fillStyle = "#ffd23f";
        ctx.fillText(msg.text, W / 2, H / 2);
      }
    }

    function loop(t) {
      const f = Math.min(3, (t - (last || t)) / 16.67);
      last = t;
      update(f);
      draw();
      if (running) raf = requestAnimationFrame(loop);
    }

    function gameOver() {
      running = false;
      cancelAnimationFrame(raf);
      later(() => {
        draw();
        ctx.fillStyle = "#000a"; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#fff"; ctx.font = "bold 34px sans-serif";
        ctx.fillText("Game over !", W / 2, H / 2 - 30);
        ctx.font = "bold 24px sans-serif";
        ctx.fillText(`⭐ ${score} stars`, W / 2, H / 2 + 14);
        const again = document.createElement("button");
        again.className = "big";
        again.textContent = "Play again";
        again.style.maxWidth = "480px";
        again.onclick = () => play(dir);
        el.querySelector(".jet-wrap").appendChild(again);
      }, 50);
    }

    // controls
    const onKey = (down) => (e) => {
      if (e.code === "ArrowLeft") keys.left = down;
      else if (e.code === "ArrowRight") keys.right = down;
      else if (e.code === "Space") { if (down) shoot(); }
      else return;
      e.preventDefault();
    };
    const kd = onKey(true), ku = onKey(false);
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup", ku);
    cleanupFns.push(() => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); });

    const toCanvasX = (e) => {
      const r = cv.getBoundingClientRect();
      return ((e.clientX - r.left) * W) / r.width;
    };
    // Drag or hold = move only. A quick tap = shoot.
    let press = null;
    cv.addEventListener("pointerdown", (e) => {
      press = { t: performance.now(), x: e.clientX, y: e.clientY, moved: false };
      cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener("pointermove", (e) => {
      if (!press) return;
      if (Math.hypot(e.clientX - press.x, e.clientY - press.y) > 10) press.moved = true;
      if (press.moved) jet.x = toCanvasX(e);
    });
    cv.addEventListener("pointerup", () => {
      if (press && !press.moved && performance.now() - press.t < 250) shoot();
      press = null;
    });
    cv.addEventListener("pointercancel", () => (press = null));
    el.querySelectorAll(".jet-controls button").forEach((b) => {
      const k = b.dataset.k;
      b.addEventListener("pointerdown", (e) => { e.preventDefault(); k === "fire" ? shoot() : (keys[k] = true); });
      ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, () => k !== "fire" && (keys[k] = false)));
    });

    wave();
    raf = requestAnimationFrame(loop);
  }

  return () => {
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    cleanupFns.forEach((fn) => fn());
  };
}

// ---------- registry ----------
export const GAMES = {
  letters: { title: "Missing Letter", emoji: "🔤", desc: "Find the missing letter", start: startLetters },
  translate: { title: "Translate", emoji: "🔁", desc: "Translate words", start: startTranslate },
  sentences: { title: "Fill the Sentence", emoji: "📝", desc: "Pick the missing word", start: startSentences },
  jet: { title: "Jet Fighter", emoji: "✈️", desc: "Shoot the right word!", start: startJet }
};
