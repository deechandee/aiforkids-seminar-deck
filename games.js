/* ==========================================================================
   AI FOR KIDS — LIVE GAMES, CONFETTI, AMBIENT CANVAS & WEB AUDIO SFX
   100% Offline-Ready, Zero External Dependencies
   ========================================================================== */

const DeckSFX = (() => {
  let ctx = null;
  let muted = false;

  function getCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur = 0.12, type = 'sine', gainVal = 0.12, delay = 0) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted: () => muted,
    click() { tone(620, 0.07, 'triangle', 0.08); },
    tick() { tone(880, 0.05, 'sine', 0.08); },
    pop() { tone(520, 0.08, 'sine', 0.1); tone(780, 0.1, 'triangle', 0.1, 0.05); },
    reveal() {
      tone(440, 0.14, 'triangle', 0.12, 0);
      tone(554.37, 0.14, 'triangle', 0.12, 0.08);
      tone(659.25, 0.18, 'triangle', 0.13, 0.16);
      tone(880, 0.28, 'sine', 0.14, 0.24);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => tone(n, 0.24, 'triangle', 0.14, i * 0.08));
    },
    score() { tone(740, 0.08, 'sine', 0.11); tone(1046, 0.12, 'triangle', 0.11, 0.06); },
    jump() { tone(320, 0.12, 'square', 0.06); tone(540, 0.12, 'triangle', 0.07, 0.04); },
    fail() { tone(220, 0.18, 'sawtooth', 0.08); tone(150, 0.25, 'sawtooth', 0.08, 0.12); }
  };
})();

/* ---------- Confetti Burst Engine ---------- */
const Confetti = (() => {
  let canvas, ctx, particles = [], raf = null;
  const colors = ['#8C52FF', '#38B4B2', '#FFB703', '#FF4D6D', '#4ADE80', '#FFFFFF', '#60A5FA'];

  function init() {
    canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
  }

  function burst(count = 140) {
    if (!canvas) init();
    const cx = canvas.width / 2;
    const cy = canvas.height * 0.45;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 11;
      particles.push({
        x: cx + (Math.random() - 0.5) * 120,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        w: 7 + Math.random() * 7,
        h: 4 + Math.random() * 5,
        color: colors[i % colors.length],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 12,
        life: 1
      });
    }
    if (!raf) loop();
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.life -= 0.011;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    particles = particles.filter(p => p.life > 0 && p.y < canvas.height + 40);
    if (particles.length > 0) {
      raf = requestAnimationFrame(loop);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      raf = null;
    }
  }

  return { init, burst };
})();

