/* ==========================================================================
   AI FOR KIDS — V2 MODERN SCROLLYTELLING ENGINE
   Scroll Triggers · Parallax · Scroll-Drawn Timeline · Spotlight & 3D Hovers
   ========================================================================== */

const CHAPTER_SCRIPTS = {
  'sec-hero': {
    title: '00 · Hero Opening (LIVE)',
    speaker: 'Deshan & Theekshana',
    body: `<p>Zoom screen share start කරද්දී මේ hero section එක පෙන්නන් ඉන්න. පහළට scroll කරනකොටම smooth scroll-triggered animations එක්ක presentation එක website එකක් වගේ flow වෙනවා.</p>
    <p><strong>Shortcuts:</strong> <code>N</code> = Script Drawer, <code>F</code> = Fullscreen, <code>M</code> = Sound On/Off.</p>`
  },
  'sec-wakeup': {
    title: '01 · The Wake-Up Shock (0:00 – 0:07)',
    speaker: 'Deshan & Theekshana',
    body: `<p><strong>0:00 Game 1:</strong> "අද අපි පටන් ගන්නේ boring කතාවකින් නෙවෙයි — පොඩි test එකකින්! A සහ B වලින් AI හදපු එක මොකක්ද? Chat එකේ A හෝ B දාන්න!" (10s timer → Reveal → Round 2)</p>
    <p><strong>0:03 60s Demo:</strong> Chat එකෙන් ළමයෙක්ගේ නමයි topic එකයි type කරලා live story + quiz හදලා පෙන්නන්න.</p>
    <p><strong>0:05 Who We Are + 3 Open Loops:</strong> Deshan & Theekshana හඳුන්වා දීලා අන්තිම වෙනකම් ඉන්න හේතු 3 කියන්න (Magic Formula, Special Offer, Mystery Surprise).</p>`
  },
  'sec-truth': {
    title: '02 · The Hard Truth (0:07 – 0:13)',
    speaker: 'Theekshana',
    body: `<p><strong>0:07 1995 vs 2026:</strong> "අවුරුදු 25කට කලින් Computer & English පස්සට දාපු අය අදත් හිරවෙලා. AI ඊට වඩා 10 ගුණයක් වේගවත්!"</p>
    <p><strong>0:10 Software Engineers' Reality:</strong> "කලින් මිනිස්සු 5 දෙනෙක් කරපු වැඩේ අද AI දන්න 1 කෙනෙක් පැය කීපයෙන් කරනවා. අවුරුදු 8-10කින් AI නොදන්න කෙනෙක්ට හොඳ තැනකට යන්න පුළුවන්ද? Chat එකේ YES / NO දාන්න!" (10s silence → Unlock Opportunities)</p>`
  },
  'sec-2036': {
    title: '03 · Two Kids in 2036 (0:13 – 0:17)',
    speaker: 'Theekshana',
    body: `<p>Row 4 එකින් එක click කරමින් reveal කරන්න: 1) පාසල් පාඩම්, 2) Screen Time, 3) පන්තියේ සහ සමාජයේ තැන, 4) අනාගත රැකියා සහ අවස්ථා.</p>`
  },
  'sec-secret': {
    title: '04 · The 16–25 Secret (0:17 – 0:23)',
    speaker: 'Deshan',
    body: `<p><em>(Calm, heartfelt, confident tone!)</em></p>
    <p>"වයස 16ත් 25ත් අතර අවුරුද්දක් පරක්කු වෙනවා කියන්නේ ජීවිතෙන් අවුරුදු 5ක් නැති වුණා වගේ!"</p>
    <p>පහළට හෙමින් scroll කරද්දී glowing timeline line එක auto-draw වෙනවා: Grade 8+9 Parallel → Grade 9+O/L → Early A/L → Age 18-19 Freedom!</p>`
  },
  'sec-lab': {
    title: '05 · The Superhero Shift Live Lab (0:23 – 0:35)',
    speaker: 'Deshan & Theekshana',
    body: `<p><strong>0:23 Prompt Doctor (Deshan):</strong> TASK + CONTEXT + FORMAT = SUPER PROMPT! Cricket vs Marvel vote කරලා live studio එකේ switch කරලා පෙන්නන්න.</p>
    <p><strong>0:27 Dream Helper (Theekshana):</strong> Doctor, Engineer, Pilot, Game Dev chips click කරන්න (විභාග ප්‍රශ්න අනුමාන කරනවා කියන්න එපා).</p>
    <p><strong>0:31 Live Game Builder (දෙන්නම):</strong> A / B / C votes අරන් "Launch Live Game" click කරලා screen එකේම play කරන්න!</p>`
  },
  'sec-roadmap': {
    title: '06 · Safe Path, Books & Safety (0:35 – 0:43)',
    speaker: 'Deshan',
    body: `<p><strong>0:35 Tracks & Roadmap:</strong> Grade 6–7 (Teal Book) & Grade 8–9 (Purple Book). 6-Step Journey nodes click කරමින් Month 01 'Prompt Pro' පැහැදිලි කරන්න.</p>
    <p><strong>0:38 Perks + Safety:</strong> Camera එකට Printed A4 Book එක පෙන්නන්න. "Google වලට වඩා AI ආරක්ෂිතයි — built-in restrictions + නියම ගැම්ම දැනුණම useless වැඩ කරන්නේ නෑ!"</p>`
  },
  'sec-vault': {
    title: '07 · The Hero Badge — Mystery Vault (0:43 – 0:46)',
    speaker: 'Deshan',
    body: `<p>"ළමයි ready ද? 3... 2... 1...!" Vault Cube එක click කරන්න (Confetti + Fanfare!) + Camera එකට ඇත්ත Wristband එක පෙන්නන්න!</p>
    <p>"මේක තමයි ඔයාගේ AI Superhero Badge එක! අම්මට තාත්තට කියලා chat එකේ 'මටත් ඕනේ!' දාන්න!"</p>`
  },
  'sec-offer': {
    title: '08 · Value Math, Offer & Register (0:46 – 0:55)',
    speaker: 'Deshan',
    body: `<p><strong>0:46 Value Math:</strong> රු. 2,500 = පැයකට රු. 312යි (Printed book එක්කම!).</p>
    <p><strong>0:49 Special Offer:</strong> Offer card එක click කරලා <strong>Rs. 500 OFF → රු. 2,000/- (අද රෑ 11:59ට කලින්!)</strong> unlock කරන්න. Batch Start: ජනවාරි 6, රෑ 7:30–9:30.</p>
    <p><strong>0:51 Live Register:</strong> Chat එකේ 'JOINING' දාන ළමයින්ගේ නම් Welcome Wall එකට දාන්න!</p>`
  },
  'sec-faq': {
    title: '09 · FAQ & Grand Close (0:55 – 1:00)',
    speaker: 'Deshan & Theekshana',
    body: `<p>FAQ 4 click කරලා expand කරන්න (English, Missed Class, Stress, Device: Phone/Tablet/Laptop ඕනෙම එකක් ඇති!).</p>
    <p><strong>0:59 Final Line:</strong> "ලෝකේ වෙනස් වෙනකන් බලන් ඉන්න අය හැමදාම පස්සෙන්; අදම පියවර තියන අය තමයි අනාගතේ දිනන්නේ. ජනවාරි 6 රෑ 7:30ට හම්බවෙමු!"</p>`
  }
};

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove('show'), 2400);
}

