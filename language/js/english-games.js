// English games (reading and grammar). Data is in languages/en.js.
import { esc, pick, shuffle, deck, runQuiz } from "./util.js";
import { runJet } from "./jet.js";
import {
  STORIES, GRAMMAR_QS, VERBS, ADJECTIVES, NOUNS, SPOT, SUBJECTS, THINGS, FEELINGS, PRAISE
} from "./languages/en.js";

const quiz = (el, api, id, makeRound, total = 10) => runQuiz(el, api, id, makeRound, total, PRAISE);
const sentenceHtml = (s) => esc(s).replace("___", '<span class="blank">___</span>');
const stopSpeech = () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); };

// A small "pick one" screen. choices: [{ id, label }]
function chooser(el, title, hint, choices, onPick) {
  el.innerHTML = `
    <div class="quiz">
      <h2>${title}</h2>
      <p>${hint}</p>
      <div class="chips">${choices.map((c) => `<button class="chip" data-id="${esc(c.id)}">${esc(c.label)}</button>`).join("")}</div>
    </div>`;
  el.querySelectorAll(".chip").forEach((b) => (b.onclick = () => onPick(b.dataset.id)));
}

// Word types used by Word Sort and Word Jet.
const POS = [
  { id: "verb", label: "Action word (verb)", words: VERBS },
  { id: "adj", label: "Describing word (adjective)", words: ADJECTIVES },
  { id: "noun", label: "Naming word (noun)", words: NOUNS }
];

// ---------- 1. Story Time: read, then answer ----------
function startStory(el, api) {
  let stop = null;
  const storyHtml = (st) => st.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  chooser(el, "📖 Story Time", "Pick a story to read:",
    STORIES.map((s) => ({ id: s.id, label: `${s.emoji} ${s.title}` })),
    (id) => {
      const st = STORIES.find((s) => s.id === id);
      el.innerHTML = `
        <div class="quiz">
          <h2>${st.emoji} ${esc(st.title)}</h2>
          <div class="story-text">${storyHtml(st)}</div>
          <button class="say read-aloud">🔊 Read to me</button>
          <button class="big go">I have read it! Start the questions</button>
        </div>`;
      el.querySelector(".read-aloud").onclick = () => api.speak(st.paragraphs.join(" "));
      el.querySelector(".go").onclick = () => {
        stopSpeech();
        stop = quiz(el, api, "story", (i) => {
          const q = st.questions[i];
          return {
            prompt: `<div class="emoji">${st.emoji}</div>
              <div class="q-text">${esc(q.q)}</div>
              <details class="story"><summary>📖 Read the story again</summary><div class="story-text">${storyHtml(st)}</div></details>`,
            options: shuffle(q.options),
            answer: q.answer,
            say: q.q
          };
        }, st.questions.length);
      };
    });
  return () => stop && stop();
}

// ---------- 2. Grammar Quiz ----------
function startGrammar(el, api) {
  const next = deck(GRAMMAR_QS);
  return quiz(el, api, "grammar", () => {
    const g = next();
    return {
      prompt: `<div class="emoji">✏️</div><div class="q-text">${esc(g.q)}</div>` +
        (g.s ? `<div class="sentence" dir="auto">${sentenceHtml(g.s)}</div>` : ""),
      options: shuffle(g.options),
      answer: g.answer,
      say: g.s ? `${g.q} ${g.s.replace("___", "blank")}` : g.q
    };
  });
}

// ---------- 3. Spot the Word: find the verb, adjective or noun ----------
function startSpot(el, api) {
  const next = deck(SPOT);
  return quiz(el, api, "spot", () => {
    const s = next();
    const kind = pick(s.adj ? ["verb", "adj", "noun"] : ["verb"]);
    let answer, wrong, question;
    if (kind === "verb") {
      answer = s.verb;
      wrong = shuffle([...s.nouns, ...(s.adj ? [s.adj] : [])]).slice(0, 2);
      question = "Which word is the action word (verb)?";
    } else if (kind === "adj") {
      answer = s.adj;
      wrong = [pick(s.nouns), s.verb];
      question = "Which word is the describing word (adjective)?";
    } else {
      answer = pick(s.nouns);
      wrong = [s.verb, s.adj];
      question = "Which word is a naming word (noun)?";
    }
    return {
      prompt: `<div class="emoji">🔎</div><div class="q-text">${esc(question)}</div><div class="sentence" dir="auto">${esc(s.text)}</div>`,
      options: shuffle([answer, ...wrong]),
      answer,
      say: `${question} ${s.text}`
    };
  });
}

