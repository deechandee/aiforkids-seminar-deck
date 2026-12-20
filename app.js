/* ==========================================================================
   AI FOR KIDS — MASTER PRESENTATION CONTROLLER
   ========================================================================== */

const SLIDE_META = [
  {
    act: 'Pre-Seminar Cover',
    time: 'LIVE',
    speaker: 'Deshan & Theekshana',
    title: 'AI for Kids — නොමිලේ AI Seminar එක',
    trigger: 'Instant WOW + Warm Parent Trust',
    notes: `<p><strong>Warm Welcome:</strong> Music/energy up! මේ cover slide එක Zoom waiting room / start වෙනකම් screen share කරන් ඉන්න.</p>
    <p><strong>Tip:</strong> Arrow keys (◀ ▶) වලින් slides මාරු කරන්න. <code>N</code> ඔබලා මේ script drawer එක hide/show කරන්න. <code>F</code> = Fullscreen, <code>G</code> = All Slides Grid.</p>`
  },
  {
    act: 'Act 1 · Wake-Up Shock',
    time: '0:00 – 0:03',
    speaker: 'Deshan',
    title: 'Game 1: "AI ද? ඇත්තද? Challenge"',
    trigger: 'Pattern Interrupt + Curiosity',
    notes: `<p>"ආයුබෝවන් හැමෝටම! අද අපි පටන් ගන්නේ boring කතාවකින් නෙවෙයි — පොඩි test එකකින්! ළමයි, අම්මලා තාත්තලා හැමෝම screen එක දිහා බලන්න. මෙතන පින්තූර දෙකක් තියෙනවා — A සහ B. මේ දෙකෙන් මිනිහෙක් ගත්ත ඇත්ත photo එක නෙවෙයි, AI හදපු එක මොකක්ද? දැන්ම chat එකේ A හෝ B දාන්න!"</p>
    <p><strong>Action:</strong> "⏱ 10s Timer" click කරලා තත්පර 10ක් දෙන්න → "Reveal Answer" click කරන්න → "Round 2" switch කරලා ඉක්මනට 2nd round එකත් කරන්න!</p>
    <p>"බලන්න... වැඩිහිටියෝ වෙච්ච අපිටවත් අඳුරගන්න බැරි තරමට අද ලෝකේ වෙනස් වෙලා!"</p>`
  },
  {
    act: 'Act 1 · Kids Hook',
    time: '0:03 – 0:05',
    speaker: 'Deshan',
    title: '60-Second Superhero Demo',
    trigger: 'Kids Instant Excitement + Status',
    notes: `<p>"ළමයි, ඉක්මනට chat එකේ type කරන්න — ඔයාලා ලොකු වුණාම වෙන්න කැමති කවුද? නැත්නම් කැමතිම දේ මොකක්ද? Cricket, Space, Robotics, Gaming — ඕනෙම දෙයක්!"</p>
    <p><strong>Action:</strong> Chat එකෙන් ළමයෙක්ගේ නමයි topic එකයි මෙතන type කරන්න → "Copy Live Prompt" click කරලා ChatGPT/Gemini run කරන්න (හෝ instant backup story + quiz එක පෙන්නන්න) → 60s timer start කරන්න!</p>
    <p>"තත්පර 60යි! පන්තියේ අනිත් යාළුවෝ තාම මේවා දන්නේ නැති වෙලාවක ඔයාට විතරක් පුළුවන් නම්, හැමෝම ඔයා දිහා කොහොම බලයිද?"</p>`
  },
  {
    act: 'Act 1 · Authority + Loops',
    time: '0:05 – 0:07',
    speaker: 'Deshan & Theekshana',
    title: 'අපි කවුද + 3 Open Loops',
    trigger: 'Authority + Retention Open Loops',
    notes: `<p><strong>Deshan:</strong> "මම Deshan Wijayasundara, software engineer කෙනෙක්."</p>
    <p><strong>Theekshana:</strong> "මම Theekshana Dunukara, මමත් software engineer කෙනෙක්. අපි දෙන්නම ලංකාවේ ඉඳන් හැමදාම AI එක්ක වැඩ කරනවා."</p>
    <p><strong>Deshan:</strong> "අන්තිම වෙනකම් ඉන්න — 1) AI Magic Formula එක නොමිලේ, 2) අද ආපු අයට විතරක් Special Offer එකක්, 3) ළමයින්ට ඉස්කෝලේ superhero කෙනෙක් වගේ කැපිලා පේන Mystery Surprise එකක්!"</p>`
  },
  {
    act: 'Act 2 · Hard Truth',
    time: '0:07 – 0:10',
    speaker: 'Theekshana',
    title: '1995 vs 2026 — ඉතිහාසය ආපහු වෙනවා',
    trigger: 'Historical Pattern + Loss Aversion',
    notes: `<p>"අම්මලා තාත්තලා, පොඩ්ඩක් අවුරුදු 25ක් පස්සට හිතලා බලන්න. ඒ කාලේ Computer සහ English ආපු වෙලාවේ සමහර දෙමව්පියෝ කිව්වා 'ඕවා දැන්ම ඕනේ නෑ, O/L ඉවර වුණාම ඉගෙන ගනී' කියලා."</p>
    <p>"ඒ කාලේ ඉක්මනට ඉගෙන ගත්ත අය ඉස්සරහට ගියා. පස්සට දාපු අය අදත් එක තැන හිරවෙලා. අද AI කියන්නේ ඒකට වඩා 10 ගුණයක් වේගෙන් ලෝකේ වෙනස් කරන රැල්ල!"</p>`
  },
  {
    act: 'Act 2 · Industry Reality',
    time: '0:10 – 0:13',
    speaker: 'Theekshana',
    title: 'Software Engineers ලා දකින ඇත්ත (5 → 1)',
    trigger: 'Urgency + Unlimited Possibilities',
    notes: `<p>"අද office වල කලින් මිනිස්සු 5 දෙනෙක් කරපු වැඩේ, AI දන්න එක කෙනෙක් පැය කීපයකින් ඉවර කරනවා."</p>
    <p>"දැන් chat එකේ YES හෝ NO දාන්න — තව අවුරුදු 8–10කින් AI දන්නේ නැති කෙනෙක්ට හොඳ තැනකට යන්න පුළුවන් වෙයිද?"</p>
    <p><strong>Action:</strong> 10s silence timer click කරන්න → Chat එකේ 'NO' කියවන්න → "Unlock Future Opportunities" click කරලා Doctor, Engineer, Business paths පෙන්නන්න!</p>`
  },
  {
    act: 'Act 2 · 2036 Contrast',
    time: '0:13 – 0:17',
    speaker: 'Theekshana',
    title: 'ළමයි දෙන්නාගේ අනාගතය (2036 Cards)',
    trigger: 'Stark Emotional Contrast',
    notes: `<p><strong>Action:</strong> Row 1 සිට Row 4 දක්වා එකින් එක click කරමින් reveal කරන්න:</p>
    <p>1. පාසල් පාඩම් — කටපාඩම් vs සරල තේරුම් ගැනීම & practice quizzes.<br>
    2. Screen Time — TikTok/Games නාස්තිය vs තමන්ගේම games, software, websites!<br>
    3. පන්තියේ තැන — සාමාන්‍ය රැල්ල vs "පුදුම smart දරුවෙක්!"<br>
    4. අනාගත රැකියා — බය vs global AI skills.</p>`
  },
  {
    act: 'Act 2 · The 16–25 Secret',
    time: '0:17 – 0:23',
    speaker: 'Deshan',
    title: 'වයස 16–25 රහස & Zero-Stress Fast-Track Path',
    trigger: 'Heartfelt Calm Parent Conviction',
    notes: `<p><em>(Calm, heartfelt, confident tone!)</em></p>
    <p>"වැඩිහිටියෝ විදිහට ඔයාලා දන්නවා — වයස 16ත් 25ත් අතර කාලේ අවුරුද්දක් පරක්කු වෙනවා කියන්නේ ජීවිතෙන් අවුරුදු 5ක් නැති වුණා වගේ!"</p>
    <p><strong>Action:</strong> Fast-Track cards 4 එකින් එක click කරන්න (Gr 8+9 Parallel → Gr 9+O/L → Early A/L → Age 18-19 Freedom).</p>
    <p>"මේක stress එකක් එක්කවත්, උපතින් මීටර් ළමයෙක්ට විතරක්වත් නෙවෙයි — AI එක්ක ඕනෙම ළමයෙක්ට පුළුවන්!"</p>`
  },
  {
    act: 'Act 3 · Superhero Shift',
    time: '0:23 – 0:27',
    speaker: 'Deshan',
    title: 'Demo 1: "Prompt Doctor — Superhero Secret"',
    trigger: 'Instant Competence + Kids Pride',
    notes: `<p>"ළමයිනේ, දැන් ඔයාලගේ වාරේ! ගොඩක් අය type කරන්නේ 'Tell me science' — boring උත්තරයක්! AI Superheroes ලාගේ secret code එක තමයි:"</p>
    <p><strong>Action:</strong> Formula blocks click කරන්න: TASK + CONTEXT + FORMAT = SUPER PROMPT! ඊළඟට ළමයින්ට Cricket vs Marvel vote කරන්න කියලා, ඒ tab එක click කරලා live/preview result එක පෙන්නන්න!</p>`
  },
  {
    act: 'Act 3 · Smart Study',
    time: '0:27 – 0:31',
    speaker: 'Theekshana',
    title: 'Demo 2: Smart Study & Dream Helper',
    trigger: 'Aspiration + Stress-Free Learning',
    notes: `<p>"Doctor, Engineer, Pilot, Game Developer — ඒ හීනෙට යන්න අමාරු පාඩමක් ආවම AI එක ඔයාගේ 24/7 personal superhero assistant වගේ!"</p>
    <p><strong>Important Reminder:</strong> විභාග ප්‍රශ්න අනුමාන කරනවා හෝ ලකුණු guarantee කරනවා කියන්න එපා — සරලව තේරුම් ගැනීම, practice quiz හදාගැනීම, curiosity explorer ගැන පෙන්නන්න.</p>`
  },
  {
    act: 'Act 3 · Live Game Build',
    time: '0:31 – 0:35',
    speaker: 'Deshan & Theekshana',
    title: 'Demo 3: "Vote & Build Your Own Game LIVE!"',
    trigger: 'Peak WOW + Creator Identity',
    notes: `<p>"යාළුවෝ ඔක්කොම අනිත් අය හදපු games play කරද්දී, ඔයා 'මචං මේ මම තනියම හදපු game එක!' කිව්වොත් කොහොමද ගැම්ම?!"</p>
    <p><strong>Action:</strong> Chat එකේ A / B / C votes අනුව '+1 Vote' click කරන්න → Winner card එකේ "▶ Play Live Game!" click කරලා screen එකේම play කරලා පෙන්නන්න! (Copy Prompt button එකත් තියෙනවා!)</p>
    <p>"තමන්ගෙම game එකක් හදන්න ආස ළමයි chat එකේ 🦸‍♂️ හෝ YES දාන්න!"</p>`
  },
  {
    act: 'Act 4 · Safe Path',
    time: '0:35 – 0:38',
    speaker: 'Deshan',
    title: 'The Complete Roadmap & Age Groups',
    trigger: 'Structured Clarity + Zero Stress',
    notes: `<p>"කිසිම stress එකක්, pressure එකක් නැතුව ආසාවෙන් ඉගෙන ගන්න පුළුවන් විදිහට Grade 6–7 (Teal Book) සහ Grade 8–9 (Purple Book) ලෙස වෙන් කරලා තියෙනවා."</p>
    <p><strong>Action:</strong> 6-Step Journey nodes click කරමින් AI Basics → Prompt Engineering Level දක්වා සහ Month 01 'Prompt Pro' ගැන පැහැදිලි කරන්න.</p>`
  },
  {
    act: 'Act 4 · 100% Parent Relief',
    time: '0:38 – 0:43',
    speaker: 'Deshan',
    title: 'හැම මාසෙම ලැබෙන දේවල් + 100% Safety Relief',
    trigger: 'Total Safety Relief + Tangible Value',
    notes: `<p><strong>Action:</strong> Camera එකට Printed A4 Activity Book එක උස්සලා පෙන්නන්න!</p>
    <p>1. මාසෙට පැය 8ක Live Classes (EN+සිංහල) | 2. Free Courier Printed A4 Book | 3. LMS Portal + Recordings + Personal Checking | 4. Free AI Tools + Term Certificates.</p>
    <p><strong>Safety Hook:</strong> "Google පාවිච්චි කරනවට වඩා AI ආරක්ෂිතයි — built-in restrictions + නියම ගැම්ම දැනුණම useless වැඩ කරන්න යන්නේ නෑ! අපි සම්පූර්ණ වගකීම ගන්නවා."</p>`
  },
  {
    act: 'Act 4 · Hero Badge',
    time: '0:43 – 0:46',
    speaker: 'Deshan',
    title: 'THE HERO BADGE — MYSTERY BOX REVEAL!',
    trigger: 'Identity Pride + Kids Pulling Parents',
    notes: `<p>"ළමයි, ඔයාලගේ Mystery Surprise එකට ready ද? 3... 2... 1...!"</p>
    <p><strong>Action:</strong> Glowing Mystery Box එක click කරන්න (Confetti + Fanfare!) + Camera එකට ඇත්ත Branded Wristband එක පෙන්නන්න!</p>
    <p>"මේක තමයි ඔයාගේ AI Superhero Badge එක! කවුද මේක දාගෙන ඉස්කෝලේ highlight වෙන්න ආස? අම්මට තාත්තට කියලා chat එකේ 'මටත් ඕනේ!' දාන්න!"</p>`
  },
  {
    act: 'Act 5 · Value & Offer',
    time: '0:46 – 0:51',
    speaker: 'Deshan',
    title: 'Value Stack, Math & Seminar-Only Offer',
    trigger: 'Zero-Regret Math + Tonight Urgency',
    notes: `<p>"මේ සේරටම මාසෙකටම රු. 2,500ක් විතරයි — පැයකට රු. 312යි! Printed පොතත් ඒක ඇතුළෙමයි! දවසක කෑම වේලක ගාණ!"</p>
    <p><strong>Action:</strong> "🔥 Seminar-Only Special Offer" box එක click කරලා <strong>Rs. 500 Discount → First Month Rs. 2,000/- (අද රෑ 11:59ට කලින්!)</strong> unlock කරන්න! Batch Start: ජනවාරි 6, රෑ 7:30–9:30.</p>`
  },
  {
    act: 'Act 5 · Live Close',
    time: '0:51 – 0:55',
    speaker: 'Deshan',
    title: 'දැන්ම Seat එක Reserve කරගන්න (පියවර 3)',
    trigger: 'Frictionless Action + Social Proof',
    notes: `<p>"1) aiforkids.lk link එකට යන්න හෝ +94 76 141 6114 ට 'JOIN' WhatsApp කරන්න. 2) Bank transfer + LMS slip upload. 3) ජනවාරි 6ට කලින් Book + Wristband ගෙදරටම!"</p>
    <p><strong>Live Social Proof Magic:</strong> Chat එකේ 'JOINING' දාන හැම ළමයෙක්ගෙම නම දකුණු පැත්තේ Welcome Wall box එකේ type කරලා Enter ඔබන්න — screen එකේ confetti එක්ක welcome badge එක pop වෙනවා!</p>`
  },
  {
    act: 'Act 6 · Q&A & Close',
    time: '0:55 – 1:00',
    speaker: 'Deshan & Theekshana',
    title: 'FAQ Flip Cards & අන්තිම වචනය',
    trigger: 'Objection Removal + Final Push',
    notes: `<p><strong>Action:</strong> FAQ Cards 4 click කරමින් flip කරන්න (English, Missed Class, Stress, Device: Phone/Tablet/Laptop ඕනෙම එකක් ඇති!).</p>
    <p><strong>Final Line (0:59):</strong> "ලෝකේ වෙනස් වෙනකන් බලන් ඉන්න අය හැමදාම පස්සෙන්; අදම පියවර තියන අය තමයි අනාගතේ දිනන්නේ. ජනවාරි 6 රෑ 7:30ට පළවෙනි පන්තියෙන් හම්බවෙමු! සුබ රාත්‍රියක්!"</p>`
  }
];