/* ---------- Subtle Ambient AI Neural Particles ---------- */
function initAmbientCanvas() {
  const c = document.getElementById('bg-canvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  let w, h, nodes = [];
  const resize = () => {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
    nodes = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.5 + Math.random() * 2.2,
      col: Math.random() > 0.5 ? 'rgba(140,82,255,0.45)' : 'rgba(56,180,178,0.45)'
    }));
  };
  resize();
  window.addEventListener('resize', resize);

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = a.col;
      ctx.fill();
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          ctx.strokeStyle = `rgba(140,82,255,${0.12 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }
  frame();
}

/* ==========================================================================
   SLIDE 10 LIVE PLAYABLE MINI-GAME ENGINE (A: Rocket, B: Cricket, C: Dino)
   ========================================================================== */
const MiniGameEngine = (() => {
  let raf = null;
  let activeGame = null;
  let canvas, ctx, scoreEl, helpEl;
  let keys = {};
  let mouseX = 350;
  let score = 0;
  let gameOver = false;

  // Game states
  let rocket = { x: 350, y: 320, w: 36, h: 46 };
  let stars = [], meteors = [];

  let glove = { x: 350, y: 330, w: 88, h: 24 };
  let balls = [], missed = 0;

  let dino = { x: 85, y: 295, vy: 0, w: 42, h: 48, grounded: true };
  let cacti = [], groundSpeed = 6, tickCount = 0;

  function bindInputs() {
    window.addEventListener('keydown', e => {
      if (!activeGame) return;
      keys[e.code] = true;
      if (activeGame === 'dino' && (e.code === 'Space' || e.code === 'ArrowUp')) {
        e.preventDefault();
        jumpDino();
      }
      if (gameOver && e.code === 'Space') {
        e.preventDefault();
        start(activeGame);
      }
    });
    window.addEventListener('keyup', e => { keys[e.code] = false; });
  }
  bindInputs();

  function jumpDino() {
    if (gameOver) { start('dino'); return; }
    if (dino.grounded) {
      dino.vy = -13.5;
      dino.grounded = false;
      DeckSFX.jump();
    }
  }

  function start(type) {
    stop();
    activeGame = type;
    canvas = document.getElementById('live-game-canvas');
    ctx = canvas.getContext('2d');
    canvas.width = 710;
    canvas.height = 390;
    scoreEl = document.getElementById('game-live-score');
    helpEl = document.getElementById('game-live-help');
    score = 0;
    gameOver = false;
    tickCount = 0;

    canvas.onmousemove = e => {
      const r = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - r.left) / r.width) * canvas.width;
    };
    canvas.onclick = () => {
      if (gameOver) { start(activeGame); return; }
      if (activeGame === 'dino') jumpDino();
    };

    if (type === 'rocket') {
      rocket = { x: 355, y: 320, w: 38, h: 48 };
      stars = []; meteors = [];
      helpEl.textContent = 'Controls: Move Mouse or ◀ ▶ Arrow Keys — Collect ⭐ AI Stars, Dodge ☄️ Meteors!';
    } else if (type === 'cricket') {
      glove = { x: 355, y: 336, w: 96, h: 24 };
      balls = []; missed = 0;
      helpEl.textContent = 'Controls: Move Mouse or ◀ ▶ Arrow Keys — Catch 🏏 Cricket Balls (+10) & Golden Sixers (+25)!';
    } else if (type === 'dino') {
      dino = { x: 90, y: 292, vy: 0, w: 44, h: 48, grounded: true };
      cacti = []; groundSpeed = 6.2;
      helpEl.textContent = 'Controls: Press SPACE, ▲ Up Arrow, or Click Canvas to Jump over Cyber Cacti!';
    }
    updateScore();
    loop();
  }

  function updateScore() {
    if (scoreEl) scoreEl.textContent = `SCORE: ${score}`;
  }

  function drawGameOver(subtitle) {
    ctx.fillStyle = 'rgba(10, 4, 28, 0.78)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#FFB703';
    ctx.font = '900 36px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER! 🏆', canvas.width / 2, 165);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 20px Poppins, sans-serif';
    ctx.fillText(`Final Score: ${score}  •  ${subtitle}`, canvas.width / 2, 208);
    ctx.fillStyle = '#38B4B2';
    ctx.font = '700 16px Poppins, sans-serif';
    ctx.fillText('Click anywhere or press SPACE to Play Again!', canvas.width / 2, 250);
  }

  function loop() {
    tickCount++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (activeGame === 'rocket') runRocket();
    else if (activeGame === 'cricket') runCricket();
    else if (activeGame === 'dino') runDino();

    if (!gameOver) {
      raf = requestAnimationFrame(loop);
    }
  }

  function runRocket() {
    // Space background
    const g = ctx.createLinearGradient(0, 0, 0, 390);
    g.addColorStop(0, '#0B0324');
    g.addColorStop(1, '#1B0B47');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 710, 390);

    // Twinkling stars
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    for (let i = 0; i < 28; i++) {
      const sx = (i * 97) % 710;
      const sy = ((i * 53) + tickCount * 2.5) % 390;
      ctx.fillRect(sx, sy, 2.5, 2.5);
    }

    if (keys['ArrowLeft']) mouseX = Math.max(30, mouseX - 9);
    if (keys['ArrowRight']) mouseX = Math.min(680, mouseX + 9);
    rocket.x += (mouseX - rocket.x) * 0.22;

    if (tickCount % 32 === 0) stars.push({ x: 35 + Math.random() * 640, y: -20, vy: 3.6 + Math.random() * 2 });
    if (tickCount % 44 === 0) meteors.push({ x: 35 + Math.random() * 640, y: -20, vy: 4.2 + Math.random() * 2.5, r: 16 + Math.random() * 9 });

    ctx.textAlign = 'center';
    ctx.font = '26px sans-serif';
    stars = stars.filter(s => {
      s.y += s.vy;
      ctx.fillText('⭐', s.x, s.y);
      if (Math.hypot(s.x - rocket.x, s.y - rocket.y) < 34) {
        score += 10; updateScore(); DeckSFX.score(); return false;
      }
      return s.y < 410;
    });

    meteors = meteors.filter(m => {
      m.y += m.vy;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = '#FF4D6D';
      ctx.fill();
      ctx.fillText('☄️', m.x, m.y + 8);
      if (Math.hypot(m.x - rocket.x, m.y - rocket.y) < m.r + 18) {
        gameOver = true; DeckSFX.fail();
      }
      return m.y < 420;
    });

    // Rocket flame + emoji
    ctx.font = '40px sans-serif';
    ctx.fillText('🚀', rocket.x, rocket.y + 12);

    if (gameOver) drawGameOver('Space AI Mission Complete!');
  }

  function runCricket() {
    const g = ctx.createLinearGradient(0, 0, 0, 390);
    g.addColorStop(0, '#0C2D48');
    g.addColorStop(0.65, '#14532D');
    g.addColorStop(1, '#166534');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 710, 390);

    // Stadium floodlights
    ctx.fillStyle = 'rgba(255, 224, 138, 0.14)';
    ctx.beginPath(); ctx.arc(120, 40, 90, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(590, 40, 90, 0, Math.PI * 2); ctx.fill();

    if (keys['ArrowLeft']) mouseX = Math.max(55, mouseX - 10);
    if (keys['ArrowRight']) mouseX = Math.min(655, mouseX + 10);
    glove.x += (mouseX - glove.x) * 0.25;

    if (tickCount % 38 === 0) {
      const golden = Math.random() < 0.22;
      balls.push({ x: 40 + Math.random() * 630, y: -15, vy: 4 + Math.random() * 2.6, golden });
    }

    // Lives bar
    ctx.fillStyle = '#fff';
    ctx.font = '700 16px Poppins, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Wickets Left: ${'🏏'.repeat(Math.max(0, 3 - missed))}`, 18, 30);

    // Keeper platform
    ctx.fillStyle = '#38B4B2';
    ctx.beginPath();
    ctx.roundRect(glove.x - glove.w / 2, glove.y, glove.w, glove.h, 12);
    ctx.fill();
    ctx.strokeStyle = '#FFB703';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#170044';
    ctx.font = '800 13px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AI KEEPER', glove.x, glove.y + 16);

    balls = balls.filter(b => {
      b.y += b.vy;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.golden ? 16 : 13, 0, Math.PI * 2);
      ctx.fillStyle = b.golden ? '#FFB703' : '#EF4444';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (b.y >= glove.y - 10 && b.y <= glove.y + 24 && Math.abs(b.x - glove.x) < glove.w / 2 + 12) {
        score += b.golden ? 25 : 10;
        updateScore();
        DeckSFX.score();
        return false;
      }
      if (b.y > 395) {
        missed++;
        DeckSFX.fail();
        if (missed >= 3) gameOver = true;
        return false;
      }
      return true;
    });

    if (gameOver) drawGameOver('Sri Lanka AI Cricket Champion!');
  }

  function runDino() {
    const g = ctx.createLinearGradient(0, 0, 0, 390);
    g.addColorStop(0, '#17053B');
    g.addColorStop(1, '#2D106A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 710, 390);

    // Ground track
    ctx.fillStyle = '#38B4B2';
    ctx.fillRect(0, 340, 710, 5);
    ctx.fillStyle = 'rgba(56, 180, 178, 0.14)';
    ctx.fillRect(0, 345, 710, 45);

    // Dino physics
    dino.y += dino.vy;
    dino.vy += 0.72;
    if (dino.y >= 292) {
      dino.y = 292;
      dino.vy = 0;
      dino.grounded = true;
    }

    if (tickCount % 72 === 0) {
      cacti.push({ x: 730, w: 26, h: 36 + Math.random() * 20 });
      groundSpeed = Math.min(10.5, groundSpeed + 0.12);
    }

    if (tickCount % 8 === 0) { score += 1; updateScore(); }

    // Draw Dino
    ctx.save();
    ctx.font = '46px sans-serif';
    ctx.textAlign = 'center';
    ctx.scale(-1, 1);
    ctx.fillText('🦖', -dino.x - 20, dino.y + 42);
    ctx.restore();

    // Draw Cacti
    cacti = cacti.filter(c => {
      c.x -= groundSpeed;
      ctx.fillStyle = '#FF4D6D';
      ctx.beginPath();
      ctx.roundRect(c.x, 340 - c.h, c.w, c.h, 8);
      ctx.fill();
      ctx.fillStyle = '#FFB703';
      ctx.fillRect(c.x + 8, 340 - c.h + 8, 10, 6);

      if (dino.x + 34 > c.x + 4 && dino.x + 6 < c.x + c.w - 4 && dino.y + 44 > 340 - c.h + 4) {
        gameOver = true;
        DeckSFX.fail();
      }
      return c.x > -40;
    });

    if (gameOver) drawGameOver('Built Live with AI in 2 Minutes!');
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    activeGame = null;
  }

  return { start, stop };
})();