// ---------- 4. Word Sort: what kind of word is it? ----------
function startWordSort(el, api) {
  const next = deck(POS.flatMap((p) => p.words.map((w) => ({ w, pos: p }))));
  return quiz(el, api, "wordsort", () => {
    const it = next();
    return {
      prompt: `<div class="emoji">🧺</div><div class="q-text">What kind of word is this?</div><div class="pick-word">${esc(it.w)}</div>`,
      options: POS.map((p) => p.label),
      answer: it.pos.label,
      say: it.w
    };
  });
}

// ---------- shared: has / have / is / are / am sentences ----------
function agreement() {
  const s = pick(SUBJECTS);
  if (Math.random() < 0.5) {
    const ans = s.kind === "one" ? "has" : "have";
    const wrongs = [ans === "has" ? "have" : "has", "having"];
    return { text: `${s.text} ___ ${pick(THINGS)}.`, ans, wrongs, extra: pick(["is", "are", "am"]) };
  }
  const ans = s.kind === "I" ? "am" : s.kind === "one" ? "is" : "are";
  const wrongs = ["is", "are", "am"].filter((w) => w !== ans);
  return { text: `${s.text} ___ ${pick(FEELINGS)}.`, ans, wrongs, extra: null };
}

// ---------- 5. Has, Have, Is, Are, Am: fill the blank ----------
function startHelpers(el, api) {
  return quiz(el, api, "helpers", () => {
    const a = agreement();
    const options = a.extra ? [a.ans, a.wrongs[0], a.extra] : [a.ans, ...a.wrongs];
    return {
      prompt: `<div class="emoji">🧩</div><div class="q-text">Pick the right word.</div><div class="sentence" dir="auto">${sentenceHtml(a.text)}</div>`,
      options: shuffle(options),
      answer: a.ans,
      say: a.text.replace("___", "blank"),
      sayAfter: a.text.replace("___", a.ans)
    };
  });
}

// ---------- 6. Fix the Sentence: pick the correct sentence ----------
function startFix(el, api) {
  return quiz(el, api, "fixit", () => {
    const a = agreement();
    const fill = (w) => a.text.replace("___", w);
    const correct = fill(a.ans);
    return {
      prompt: `<div class="emoji">✅</div><div class="q-text">Which sentence is correct?</div>`,
      options: shuffle([correct, ...a.wrongs.map(fill)]),
      answer: correct,
      sayAfter: correct
    };
  });
}

// ---------- 7. Word Jet: shoot the right kind of word ----------
function startWordJet(el, api) {
  let stop = null;
  chooser(el, "✈️ Word Jet", "Which words will you shoot?",
    POS.map((p) => ({ id: p.id, label: p.label })),
    (id) => {
      const target = POS.find((p) => p.id === id);
      const nextRight = deck(target.words);
      const otherWords = POS.filter((p) => p.id !== id).flatMap((p) => p.words);
      stop = runJet(el, api, {
        gameId: "wordjet",
        praise: PRAISE,
        nextWave: () => {
          const right = nextRight();
          const wrong = shuffle(otherWords).slice(0, 2);
          return {
            hud: `Shoot: ${target.label}`,
            choices: [{ text: right, correct: true }, ...wrong.map((w) => ({ text: w, correct: false }))],
            onRight: () => api.speak(right),
            onWrong: () => api.sayCorrect(right)
          };
        }
      });
    });
  return () => stop && stop();
}

// ---------- registry ----------
export const ENGLISH_GAMES = {
  story: { title: "Story Time", emoji: "📖", desc: "Read and answer", start: startStory },
  grammar: { title: "Grammar Quiz", emoji: "✏️", desc: "Verbs, adjectives, has/have", start: startGrammar },
  spot: { title: "Spot the Word", emoji: "🔎", desc: "Find the verb or adjective", start: startSpot },
  wordsort: { title: "Word Sort", emoji: "🧺", desc: "Verb, adjective or noun?", start: startWordSort },
  helpers: { title: "Has, Have, Is, Are", emoji: "🧩", desc: "Fill the blank", start: startHelpers },
  fixit: { title: "Fix the Sentence", emoji: "✅", desc: "Pick the correct sentence", start: startFix },
  wordjet: { title: "Word Jet", emoji: "✈️", desc: "Shoot the right words!", start: startWordJet }
};