function copyText(text, label = 'Copied to clipboard') {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => showToast(label));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(label);
  }
  DeckSFX.pop();
}

/* ---------- Mouse Spotlight & 3D Tilt Hover Engine ---------- */
function initHoverEffects() {
  document.querySelectorAll('.spot-card, .spot-card-light').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  document.querySelectorAll('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

/* ---------- Scroll Choreography (Laser, Reveals, Parallax, Timeline, Chapter Spy) ---------- */
function initScrollEngine() {
  const laser = document.getElementById('scroll-laser');
  const navbar = document.getElementById('navbar');
  const heroOrbits = document.querySelectorAll('.hero-orbit');
  const heroPortraits = document.querySelectorAll('.portrait-glass');
  const timelineWrap = document.getElementById('scroll-timeline');
  const timelineFill = document.getElementById('timeline-fill');
  const tlItems = Array.from(document.querySelectorAll('.tl-item'));
  const sections = Array.from(document.querySelectorAll('section[data-chapter]'));
  const railItems = Array.from(document.querySelectorAll('.rail-item'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  // IntersectionObserver for smooth scroll-triggered entrances
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  // Animated counters on scroll into view
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = '1';
        const target = parseInt(entry.target.dataset.countTo, 10);
        const suffix = entry.target.dataset.suffix || '';
        const prefix = entry.target.dataset.prefix || '';
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 28));
        const iv = setInterval(() => {
          cur = Math.min(target, cur + step);
          entry.target.textContent = `${prefix}${cur.toLocaleString()}${suffix}`;
          if (cur >= target) clearInterval(iv);
        }, 28);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count-to]').forEach(el => countObs.observe(el));

  function onScroll() {
    const sy = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    laser.style.width = `${Math.min(100, (sy / maxScroll) * 100)}%`;

    // Hero scroll parallax (first 900px)
    if (sy < 1100) {
      const p = sy * 0.08;
      if (heroOrbits[0]) heroOrbits[0].style.transform = `rotate(${-16 + p * 0.14}deg) translateY(${p * 0.4}px)`;
      if (heroOrbits[1]) heroOrbits[1].style.transform = `rotate(${19 - p * 0.14}deg) translateY(${-p * 0.3}px)`;
      if (heroPortraits[0]) heroPortraits[0].style.transform = `translateY(${-14 - p * 0.25}px)`;
      if (heroPortraits[1]) heroPortraits[1].style.transform = `translateY(${16 + p * 0.2}px)`;
    }

    // Scroll-drawn vertical spine on 16-25 Secret timeline
    if (timelineWrap && timelineFill) {
      const r = timelineWrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (vh * 0.65 - r.top) / Math.max(1, r.height)));
      timelineFill.style.height = `${progress * 100}%`;
      tlItems.forEach((item, idx) => {
        const ir = item.getBoundingClientRect();
        item.classList.toggle('lit', ir.top < vh * 0.72 || idx === 0);
      });
    }

    // Active section + adaptive light/dark navbar
    let activeSec = sections[0];
    const probeY = window.innerHeight * 0.35;
    for (const s of sections) {
      const rect = s.getBoundingClientRect();
      if (rect.top <= probeY) activeSec = s;
    }
    if (activeSec) {
      const id = activeSec.id;
      navbar.classList.toggle('on-light', activeSec.classList.contains('light'));
      railItems.forEach(ri => ri.classList.toggle('active', ri.dataset.target === id));
      navLinks.forEach(nl => nl.classList.toggle('active', nl.getAttribute('href') === `#${id}`));

      const script = CHAPTER_SCRIPTS[id];
      if (script) {
        document.getElementById('notes-title').textContent = script.title;
        document.getElementById('notes-speaker').textContent = script.speaker;
        document.getElementById('notes-body').innerHTML = script.body;
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- GAME 1: AI vs REAL ---------- */
const G1_DATA = [
  {
    label: 'Round 1 · සීගිරිය (Sigiriya Lion Rock)',
    A: { img: '../assets/game1/round1_ai.jpg', isAI: true, note: 'AI GENERATED — Nano Banana වලින් තත්පර 5න් නිර්මාණය කළ රූපයකි.' },
    B: { img: '../assets/game1/round1_real.jpg', isAI: false, note: 'REAL PHOTOGRAPH — සීගිරියේ Water Gardens වල සිට ගත් සැබෑ DSLR ඡායාරූපයකි.' }
  },
  {
    label: 'Round 2 · ශ්‍රී ලංකාවේ අලියා (Sri Lankan Elephant)',
    A: { img: '../assets/game1/round2_real.jpg', isAI: false, note: 'REAL PHOTOGRAPH — ලංකාවේ වනෝද්‍යානයකින් ගත් සැබෑ දළ ඇතාගේ ඡායාරූපයකි.' },
    B: { img: '../assets/game1/round2_ai.jpg', isAI: true, note: 'AI GENERATED — ජල පරාවර්තනය සහ සමේ වයනය පවා 100% AI නිර්මාණයකි.' }
  }
];
let g1Idx = 0;
let g1Timer = null;

function setGame1(i) {
  g1Idx = i;
  clearInterval(g1Timer);
  document.getElementById('g1-timer-btn').textContent = '10s Timer';
  document.querySelectorAll('#g1-tabs .seg-btn').forEach((b, k) => b.classList.toggle('active', k === i));
  document.getElementById('g1-round-caption').textContent = G1_DATA[i].label;
  ['A', 'B'].forEach(side => {
    const card = document.getElementById(`g1-${side}`);
    const info = G1_DATA[i][side];
    card.classList.remove('revealed', 'is-ai', 'is-real');
    card.dataset.ai = info.isAI ? '1' : '0';
    card.querySelector('img').src = info.img;
    const v = card.querySelector('.g1-verdict');
    v.className = `g1-verdict ${info.isAI ? 'ai' : 'real'}`;
    v.textContent = info.isAI ? 'AI GENERATED' : 'REAL PHOTO';
    card.querySelector('.g1-note').textContent = info.note;
  });
  DeckSFX.click();
}

function startG1Timer() {
  clearInterval(g1Timer);
  let t = 10;
  const b = document.getElementById('g1-timer-btn');
  b.textContent = `00:${t}`;
  DeckSFX.tick();
  g1Timer = setInterval(() => {
    t--;
    b.textContent = t > 0 ? `00:0${t}` : 'TIME UP';
    if (t > 0) DeckSFX.tick();
    else { clearInterval(g1Timer); DeckSFX.pop(); }
  }, 1000);
}

function revealG1() {
  clearInterval(g1Timer);
  ['A', 'B'].forEach(side => {
    const c = document.getElementById(`g1-${side}`);
    c.classList.add('revealed', c.dataset.ai === '1' ? 'is-ai' : 'is-real');
  });
  DeckSFX.reveal();
  Confetti.burst(70);
}

/* ---------- 60-SECOND LIVE DEMO ---------- */
let demoTopic = 'Cricket';
let demoTimer = null;

function renderDemo60() {
  const name = (document.getElementById('demo-kid-name').value || '').trim() || 'Kavindu';
  const prompt = `Write a short, exciting 4-line story in clear Sinhala + English where a Sri Lankan student named ${name} uses AI skills to shine in ${demoTopic}, followed by a 3-question quiz for Grade 7 students.`;
  document.getElementById('demo-prompt').textContent = prompt;

  const bank = {
    Cricket: {
      story: `1. කොළඹ ක්‍රීඩාංගණයේ අවසන් ඕවරය — ලකුණු 18ක් ඕනේ වෙලාවේ <strong>${name}</strong> පිටියට පිවිසුණා.<br>
      2. තමන් හදාගත්ත AI data analysis ක්‍රමයෙන් පන්දුවේ වේගය හඳුනාගෙන පිට පිට හයේ පහර 3ක් එල්ල කළා.<br>
      3. මුළු ඉස්කෝලෙම යාළුවෝ ${name} ගේ smart ක්‍රීඩා රටාව දැකලා පුදුම වුණා.<br>
      4. දක්ෂතාවය + AI බුද්ධිය එකතු වුණාම ඕනෙම ඉලක්කයක් ජයගන්න පුළුවන්.`,
      quiz: [
        'Q1: ක්‍රිකට් ඕවරයකට පන්දු කීයක් අයත්ද? (A: 4 · B: 6 · C: 8)',
        'Q2: නවීන ක්‍රිකට් වල AI භාවිතා වන්නේ කුමකටද? (A: Batting & Bowling analytics · B: Rain control)',
        `Q3: ${name} එල්ල කළ හයේ පහර 3ට මුළු ලකුණු කීයද? (A: 12 · B: 18 · C: 24)`
      ]
    },
    Space: {
      story: `1. 2036 දී ශ්‍රී ලංකාවේ පළමු අභ්‍යවකාශ මෙහෙයුමේ නායකත්වය ගත්තේ <strong>${name}</strong>.<br>
      2. අඟහරු කක්ෂයේ උල්කාපාත බාධක මැදින් තමන් code කළ AI Co-Pilot එකෙන් ආරක්ෂිත පාර තත්පරයෙන් ගණනය කළා.<br>
      3. පාලන මැදිරියේ විද්‍යාඥයෝ හැමෝම නැගිටලා අත්පොළසන් දුන්නා.<br>
      4. අද AI ඉගෙන ගන්න දරුවා තමයි හෙට අභ්‍යවකාශය ජයගන්නේ.`,
      quiz: [
        'Q1: "Red Planet" ලෙස හඳුන්වන්නේ කුමන ග්‍රහලෝකයද? (A: Mars · B: Jupiter)',
        'Q2: NASA රෝවර් වල AI භාවිතා වන්නේ ඇයි? (A: Autonomous navigation · B: Music)',
        'Q3: පෘථිවියට ආසන්නම තාරකාව කුමක්ද? (A: Moon · B: Sun)'
      ]
    },
    Robotics: {
      story: `1. ජාතික විද්‍යා ප්‍රදර්ශනයේ හැමෝම කතා කළේ <strong>${name}</strong> නිර්මාණය කළ AI Eco-Robot ගැන.<br>
      2. ප්‍රතිචක්‍රීකරණ ද්‍රව්‍ය ස්වයංක්‍රීයව වෙන් කරන Smart Vision පද්ධතිය ${name} තනියම පුහුණු කළා.<br>
      3. විනිශ්චය මණ්ඩලය "අනාගත ඉංජිනේරුවෙක්!" කියලා පළමු ස්ථානය පිරිනැමුවා.<br>
      4. නිර්මාණශීලී අදහස් + AI = අනාගත ලෝකය වෙනස් කරන බලය.`,
      quiz: [
        'Q1: රොබෝවකුට පරිසරය හඳුනාගන්න උදව් වන්නේ? (A: Cameras & Sensors · B: Paper)',
        'Q2: AI ආකෘති ඉගෙන ගන්නේ කෙසේද? (A: Data & Patterns · B: Guessing)',
        'Q3: රොබෝ තාක්ෂණය හඳුන්වන විෂය කුමක්ද? (A: Robotics · B: History)'
      ]
    },
    Gaming: {
      story: `1. යාළුවෝ හැමෝම අනිත් අය හදපු games play කරද්දී, <strong>${name}</strong> තමන්ගෙම interactive game එක හැදුවා.<br>
      2. AI සහායෙන් levels, scoring logic සහ visual design විනාඩි කීපයකින් ගොඩනගලා share කළා.<br>
      3. පන්තියේ යාළුවෝ හැමෝම ${name} හදපු game එක play කරලා අගය කළා.<br>
      4. Consumer කෙනෙක් නෙවෙයි — Creator කෙනෙක් වෙන්න!`,
      quiz: [
        'Q1: Game එකක් තුළ NPC චරිත පාලනය කරන්නේ? (A: Game AI · B: Screen brightness)',
        'Q2: Mini-game එකක් හදන්න මූලිකව ඕනේ? (A: Clear Idea + Structured Prompt · B: Huge budget)',
        'Q3: පාසල් වයසෙදීම තමන්ගෙම game හදන්න පුළුවන්ද? (A: ඔව්, 100% · B: බෑ)'
      ]
    }
  };
  const d = bank[demoTopic] || bank.Cricket;
  document.getElementById('demo-preview-title').textContent = `Instant Preview · ${name} (${demoTopic})`;
  document.getElementById('demo-preview-story').innerHTML = d.story;
  document.getElementById('demo-preview-quiz').innerHTML = d.quiz.map(x => `<div>• ${x}</div>`).join('');
}

function startDemoClock() {
  clearInterval(demoTimer);
  let s = 60;
  const el = document.getElementById('demo-clock');
  el.textContent = '00:60';
  DeckSFX.pop();
  demoTimer = setInterval(() => {
    s--;
    el.textContent = `00:${String(s).padStart(2, '0')}`;
    if (s <= 5 && s > 0) DeckSFX.tick();
    if (s <= 0) {
      clearInterval(demoTimer);
      el.textContent = 'DONE';
      DeckSFX.reveal();
      Confetti.burst(50);
    }
  }, 1000);
}

/* ---------- POLL TIMER ---------- */
let pollIv = null;
function runPollTimer() {
  clearInterval(pollIv);
  let t = 10;
  const btn = document.getElementById('btn-poll-timer');
  btn.textContent = `00:${t} Silence...`;
  pollIv = setInterval(() => {
    t--;
    btn.textContent = t > 0 ? `00:0${t} Silence...` : 'Read Chat "NO" Answers';
    if (t > 0) DeckSFX.tick();
    else { clearInterval(pollIv); DeckSFX.pop(); }
  }, 1000);
}

/* ---------- PROMPT DOCTOR STUDIO ---------- */
const PROMPTS = {
  boring: {
    label: 'Standard Weak Prompt',
    prompt: '"Tell me science."',
    out: 'Science is the systematic study of the natural and physical world through observation and experimentation across physics, chemistry, and biology... <div style="margin-top:12px;color:#FDA4AF;font-weight:700;">Result: දිග, කම්මැලි, ළමයට තේරුම් ගන්න අමාරු පොතේ භාෂාව.</div>'
  },
  cricket: {
    label: 'Super Prompt · Cricket Analogy',
    prompt: '[TASK] Explain Newton\'s 3 Laws of Motion | [CONTEXT] For a Grade 7 Sri Lankan student who loves Cricket | [FORMAT] Clear Sinhala + English, 3 concise points with Cricket examples.',
    out: `<strong>01 · First Law (Inertia):</strong> Pitch එකේ තියෙන බෝලය Bowler අතට අරන් දානකම් චලනය වෙන්නේ නෑ.<br><br>
    <strong>02 · Second Law (F = ma):</strong> Bat එකෙන් යොදන බලය වැඩි වන තරමට බෝලයේ වේගය වැඩි වෙලා Sixer එකක් යනවා.<br><br>
    <strong>03 · Third Law (Action–Reaction):</strong> Bat එක බෝලයට ගහන බලයට සමාන ප්‍රතිවිරුද්ධ බලයක් බෝලයෙනුත් Bat එකට යෙදෙනවා.`
  },
  marvel: {
    label: 'Super Prompt · Superhero Analogy',
    prompt: '[TASK] Explain Photosynthesis | [CONTEXT] For a Grade 7 student who enjoys sci-fi superheroes | [FORMAT] Clear 3-step breakdown in Sinhala + English.',
    out: `<strong>01 · Solar Charge:</strong> ශාක පත්‍රවල හරිතප්‍රද (Chlorophyll) හරියට Solar Reactor එකක් වගේ හිරු එළිය උරාගන්නවා.<br><br>
    <strong>02 · Raw Energy Input:</strong> මුල් මගින් ජලය (H₂O) සහ වායුගෝලයෙන් කාබන් ඩයොක්සයිඩ් (CO₂) එකතු කරගන්නවා.<br><br>
    <strong>03 · Clean Output:</strong> ශාකයට ආහාර (Glucose) නිපදවන අතරම පෘථිවියට පිරිසිදු ඔක්සිජන් (O₂) මුදාහරිනවා.`
  }
};
let curPromptKey = 'boring';

function selectPromptTab(key) {
  curPromptKey = key;
  document.querySelectorAll('#prompt-tabs .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.key === key));
  document.getElementById('studio-label').textContent = PROMPTS[key].label;
  document.getElementById('studio-prompt').textContent = PROMPTS[key].prompt;
  document.getElementById('studio-output').innerHTML = PROMPTS[key].out;
  DeckSFX.pop();
}

/* ---------- DREAM HELPER ---------- */
const DREAM_DATA = {
  doctor: {
    caption: 'Future Doctor · අමාරු Biology පාඩම් විනාඩියෙන් සරල සිංහලෙන් තේරුම් ගනී',
    list: [
      ['සරල සිංහල පැහැදිලි කිරීම්', 'හෘද ස්පන්දනය, රුධිර සංසරණය වැනි අමාරු සංකල්ප Grade 8 මට්ටමට සරලව තේරුම් ගැනීම.'],
      ['Self-Test Practice Quizzes', 'පාඩම අවසානයේ තමන්වම පරීක්ෂා කරගැනීමට ප්‍රශ්න 5ක interactive quiz එකක් සාදාගැනීම.'],
      ['Curiosity & Deep Research', 'විභාග stress එකක් නැතුව නවීන වෛද්‍ය විද්‍යාව ගැන කුතුහලයෙන් ඉගෙන ගැනීම.']
    ]
  },
  engineer: {
    caption: 'Future Engineer · Maths, Physics & Logical Problem Solving Buddy',
    list: [
      ['Step-by-Step Logic Guide', 'උත්තරේ කටපාඩම් නොකර, ගණිත ගැටලුවක් විසඳන තර්කය පියවරෙන් පියවර අවබෝධ කරගැනීම.'],
      ['Real-World Physics Examples', 'බලය, චලිතය සහ විදුලිය සැබෑ ඉංජිනේරු උදාහරණ හරහා පැහැදිලිව තේරුම් ගැනීම.'],
      ['Build Mini Tools & Apps', 'පාසල් වයසෙදීම කුඩා calculators, timers සහ websites නිර්මාණය කිරීම.']
    ]
  },
  pilot: {
    caption: 'Future Pilot · Aerodynamics, Geography & Confident English Partner',
    list: [
      ['Visual Science Explanations', 'ගුවන් යානා පියාඹන විද්‍යාව සහ කාලගුණ රටා පැහැදිලි උදාහරණ සහිතව අවබෝධ කරගැනීම.'],
      ['24/7 English Speaking Buddy', 'ලැජ්ජාවක් නැතුව දිනපතා AI සමඟ English සංවාද පුහුණු වී විශ්වාසය ගොඩනගා ගැනීම.'],
      ['Global Knowledge Quizzes', 'ලෝක සිතියම, රටවල් සහ ගුවන් සේවා දැනුම විනෝදයෙන් පුළුල් කරගැනීම.']
    ]
  },
  gamedev: {
    caption: 'Future Game Developer · Passive Player කෙනෙක් නොව Active Creator කෙනෙක්',
    list: [
      ['Game Design & Storyboarding', 'තමන්ගේම game rules, levels සහ scoring systems නිර්මාණශීලීව සැලසුම් කිරීම.'],
      ['Live Web Games in Minutes', 'Structured Prompts මගින් browser එකේ play කළ හැකි 2D games නිර්මාණය කිරීම.'],
      ['Productive Screen Time', 'කාලය නාස්ති නොකර අනාගතයේ ඉහළම ඉල්ලුමක් ඇති tech skill එකක් පුහුණු වීම.']
    ]
  }
};

function setDreamMode(k) {
  document.querySelectorAll('.dream-pill').forEach(b => b.classList.toggle('active', b.dataset.k === k));
  document.getElementById('dream-caption').textContent = DREAM_DATA[k].caption;
  document.getElementById('dream-list').innerHTML = DREAM_DATA[k].list.map(([title, desc]) => `
    <div class="spot-card" style="padding:16px 20px;">
      <strong style="display:block;font-size:15px;color:#5EEAD4;margin-bottom:4px;">${title}</strong>
      <span style="font-size:13.5px;color:#CFC9E8;line-height:1.55;">${desc}</span>
    </div>
  `).join('');
  initHoverEffects();
  DeckSFX.click();
}

/* ---------- LIVE GAME VOTING & MODAL ---------- */
const gVotes = { rocket: 0, cricket: 0, dino: 0 };
const G_PROMPTS = {
  rocket: 'Build a sleek single-file HTML5 Canvas Space Rocket Dodger game: arrow keys/mouse steering, collect stars (+10), dodge meteors, live score & restart.',
  cricket: 'Build a sleek single-file HTML5 Canvas Sri Lanka Cricket Catch game: move keeper paddle to catch red (+10) & golden (+25) balls, 3 wickets limit.',
  dino: 'Build a sleek single-file HTML5 Canvas Neon Dino Jump game: Space/Click jump over cyber obstacles, progressive speed, live score & instant restart.'
};

function castVote(k) {
  gVotes[k]++;
  const max = Math.max(1, gVotes.rocket, gVotes.cricket, gVotes.dino);
  const tot = gVotes.rocket + gVotes.cricket + gVotes.dino;
  ['rocket', 'cricket', 'dino'].forEach(key => {
    document.getElementById(`vc-${key}`).textContent = `${gVotes[key]} votes`;
    document.getElementById(`vb-${key}`).style.width = `${tot === 0 ? 12 : Math.max(14, (gVotes[key] / max) * 100)}%`;
    document.getElementById(`ac-${key}`).classList.toggle('leading', tot > 0 && gVotes[key] === max);
  });
  DeckSFX.pop();
}

function launchGame(type, title) {
  document.getElementById('game-modal-title').textContent = title;
  document.getElementById('game-modal').classList.add('open');
  document.getElementById('game-modal-copy').onclick = () => copyText(G_PROMPTS[type], 'Game AI Prompt Copied');
  MiniGameEngine.start(type);
  DeckSFX.reveal();
}

function closeGame() {
  MiniGameEngine.stop();
  document.getElementById('game-modal').classList.remove('open');
}

/* ---------- ROADMAP STEPPER ---------- */
const RM_DETAILS = [
  'Month 01 · Prompt Pro — බින්දුවේ සිට පටන් ගෙන AI මූලිකාංග, ආරක්ෂිත නීති 3, සහ Task + Context + Format සූත්‍රයෙන් ශක්තිමත් Prompts ලියන මට්ටමට ගෙන එයි.',
  'Step 02 · Content Generation — පාසල් presentations, stories, visual infographics සහ structured study notes නිර්මාණය කිරීම.',
  'Step 03 · Interactive Games — අනිත් අයගේ games play කරනවා වෙනුවට තමන්ගේම interactive mini-games ගොඩනැගීම.',
  'Step 04 · Websites — තමන්ගේම නවීන portfolio / project website එකක් AI සහායෙන් design කර publish කිරීම.',
  'Step 05 · Smart Automation — එදිනෙදා study workflows, summaries සහ flashcards කාර්යක්ෂමව ස්වයංක්‍රීය කිරීම.',
  'Step 06 · Prompt Engineering Level — ලෝකයේ ප්‍රමුඛ තාක්ෂණික ආයතන අපේක්ෂා කරන advanced AI thinking මට්ටමට දරුවා පත් කිරීම.'
];

function setRoadmap(idx) {
  document.querySelectorAll('.rm-card').forEach((c, i) => c.classList.toggle('active', i === idx));
  document.getElementById('rm-detail-box').textContent = RM_DETAILS[idx];
  DeckSFX.click();
}

/* ---------- MYSTERY VAULT ---------- */
function openVault() {
  document.getElementById('vault-closed').style.display = 'none';
  document.getElementById('vault-opened').classList.add('open');
  DeckSFX.fanfare();
  Confetti.burst(180);
  setTimeout(() => Confetti.burst(80), 350);
}
function resetVault() {
  document.getElementById('vault-closed').style.display = 'flex';
  document.getElementById('vault-opened').classList.remove('open');
}

/* ---------- SEMINAR-ONLY OFFER ---------- */
function revealOffer() {
  const el = document.getElementById('offer-unlock');
  if (el.classList.contains('unlocked')) return;
  el.classList.add('unlocked');
  document.getElementById('normal-fee').classList.add('struck');
  el.innerHTML = `
    <div style="font-size:11px;font-weight:800;letter-spacing:0.1em;color:#FDE047;text-transform:uppercase;">SEMINAR-ONLY SPECIAL OFFER UNLOCKED</div>
    <div style="font-size:40px;font-weight:900;color:#FDE047;line-height:1.15;margin:6px 0;">රු. 2,000/- <span style="font-size:16px;color:#fff;font-weight:700;">පළමු මාසය</span></div>
    <div style="font-size:13px;font-weight:700;color:#FEF9C3;">රු. 500 Registration Discount · අද රෑ 11:59ට කලින් Register වෙන අයට පමණයි!</div>
  `;
  DeckSFX.fanfare();
  Confetti.burst(140);
}

/* ---------- LIVE WELCOME WALL ---------- */
function addJoiner() {
  const inp = document.getElementById('joiner-input');
  const name = (inp.value || '').trim();
  if (!name) return;
  const tag = document.createElement('span');
  tag.className = 'welcome-pill';
  tag.textContent = `Welcome ${name} · Jan 6 Batch`;
  document.getElementById('welcome-tags').appendChild(tag);
  inp.value = '';
  DeckSFX.reveal();
  Confetti.burst(70);
  showToast(`Welcome ${name} to Batch Jan 6!`);
}

/* ---------- BOOTSTRAP ---------- */
document.addEventListener('DOMContentLoaded', () => {
  Confetti.init();
  initHoverEffects();
  initScrollEngine();

  setGame1(0);
  renderDemo60();
  selectPromptTab('boring');
  setDreamMode('doctor');
  setRoadmap(0);

  document.getElementById('demo-kid-name').addEventListener('input', renderDemo60);
  document.querySelectorAll('#demo-chips .chip').forEach(c => {
    c.onclick = () => {
      demoTopic = c.dataset.topic;
      document.querySelectorAll('#demo-chips .chip').forEach(x => x.classList.toggle('active', x === c));
      renderDemo60();
      DeckSFX.click();
    };
  });

  document.querySelectorAll('.cmp-row').forEach(r => {
    r.onclick = () => { r.classList.toggle('open'); DeckSFX.pop(); };
  });

  document.querySelectorAll('.f-pill').forEach(p => {
    p.onclick = () => { p.classList.add('active'); DeckSFX.pop(); };
  });

  document.querySelectorAll('.faq-item').forEach(item => {
    item.onclick = () => { item.classList.toggle('open'); DeckSFX.click(); };
  });

  document.querySelectorAll('.rail-item').forEach(ri => {
    ri.onclick = () => document.getElementById(ri.dataset.target)?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('joiner-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') addJoiner();
  });

  // Navbar controls
  document.getElementById('btn-notes').onclick = () => {
    const d = document.getElementById('notes-drawer');
    d.classList.toggle('open');
    document.getElementById('btn-notes').classList.toggle('active', d.classList.contains('open'));
  };
  document.getElementById('btn-mute').onclick = () => {
    const m = DeckSFX.toggleMute();
    document.getElementById('btn-mute').classList.toggle('active', m);
    showToast(m ? 'Sound Muted' : 'Sound Effects On');
  };
  document.getElementById('btn-fs').onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  };

  document.addEventListener('keydown', e => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    if (e.key === 'n' || e.key === 'N') document.getElementById('btn-notes').click();
    else if (e.key === 'f' || e.key === 'F') document.getElementById('btn-fs').click();
    else if (e.key === 'm' || e.key === 'M') document.getElementById('btn-mute').click();
    else if (e.key === 'Escape') {
      closeGame();
      document.getElementById('notes-drawer').classList.remove('open');
      document.getElementById('btn-notes').classList.remove('active');
    }
  });
});
