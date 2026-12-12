/* --------------------------------------------------------------------------
   7. GAMIFIED RESUME & LOGIC GATE MINI-GAME (+10% BONUS REQUIREMENT)
   -------------------------------------------------------------------------- */
let currentXP = 2450;
const inspectedNodes = new Set(['cs']);

const SKILL_DETAILS = {
  cs: {
    tag: 'ACTIVE TELEMETRY // NODE 01',
    title: 'Computer Science Core @ ADA University',
    body: 'Pursuing a B.Sc. in Computer Science in Baku. Built hands-on foundations in structured programming, Boolean algebra, hardware logic gates, version control with Git, and responsive web engineering through SITE 1101.',
    metrics: [
      ['Problem Solving & Algorithms', 92],
      ['Frontend Architecture & Git', 88]
    ]
  },
  lang: {
    tag: 'ACTIVE TELEMETRY // NODE 02',
    title: 'Languages & Technical Fluency',
    body: 'Fluent across Azerbaijani (native), English (academic & technical), Turkish, and Russian—enabling seamless collaboration with international engineering teams, documentation research, and cross-cultural presentations.',
    metrics: [
      ['Azerbaijani, English & Russian', 100],
      ['C++, Python, Java, HTML/CSS, Photoshop & Figma', 95]
    ]
  },
  guitar: {
    tag: 'ACTIVE TELEMETRY // NODE 03',
    title: 'Acoustic Guitar & Audio Engineering',
    body: 'Six years of playing acoustic fingerstyle and electric guitar. Applying pattern recognition, rhythm timing, and harmonic structure from music directly into interactive UI motion and audio-reactive web apps.',
    metrics: [
      ['Fingerstyle & Arrangement', 94],
      ['WebAudio & Rhythm Sequencing', 82]
    ]
  },
  activities: {
    tag: 'ACTIVE TELEMETRY // NODE 04',
    title: 'Conducted Activities & Campus Leadership',
    body: 'Playing guitar, training in karate for over 9 years, coming from ADA School to ADA University, and actively building multiple confidential projects outside ADA University.',
    metrics: [
      ['Technical Mentorship (Hour of Code)', 95],
      ['Hardware & Team Collaboration', 89]
    ]
  }
};

function addXP(amount) {
  currentXP += amount;
  const xpEl = document.getElementById('xp-counter');
  const barEl = document.getElementById('xp-bar-fill');
  const rankEl = document.getElementById('player-rank');
  if (xpEl) xpEl.textContent = currentXP.toLocaleString();
  const pct = Math.min(100, Math.round(((currentXP - 2000) / 1600) * 100));
  if (barEl) barEl.style.width = `${pct}%`;

  if (currentXP >= 3200 && rankEl) {
    rankEl.textContent = 'LVL 05 // GRANDMASTER';
  }
}

window.inspectSkillNode = function (key, btnEl) {
  document.querySelectorAll('.skill-node-card').forEach(c => {
    c.classList.remove('border-2', 'border-acid');
    c.classList.add('border', 'border-white/15');
  });
  if (btnEl) {
    btnEl.classList.remove('border', 'border-white/15');
    btnEl.classList.add('border-2', 'border-acid');
  }

  const info = SKILL_DETAILS[key];
  if (!info) return;
  document.getElementById('inspector-tag').textContent = info.tag;
  document.getElementById('inspector-title').textContent = info.title;
  document.getElementById('inspector-body').textContent = info.body;
  document.getElementById('inspector-metrics').innerHTML = info.metrics
    .map(([label, val]) => `
      <div class="flex justify-between font-mono text-xs pt-1">
        <span class="text-muted">${label}</span>
        <span class="text-acid">${val}%</span>
      </div>
      <div class="w-full h-1.5 bg-white/10 rounded-full"><div class="h-full bg-acid rounded-full" style="width:${val}%"></div></div>
    `)
    .join('');

  if (!inspectedNodes.has(key)) {
    inspectedNodes.add(key);
    addXP(150);
    const countEl = document.getElementById('unlocked-count');
    if (countEl) countEl.textContent = `${inspectedNodes.size} / 4 INSPECTED`;
  }
};

const gateInputs = { A: 0, B: 0, C: 0 };
let gateSolved = false;

window.toggleGateInput = function (pin) {
  gateInputs[pin] = gateInputs[pin] === 0 ? 1 : 0;
  const btn = document.getElementById(`btn-gate-${pin}`);
  if (btn) {
    btn.innerHTML = `INPUT ${pin}: <span class="${gateInputs[pin] ? 'text-acid' : 'text-muted'}">${gateInputs[pin]}</span>`;
  }

  const q = (gateInputs.A && gateInputs.B) || (!gateInputs.C) ? 1 : 0;
  const outEl = document.getElementById('gate-output-val');
  const statusEl = document.getElementById('gate-status');

  if (q === 1 && gateInputs.C === 1) {
    if (outEl) {
      outEl.textContent = '1 — CIRCUIT OVERCLOCKED!';
      outEl.className = 'font-bold text-acid';
    }
    if (statusEl) {
      statusEl.textContent = 'STATUS: UNLOCKED (+500 XP)';
      statusEl.className = 'font-mono text-[11px] text-acid font-bold';
    }
    if (!gateSolved) {
      gateSolved = true;
      addXP(500);
    }
  } else if (outEl) {
    outEl.textContent = `${q} (Need Q=1 while C=1)`;
    outEl.className = 'font-bold text-chalk';
  }
};
