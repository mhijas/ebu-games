// The chosen language: { code, label, flag, voice, CATEGORIES, ALL_WORDS, SENTENCES, ALPHABET, LETTERS, ARTICLES, PRAISE }
// Words are { en, word, emoji }. "en2fr" = English -> chosen language, "fr2en" = the other way.
let L = null;
export function setLanguage(lang) { L = lang; }

// ---------- helpers ----------
import { esc, rand, pick, shuffle, others, deck, runQuiz as baseQuiz } from "./util.js";
import { runJet } from "./jet.js";
export { esc };

function runQuiz(el, api, gameId, makeRound, total = 10) {
  return baseQuiz(el, api, gameId, makeRound, total, L.PRAISE);
}
const stripArticle = (word) => (L.ARTICLES ? word.replace(L.ARTICLES, "") : word);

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
  let stop = null;
  setupScreen(el, "✈️ Jet Fighter: shoot the right word!", (_cat, dir) => {
    const nextTarget = deck(L.ALL_WORDS);
    stop = runJet(el, api, {
      praise: L.PRAISE,
      nextWave: () => {
        const target = nextTarget();
        const picks = shuffle([target, ...others(L.ALL_WORDS, target, 2)]);
        return {
          hud: dir === "en2fr" ? `Shoot: ${target.emoji} ${target.en}` : `Shoot: ${L.flag} ${target.word}`,
          choices: picks.map((w) => ({ text: dir === "en2fr" ? w.word : w.en, correct: w === target })),
          onStart: () => { if (dir === "fr2en") api.speak(target.word); },
          onRight: () => api.speak(target.word),
          onWrong: () => (dir === "en2fr" ? api.sayCorrect(target.word, L.voice) : api.sayCorrect(target.en, "en-US", target.word))
        };
      }
    });
  }, false);
  return () => stop && stop();
}

// ---------- registry ----------
export const GAMES = {
  letters: { title: "Missing Letter", emoji: "🔤", desc: "Find the missing letter", start: startLetters },
  translate: { title: "Translate", emoji: "🔁", desc: "Translate words", start: startTranslate },
  sentences: { title: "Fill the Sentence", emoji: "📝", desc: "Pick the missing word", start: startSentences },
  jet: { title: "Jet Fighter", emoji: "✈️", desc: "Shoot the right word!", start: startJet }
};
