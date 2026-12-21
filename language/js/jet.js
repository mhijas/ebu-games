import { shuffle, pick } from "./util.js";

// The Jet Fighter engine. Every language and topic uses this one engine.
// nextWave() -> {
//   hud: "text shown on top",
//   choices: [{ text, correct }],      // exactly one is correct
//   onStart?(), onRight?(), onWrong?() // speech hooks
// }
// Returns a stop() function.
export function runJet(el, api, { nextWave, praise = ["🎯 Bravo!"], gameId = "jet" }) {
  let raf = 0, timers = [], cleanupFns = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function play() {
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
    let cur = null, score = 0, lives = 3, hits = 0, lastShot = 0, running = true, last = 0, waveLock = false, waveDelay = 600;
    const stars = Array.from({ length: 60 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: Math.random() * 2 + 0.5 }));
    const speed = () => 0.7 + Math.min(hits, 20) * 0.08;

    function updateHud() {
      targetEl.textContent = cur ? cur.hud : "";
      statsEl.textContent = `⭐ ${score}  ${"❤️".repeat(lives)}`;
    }

    function wave() {
      waveLock = false;
      cur = nextWave();
      const lanes = shuffle([90, 240, 390]);
      ctx.font = "bold 18px sans-serif";
      words = shuffle(cur.choices).map((c, i) => {
        const width = ctx.measureText(c.text).width + 22;
        const x = Math.max(width / 2 + 4, Math.min(W - width / 2 - 4, lanes[i % 3]));
        return { text: c.text, x, y: -20 - Math.random() * 60, w: width, correct: c.correct };
      });
      if (cur.onStart) cur.onStart();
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
      if (cur && cur.onWrong) cur.onWrong();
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
              api.addPoints(gameId, 10);
              api.tone("right");
              if (cur.onRight) cur.onRight();
              boom(w.x, w.y, "#ffd23f");
              msg = { text: pick(praise), t: 50 };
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
        ctx.fillText("Game over!", W / 2, H / 2 - 30);
        ctx.font = "bold 24px sans-serif";
        ctx.fillText(`⭐ ${score} stars`, W / 2, H / 2 + 14);
        const again = document.createElement("button");
        again.className = "big";
        again.textContent = "Play again";
        again.style.maxWidth = "480px";
        again.onclick = play;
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

  play();

  return () => {
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    cleanupFns.forEach((fn) => fn());
  };
}
