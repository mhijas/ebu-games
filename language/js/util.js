// Small helpers and the multiple-choice runner shared by every game.

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const others = (pool, item, n) => shuffle(pool.filter((w) => w !== item)).slice(0, n);
// A shuffled deck: gives every item once before repeating.
export const deck = (arr) => {
  let d = [];
  return () => {
    if (!d.length) d = shuffle(arr);
    return d.pop();
  };
};

// ---------- generic multiple-choice round runner ----------
// makeRound(i) -> { prompt (html), options [strings], answer, say?, sayAfter?, answerLang? }
export function runQuiz(el, api, gameId, makeRound, total = 10, praise = ["🎉 Bravo!"]) {
  let i = 0, score = 0, timer = null;

  function next() {
    if (i >= total) return finish();
    const r = makeRound(i);
    let locked = false;
    const long = r.options.some((o) => o.length > 24);
    el.innerHTML = `
      <div class="quiz">
        <div class="progress">Question ${i + 1} / ${total} · ⭐ ${score}</div>
        <div class="prompt">${r.prompt}</div>
        ${r.say ? '<button class="say" title="Listen">🔊</button>' : ""}
        <div class="options${long ? " long" : ""}">${r.options.map((o) => `<button class="opt" dir="auto">${esc(o)}</button>`).join("")}</div>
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
          fbk.textContent = pick(praise);
          fbk.className = "feedback good";
          if (r.sayAfter) api.speak(r.sayAfter);
        } else {
          b.classList.add("wrong");
          api.tone("wrong");
          fbk.textContent = `Oops! The correct answer is: ${r.answer}`;
          fbk.className = "feedback bad";
          api.sayCorrect(r.answer, r.answerLang, r.sayAfter);
          wait = 3800 + Math.min(r.answer.length * 70, 5000); // time to hear the narration
        }
        i++;
        timer = setTimeout(next, wait);
      };
    });
  }

  function finish() {
    const right = score / 10;
    const good = right >= total * 0.7;
    el.innerHTML = `
      <div class="quiz">
        <h2>${good ? "🏆 Champion!" : "👏 Well done!"}</h2>
        <p class="big-text">${right} / ${total}</p>
        <p>You earned ⭐ ${score} stars</p>
        <button class="big again">Play again</button>
      </div>`;
    el.querySelector(".again").onclick = () => { i = 0; score = 0; next(); };
  }

  next();
  return () => clearTimeout(timer);
}