let currentSlide = 0;
let slides = [];

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove('show'), 2400);
}

function copyText(text, label = 'Copied!') {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => showToast(`✅ ${label}`));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(`✅ ${label}`);
  }
  DeckSFX.pop();
}

/* ---------- Core Navigation ---------- */
function goToSlide(idx) {
  if (idx < 0 || idx >= slides.length) return;
  slides.forEach((s, i) => {
    s.classList.remove('active', 'prev');
    if (i < idx) s.classList.add('prev');
    if (i === idx) s.classList.add('active');
  });
  currentSlide = idx;
  updateChrome();
  DeckSFX.click();
}

function updateChrome() {
  const meta = SLIDE_META[currentSlide];
  document.getElementById('act-label').textContent = `${meta.act} · ${meta.time}`;
  document.getElementById('dock-counter').textContent = `${currentSlide + 1} / ${slides.length}`;
  document.getElementById('btn-prev').disabled = currentSlide === 0;
  document.getElementById('btn-next').disabled = currentSlide === slides.length - 1;

  document.querySelectorAll('.dock-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });

  // Update Presenter Script Drawer
  document.getElementById('notes-title').textContent = `${currentSlide + 1}. ${meta.title}`;
  document.getElementById('notes-meta').innerHTML = `
    <span class="notes-tag">⏱ ${meta.time}</span>
    <span class="notes-tag">🎤 ${meta.speaker}</span>
    <span class="notes-tag">🧠 ${meta.trigger}</span>
  `;
  document.getElementById('notes-body').innerHTML = meta.notes;

  // Update Overview Grid highlight
  document.querySelectorAll('.ov-card').forEach((c, i) => {
    c.classList.toggle('current', i === currentSlide);
  });
}

/* ---------- SLIDE 1: GAME 1 ("AI ද? ඇත්තද?") ---------- */
const GAME1_ROUNDS = [
  {
    title: 'Round 1 · සීගිරිය (Sigiriya Rock)',
    cardA: {
      img: 'assets/game1/round1_ai.jpg',
      isAI: true,
      note: '🤖 AI GENERATED! (Nano Banana වලින් තත්පර 5න් හදපු එක — ගල් පඩිපෙළේ හැඩය හොඳට බලන්න!)'
    },
    cardB: {
      img: 'assets/game1/round1_real.jpg',
      isAI: false,
      note: '📸 REAL DSLR PHOTO! (සීගිරියේ Water Gardens වල ඉඳන් ගත්ත ඇත්ත photo එක!)'
    }
  },
  {
    title: 'Round 2 · ලංකාවේ අලියා (Sri Lankan Elephant)',
    cardA: {
      img: 'assets/game1/round2_real.jpg',
      isAI: false,
      note: '📸 REAL WILDLIFE PHOTO! (ලංකාවේ වනෝද්‍යානයකින් ගත්ත ඇත්ත දළ ඇතාගේ photo එක!)'
    },
    cardB: {
      img: 'assets/game1/round2_ai.jpg',
      isAI: true,
      note: '🤖 AI GENERATED! (වතුරේ පරාවර්තනය සහ මඩ පවා AI එකෙන් 100% හදපු photo එකක්!)'
    }
  }
];
let g1Round = 0;
let g1TimerId = null;

function setGame1Round(r) {
  g1Round = r;
  clearInterval(g1TimerId);
  document.getElementById('g1-timer').textContent = '⏱ 10s';
  document.getElementById('g1-timer').classList.remove('urgent');

  const data = GAME1_ROUNDS[r];
  document.getElementById('g1-round-label').textContent = data.title;
  document.querySelectorAll('.round-tab').forEach((b, i) => b.classList.toggle('active', i === r));

  ['A', 'B'].forEach(side => {
    const card = document.getElementById(`g1-card-${side}`);
    const info = side === 'A' ? data.cardA : data.cardB;
    card.classList.remove('revealed', 'is-ai', 'is-real');
    card.querySelector('img').src = info.img;
    card.dataset.isAi = info.isAI ? '1' : '0';
    card.querySelector('.stamp-badge').className = `stamp-badge ${info.isAI ? 'stamp-ai' : 'stamp-real'}`;
    card.querySelector('.stamp-badge').textContent = info.isAI ? '🤖 AI GENERATED!' : '📸 REAL PHOTO ✓';
    card.querySelector('.stamp-note').textContent = info.note;
  });
  DeckSFX.click();
}

function startGame1Timer() {
  clearInterval(g1TimerId);
  let t = 10;
  const el = document.getElementById('g1-timer');
  el.textContent = `⏱ ${t}s`;
  el.classList.remove('urgent');
  DeckSFX.tick();
  g1TimerId = setInterval(() => {
    t--;
    if (t <= 3 && t > 0) el.classList.add('urgent');
    el.textContent = t > 0 ? `⏱ ${t}s` : '🔔 TIME UP!';
    if (t > 0) DeckSFX.tick();
    else {
      clearInterval(g1TimerId);
      DeckSFX.pop();
    }
  }, 1000);
}

function revealGame1() {
  clearInterval(g1TimerId);
  ['A', 'B'].forEach(side => {
    const card = document.getElementById(`g1-card-${side}`);
    card.classList.add('revealed', card.dataset.isAi === '1' ? 'is-ai' : 'is-real');
  });
  DeckSFX.reveal();
  Confetti.burst(75);
}

/* ---------- SLIDE 2: 60-SECOND SUPERHERO DEMO ---------- */
let demo60Topic = 'Cricket';
let demo60Timer = null;

function updateDemo60() {
  const name = (document.getElementById('kid-name-input').value || '').trim() || 'Kavindu';
  const promptText = `Write a fun, exciting 4-line Superhero story in simple Sinhala + English where a Sri Lankan student named ${name} uses AI superpowers to become a hero in ${demo60Topic}. Then add a quick 3-question multiple-choice quiz about ${demo60Topic} for Grade 7 students.`;
  document.getElementById('demo60-prompt-text').textContent = promptText;

  const stories = {
    Cricket: {
      story: `1. කොළඹ ක්‍රීඩාංගණයේ අවසන් ඕවරය! ලකුණු 18ක් ඕනේ වෙලාවේ <strong>Super ${name}</strong> පිටියට ආවා.<br>
      2. තමන්ගේ AI Smart Wristband එකෙන් පන්දුවේ වේගය තත්පරයෙන් analyze කරලා, පිට පිට හයේ පහර 3ක් එල්ල කළා!<br>
      3. මුළු ඉස්කෝලෙම යාළුවෝ "Super ${name}!" කියලා අත්පොළසන් දුන්නා.<br>
      4. මොළය + AI Superpower එකතු වුණාම ඕනෙම හීනයක් දිනන්න පුළුවන්! ⚡`,
      quiz: [
        'Q1: ක්‍රිකට් ඕවරයකට පන්දු කීයක් තියෙනවද? (A: 4  B: 6  C: 8)',
        'Q2: AI වලින් ක්‍රිකට් ක්‍රීඩකයෙක්ට උදව් වෙන්නේ කොහොමද? (A: Batting angle analysis  B: Pitch rain stop)',
        `Q3: Super ${name} ගහපු හයේ පහර 3ට ලකුණු කීයද? (A: 12  B: 18  C: 24)`
      ]
    },
    Space: {
      story: `1. 2036 දී ශ්‍රී ලංකාවේ පළමු අභ්‍යවකාශ යානයේ Captain වුණේ <strong>Commander ${name}</strong>!<br>
      2. අඟහරු ග්‍රහයා ළඟදී උල්කාපාත වැස්සක් ආවම ${name} තමන් හදපු AI Co-Pilot එකෙන් ආරක්ෂිත පාර තත්පරයෙන් හොයාගත්තා.<br>
      3. ශ්‍රී ලංකා කොඩිය අඟහරු මත ඔසවද්දී මුළු ලෝකෙම පුදුම වුණා!<br>
      4. අද AI ඉගෙන ගන්න ළමයා තමයි හෙට අභ්‍යවකාශය ජයගන්නේ! 🚀`,
      quiz: [
        'Q1: "රතු ග්‍රහයා" (Red Planet) කියන්නේ මොන ග්‍රහයටද? (A: අඟහරු  B: බ්‍රහස්පති)',
        'Q2: NASA රෝවර් වල AI පාවිච්චි කරන්නේ ඇයි? (A: තනියම බාධක මගහරින්න  B: චිත්‍ර අඳින්න)',
        'Q3: පෘථිවියට ළඟම තාරකාව මොකක්ද? (A: සඳ  B: සූර්යයා)'
      ]
    },
    Robotics: {
      story: `1. ඉස්කෝලේ Science Exhibition එකේ හැමෝම කතා වුණේ <strong>Inventor ${name}</strong> ගේ Smart Robot ගැන!<br>
      2. කුණු වෙන් කරලා පරිසරය රකින AI Eco-Bot එක ${name} තනියම code කරලා හැදුවා.<br>
      3. විනිශ්චය මණ්ඩලය "මෙයා අනාගතේ ලෝකේ වෙනස් කරන ළමයෙක්!" කියලා පළමු ස්ථානය දුන්නා.<br>
      4. AI + Robotics = ඔයාගේ අතේ තියෙන සුපිරි බලය! 🤖`,
      quiz: [
        'Q1: රොබෝ කෙනෙක්ට "ඇස්" විදිහට වැඩ කරන්නේ මොනවද? (A: Camera & Sensors  B: Speakers)',
        'Q2: AI රොබෝ කෙනෙක්ට ඉගෙන ගන්න උදව් වෙන්නේ? (A: Data & Patterns  B: පෑන් පැන්සල්)',
        'Q3: රොබෝවරුන් හදන විෂය මොකක්ද? (A: Robotics  B: Botany)'
      ]
    },
    Gaming: {
      story: `1. යාළුවෝ හැමෝම අනිත් අය හදපු games play කරද්දී, <strong>Creator ${name}</strong> තමන්ගෙම 3D Game එක හැදුවා!<br>
      2. AI උදව්වෙන් චරිත, music සහ levels නිර්මාණය කරලා ඉස්කෝලේ යාළුවන්ට share කළා.<br>
      3. දවසක් ඇතුළත යාළුවෝ 100ක් "${name} තමයි අපේ පන්තියේ AI Superhero!" කියලා කිව්වා.<br>
      4. Game play කරන කෙනෙක් නෙවෙයි — Game හදන කෙනෙක් වෙන්න! 🎮`,
      quiz: [
        'Q1: Game එකක් ඇතුළේ චරිත වලට බුද්ධිය දෙන්නේ? (A: Game AI  B: Keyboard එක)',
        'Q2: Game එකක් හදන්න ඕනේ මූලිකම දේ? (A: හොඳ Idea + Clear Prompt  B: Rs. ලක්ෂ 10ක්)',
        'Q3: ඔයාටත් මේ course එකෙන් තමන්ගෙම game හදන්න පුළුවන්ද? (A: ඔව්! 100%  B: බෑ)'
      ]
    }
  };
  const chosen = stories[demo60Topic] || stories.Cricket;
  document.getElementById('demo60-story-title').textContent = `⚡ Instant Preview: Super ${name} (${demo60Topic})`;
  document.getElementById('demo60-story-body').innerHTML = chosen.story;
  document.getElementById('demo60-quiz-list').innerHTML = chosen.quiz.map(q => `<div>✨ ${q}</div>`).join('');
}

function startDemo60Timer() {
  clearInterval(demo60Timer);
  let s = 60;
  const el = document.getElementById('demo60-clock');
  el.textContent = '00:60';
  DeckSFX.pop();
  demo60Timer = setInterval(() => {
    s--;
    el.textContent = `00:${String(s).padStart(2, '0')}`;
    if (s <= 5 && s > 0) DeckSFX.tick();
    if (s <= 0) {
      clearInterval(demo60Timer);
      el.textContent = 'DONE! ⚡';
      DeckSFX.reveal();
      Confetti.burst(60);
    }
  }, 1000);
}

/* ---------- SLIDE 5: POLL TIMER & OPPORTUNITIES ---------- */
let pollTimerId = null;
function startPollTimer() {
  clearInterval(pollTimerId);
  let t = 10;
  const el = document.getElementById('poll-timer-btn');
  el.textContent = `⏱ ${t}s Silence...`;
  pollTimerId = setInterval(() => {
    t--;
    el.textContent = t > 0 ? `⏱ ${t}s Silence...` : '✅ Chat එකේ "NO" කියවන්න!';
    if (t > 0) DeckSFX.tick();
    else { clearInterval(pollTimerId); DeckSFX.pop(); }
  }, 1000);
}

/* ---------- SLIDE 8: PROMPT DOCTOR LAB ---------- */
const PROMPT_MODES = {
  boring: {
    badge: '😴 Boring Prompt (සාමාන්‍ය කෙනෙක්)',
    prompt: '"Tell me science."',
    answer: 'Science is the systematic study of the natural world through observation and experimentation. It includes physics, chemistry, and biology... <br><br><span style="color:#B81D3A;font-weight:800;">❌ දිග, කම්මැලි, ළමයට තේරෙන්නේ නැති පොතේ භාෂාව!</span>'
  },
  cricket: {
    badge: '🏏 SUPER PROMPT — Cricket Style!',
    prompt: '[TASK] Explain Newton\'s 3 Laws of Motion | [CONTEXT] For a Grade 7 Sri Lankan student who loves Cricket | [FORMAT] Simple Sinhala + English, 3 short bullet points with Cricket examples!',
    answer: `<strong>1. පළමු නියමය (Inertia):</strong> Pitch එකේ තියෙන බෝලය Bowler අතට අරන් දානකම් හෙළවෙන්නේ නෑ! 🏏<br>
    <strong>2. දෙවන නියමය (F = ma):</strong> Bat එකෙන් හයියෙන් ගහන තරමට බෝලය Sixer එකක් වෙලා දුර යනවා! 💥<br>
    <strong>3. තෙවන නියමය (Action-Reaction):</strong> Bat එක බෝලයට ගහන බලයට සමානව බෝලයත් Bat එකට පස්සට තල්ලු කරනවා! ⚡`
  },
  marvel: {
    badge: '🦸‍♂️ SUPER PROMPT — Marvel Superhero Style!',
    prompt: '[TASK] Explain Photosynthesis | [CONTEXT] For a Grade 7 student who loves Marvel Superheroes | [FORMAT] Fun Sinhala + English comic-style story in 3 steps!',
    answer: `<strong>☀️ Step 1 — Solar Power Charge:</strong> ගහේ කොළ කියන්නේ Iron Man ගේ Arc Reactor වගේ — හිරු එළිය අල්ලගන්නවා!<br>
    <strong>💧 Step 2 — Secret Ingredients:</strong> මුල් වලින් වතුරයි, වාතයෙන් CO₂ යි එකතු කරගන්නවා.<br>
    <strong>⚡ Step 3 — Super Energy Output:</strong> ගහට කෑම (Glucose) හදලා, අපි හැමෝටම හුස්ම ගන්න Oxygen ත් දෙනවා! 🌿`
  }
};
let activePromptMode = 'boring';

function setPromptMode(mode) {
  activePromptMode = mode;
  const d = PROMPT_MODES[mode];
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  document.getElementById('lab-badge').textContent = d.badge;
  document.getElementById('lab-prompt').textContent = d.prompt;
  document.getElementById('lab-answer').innerHTML = d.answer;
  DeckSFX.pop();
}

/* ---------- SLIDE 9: DREAM HELPER ---------- */
const DREAMS = {
  doctor: {
    caption: '🩺 Future Doctor Mode — අමාරු Biology පාඩම් විනාඩියෙන් සරල සිංහලෙන්!',
    items: [
      ['🧠 සරල සිංහල පැහැදිලි කිරීම', '"හදවත රුධිරය පොම්ප කරන විදිහ" Grade 8 ළමයෙක්ට චිත්‍රපටයක් වගේ සරලව තේරුම් ගන්නවා.'],
      ['📝 තමන්ගේම Self-Test Quiz එකක්', 'පාඩම ඉවර වුණ ගමන් AI එකෙන් ප්‍රශ්න 5ක practice quiz එකක් හදාගෙන තමන්වම test කරගන්නවා.'],
      ['🔍 කුතුහලයෙන් අලුත් දේවල් හොයන්න', 'මිනිස් සිරුරේ පුදුම රහස්, නවීන වෛද්‍ය තාක්ෂණය stress නැතුව ගවේෂණය කරනවා.']
    ]
  },
  engineer: {
    caption: '⚙️ Future Engineer Mode — Maths, Physics & Coding Super Assistant!',
    items: [
      ['📐 පියවරෙන් පියවර ගණන් තේරුම් ගන්න', 'උත්තරේ නිකන්ම ගන්නේ නැතුව, ගණන හදන logic එක step-by-step සිංහලෙන් අහලා තේරුම් ගන්නවා.'],
      ['⚡ Physics Experiments & Quizzes', 'විදුලිය, බලය, චලිතය වගේ පාඩම් සැබෑ ලෝකයේ උදාහරණ එක්ක මතක තියාගන්නවා.'],
      ['💻 තමන්ගේම Mini Apps & Projects', 'පාසල් වයසෙදීම පොඩි software tools සහ calculators නිර්මාණය කරනවා!']
    ]
  },
  pilot: {
    caption: '✈️ Future Pilot Mode — Geography, Weather & Aerodynamics Explorer!',
    items: [
      ['🌍 ගුවන් යානා පියාඹන විද්‍යාව', 'Bernoulli principle, වලාකුළු සහ ගුවන් මාර්ග සරලව දෘශ්‍ය උදාහරණ එක්ක තේරුම් ගන්නවා.'],
      ['🗣️ English Speaking Practice Buddy', 'ලැජ්ජාවක් නැතුව AI එක්ක දිනපතා English සංවාද පුහුණු වෙලා confidence හදාගන්නවා!'],
      ['🧭 Interactive Knowledge Quizzes', 'ලෝක සිතියම, රටවල් සහ ගුවන් තොටුපළ ගැන විනෝදයෙන් quiz play කරනවා.']
    ]
  },
  gamedev: {
    caption: '🎮 Future Game Developer Mode — Player කෙනෙක් නෙවෙයි, Creator කෙනෙක්!',
    items: [
      ['🎨 චරිත සහ කතා නිර්මාණය', 'තමන්ගේම game storylines, characters සහ levels AI උදව්වෙන් design කරනවා.'],
      ['🕹️ 2D Games & Interactive Websites', 'විනාඩි කීපයකින් වැඩ කරන HTML/JS mini-games හදලා යාළුවන්ට share කරනවා!'],
      ['🚀 Creative Problem Solving', 'Screen time එක නාස්ති නොකර, ලෝකේ ඉහළම ඉල්ලුම තියෙන tech skill එකක් පුහුණු වෙනවා.']
    ]
  }
};

function setDream(key) {
  const d = DREAMS[key];
  document.querySelectorAll('.career-btn').forEach(b => b.classList.toggle('active', b.dataset.dream === key));
  document.getElementById('dream-caption').textContent = d.caption;
  document.getElementById('dream-features').innerHTML = d.items.map(([t, desc]) => `
    <div class="helper-item">
      <div><strong>${t}</strong><span>${desc}</span></div>
    </div>
  `).join('');
  DeckSFX.click();
}

/* ---------- SLIDE 10: LIVE GAME VOTING & LAUNCHER ---------- */
const votes = { rocket: 0, cricket: 0, dino: 0 };
const GAME_PROMPTS = {
  rocket: 'Create a single-file colorful HTML5 Canvas Space Rocket Dodger game for kids: move rocket with arrow keys or mouse, collect glowing golden stars (+10), dodge meteors, show live score and Game Over restart button.',
  cricket: 'Create a single-file colorful HTML5 Canvas Sri Lanka Cricket Catch game: move glowing AI Keeper gloves left/right to catch red cricket balls (+10) and golden sixer balls (+25), 3 wickets limit, live score.',
  dino: 'Create a single-file colorful neon HTML5 Canvas Dinosaur Jump game: press Space or click to jump a cute T-Rex over glowing cyber cacti, speed increases gradually, live score and instant restart.'
};

function addVote(key) {
  votes[key]++;
  updateVotes();
  DeckSFX.pop();
}

function updateVotes() {
  const max = Math.max(1, votes.rocket, votes.cricket, votes.dino);
  const total = votes.rocket + votes.cricket + votes.dino;
  ['rocket', 'cricket', 'dino'].forEach(k => {
    document.getElementById(`vote-count-${k}`).textContent = `${votes[k]} votes`;
    const pct = total === 0 ? 12 : Math.max(12, Math.round((votes[k] / max) * 100));
    document.getElementById(`vote-bar-${k}`).style.width = `${pct}%`;
    document.getElementById(`game-card-${k}`).classList.toggle('leading', total > 0 && votes[k] === max);
  });
}

function openLiveGame(type, title) {
  document.getElementById('game-modal-title').textContent = title;
  document.getElementById('game-modal').classList.add('open');
  document.getElementById('game-modal-copy').onclick = () => copyText(GAME_PROMPTS[type], 'Game AI Prompt Copied!');
  MiniGameEngine.start(type);
  DeckSFX.reveal();
}

function closeLiveGame() {
  MiniGameEngine.stop();
  document.getElementById('game-modal').classList.remove('open');
}

/* ---------- SLIDE 11: ROADMAP INTERACTIVE ---------- */
const ROADMAP_INFO = [
  '🌟 Month 01 — "Prompt Pro": බින්දුවේ ඉඳන් පටන් අරන් AI කියන්නේ මොකක්ද, ආරක්ෂිත නීති 3, සහ Task + Context + Format formula එකෙන් තනියම Strong Prompts ලියන මට්ටමට ගේනවා!',
  '🎨 Step 02 — Content Generation: AI වලින් stories, school presentation posters, infographics, study notes සහ creative visuals නිර්මාණය කරන හැටි ඉගෙන ගන්නවා.',
  '🎮 Step 03 — Games: අනිත් අයගේ games play කරනවා වෙනුවට, තමන්ගේම interactive mini-games හදලා යාළුවන්ට share කරන්න ඉගෙන ගන්නවා!',
  '🌐 Step 04 — Websites: තමන්ගේම portfolio / hobby website එකක් AI උදව්වෙන් ලස්සනට design කරලා publish කරන හැටි.',
  '⚙️ Step 05 — Automation: එදිනෙදා study routines, flashcards, summaries සහ smart workflows auto-pilot දාන හැටි.',
  '🏆 Step 06 — Prompt Engineering Level: ලෝකේ top tech companies හොයන advanced AI thinking & real-world problem solving මට්ටමට දරුවා පත් වෙනවා!'
];

function selectRoadStep(idx) {
  document.querySelectorAll('.road-node').forEach((n, i) => n.classList.toggle('active', i === idx));
  document.getElementById('road-detail').textContent = ROADMAP_INFO[idx];
  DeckSFX.click();
}

/* ---------- SLIDE 13: MYSTERY BOX ---------- */
function unlockMysteryBox() {
  document.getElementById('mystery-closed').style.display = 'none';
  document.getElementById('mystery-opened').classList.add('unlocked');
  DeckSFX.fanfare();
  Confetti.burst(190);
  setTimeout(() => Confetti.burst(90), 380);
}
function resetMysteryBox() {
  document.getElementById('mystery-closed').style.display = 'flex';
  document.getElementById('mystery-opened').classList.remove('unlocked');
}

/* ---------- SLIDE 14: SEMINAR-ONLY OFFER ---------- */
function unlockSeminarOffer() {
  const box = document.getElementById('seminar-offer-box');
  if (box.classList.contains('revealed')) return;
  box.classList.add('revealed');
  document.getElementById('normal-price-num').classList.add('struck');
  box.innerHTML = `
    <div style="font-size:12px;font-weight:900;letter-spacing:0.08em;color:#FFE08A;">🔥 SEMINAR-ONLY SPECIAL OFFER UNLOCKED!</div>
    <div class="offer-price-new">රු. 2,000/- <span style="font-size:16px;color:#fff;font-weight:700;">පළමු මාසය!</span></div>
    <div style="font-size:13px;font-weight:700;margin-top:4px;color:#FFF5D6;">🎁 රු. 500 Registration Discount • අද රෑ 11:59ට කලින් Register වෙන අයට පමණයි!</div>
  `;
  DeckSFX.fanfare();
  Confetti.burst(140);
}

/* ---------- SLIDE 15: LIVE STUDENT WELCOME WALL ---------- */
function addWelcomeStudent() {
  const inp = document.getElementById('welcome-name-input');
  const name = (inp.value || '').trim();
  if (!name) return;
  const wrap = document.getElementById('welcome-badges');
  const chip = document.createElement('span');
  chip.className = 'welcome-chip';
  chip.textContent = `🦸‍♂️ Welcome ${name}!`;
  wrap.appendChild(chip);
  inp.value = '';
  DeckSFX.reveal();
  Confetti.burst(70);
  showToast(`🎉 Welcome ${name} to Jan 6 Batch!`);
}

/* ---------- BOOTSTRAP ---------- */
document.addEventListener('DOMContentLoaded', () => {
  slides = Array.from(document.querySelectorAll('.slide'));
  Confetti.init();
  initAmbientCanvas();

  // Build bottom dots & overview grid
  const dotsWrap = document.getElementById('dock-progress');
  const gridWrap = document.getElementById('overview-grid');
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dock-dot';
    d.title = `${i + 1}. ${SLIDE_META[i].title}`;
    d.onclick = () => goToSlide(i);
    dotsWrap.appendChild(d);

    const card = document.createElement('button');
    card.className = 'ov-card';
    card.innerHTML = `
      <div class="ov-num">SLIDE ${String(i + 1).padStart(2, '0')} · ${SLIDE_META[i].time}</div>
      <div class="ov-title">${SLIDE_META[i].title}</div>
      <div class="ov-who">🎤 ${SLIDE_META[i].speaker}</div>
    `;
    card.onclick = () => {
      document.getElementById('grid-modal').classList.remove('open');
      goToSlide(i);
    };
    gridWrap.appendChild(card);
  });

  // Top & dock buttons
  document.getElementById('btn-prev').onclick = () => goToSlide(currentSlide - 1);
  document.getElementById('btn-next').onclick = () => goToSlide(currentSlide + 1);

  document.getElementById('btn-notes').onclick = () => {
    const dr = document.getElementById('notes-drawer');
    dr.classList.toggle('open');
    document.getElementById('btn-notes').classList.toggle('active', dr.classList.contains('open'));
  };
  document.getElementById('btn-grid').onclick = () => {
    document.getElementById('grid-modal').classList.toggle('open');
  };
  document.getElementById('btn-mute').onclick = () => {
    const m = DeckSFX.toggleMute();
    const b = document.getElementById('btn-mute');
    b.textContent = m ? '🔇' : '🔊';
    b.classList.toggle('active', m);
    showToast(m ? 'Audio Muted' : 'Sound Effects On');
  };
  document.getElementById('btn-fs').onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  };
  document.getElementById('btn-print').onclick = () => window.print();

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    if (document.getElementById('game-modal').classList.contains('open')) {
      if (e.key === 'Escape') closeLiveGame();
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goToSlide(currentSlide + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') goToSlide(currentSlide - 1);
    else if (e.key === 'Home') goToSlide(0);
    else if (e.key === 'End') goToSlide(slides.length - 1);
    else if (e.key === 'n' || e.key === 'N') document.getElementById('btn-notes').click();
    else if (e.key === 'g' || e.key === 'G') document.getElementById('btn-grid').click();
    else if (e.key === 'f' || e.key === 'F') document.getElementById('btn-fs').click();
    else if (e.key === 'm' || e.key === 'M') document.getElementById('btn-mute').click();
    else if (e.key === 'Escape') {
      document.getElementById('grid-modal').classList.remove('open');
      document.getElementById('notes-drawer').classList.remove('open');
      document.getElementById('btn-notes').classList.remove('active');
    }
  });

  // Init interactive slides
  setGame1Round(0);
  updateDemo60();
  setPromptMode('boring');
  setDream('doctor');
  updateVotes();
  selectRoadStep(0);

  // Kid name & topic listeners
  document.getElementById('kid-name-input').addEventListener('input', updateDemo60);
  document.querySelectorAll('.topic-chip').forEach(btn => {
    btn.onclick = () => {
      demo60Topic = btn.dataset.topic;
      document.querySelectorAll('.topic-chip').forEach(c => c.classList.toggle('active', c === btn));
      updateDemo60();
      DeckSFX.click();
    };
  });

  // Slide 6 compare rows
  document.querySelectorAll('.compare-row').forEach(row => {
    row.onclick = () => {
      row.classList.toggle('revealed');
      DeckSFX.pop();
    };
  });

  // Slide 7 fast-track cards
  document.querySelectorAll('.ft-card').forEach((card, idx) => {
    card.onclick = () => {
      document.querySelectorAll('.ft-card').forEach((c, i) => {
        if (i <= idx) c.classList.add('active');
      });
      DeckSFX.pop();
    };
  });

  // Slide 8 formula blocks
  document.querySelectorAll('.formula-block').forEach(b => {
    b.onclick = () => {
      b.classList.add('lit');
      DeckSFX.pop();
    };
  });

  // Slide 15 welcome input enter key
  document.getElementById('welcome-name-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') addWelcomeStudent();
  });

  // Slide 16 flip cards
  document.querySelectorAll('.flip-card').forEach(fc => {
    fc.onclick = () => {
      fc.classList.toggle('flipped');
      DeckSFX.pop();
    };
  });

  // Activate first slide
  goToSlide(0);
});
