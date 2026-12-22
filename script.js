/* ==========================================================================
   Vishal Banwari, portfolio
   No frameworks, no animation libraries. Vanilla, and quiet by default.
   The scene (pines, lake, stars, fireflies) is generated here from a seeded
   random number generator, so it is the same forest every visit.
   ========================================================================== */

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* Everything that isn't a full case study above, grouped. */
const ARCHIVE = [
  {
    group: 'Agents you can check',
    items: [
      {
        name: 'run-inspector',
        year: '2026',
        desc: 'Shows every step of a long-running agent workflow and lets a person step in safely. Over 1,500 test runs with injected crashes and timeouts it booked nothing twice; the naive version did so 398 times.',
        url: 'https://vishalbanwari.tech/run-inspector/',
      },
      {
        name: 'pr-to-po',
        year: '2026',
        desc: 'Purchase requests in, purchase orders out. A model reads the free text, code decides, and a person sees only the unclear ones. Used without the checks, the same model output gives 8 wrong orders out of 12.',
        url: 'https://vishalbanwari.tech/pr-to-po/',
      },
      {
        name: 'auditfix',
        year: '2026',
        desc: 'Audits a database against a policy and proposes a SQL migration. Findings are checked against the policy text and migrations run in a sandbox first. I also tested the judge model itself on a public benchmark.',
        url: 'https://github.com/vishalbanwari26/auditfix',
      },
      {
        name: 'feedback-chain',
        year: '2026',
        desc: 'A small pilot on whether agents notice wrong feedback. Told it came from a human expert, they gave up a right answer in 44 of 60 cases. Told it came from another model, in 9 of 60.',
        url: 'https://github.com/vishalbanwari26/feedback-chain',
      },
      {
        name: 'proven-fixes',
        year: '2026',
        desc: 'Do notes from earlier runs help the next agent write firmware? With only the fixes that passed hidden tests, 12 of 12 runs passed, against 6 of 12 without notes.',
        url: 'https://vishalbanwari.tech/proven-fixes/',
      },
      {
        name: 'claim-check',
        year: '2026',
        desc: 'Pulls every factual claim out of an AI-written draft, checks it against confirmed facts, and stops for a person. Corrections are used in the next run.',
        url: 'https://github.com/vishalbanwari26/claim-check',
      },
      {
        name: 'bill-onboard',
        year: '2026',
        desc: 'A customer sends a photo of an energy bill, a model reads it, and code checks it. Temporal keeps the process open for days while the customer corrects what was flagged.',
        url: 'https://github.com/vishalbanwari26/bill-onboard',
      },
      {
        name: 'ClusterDoctor',
        year: '2026',
        desc: 'Evidence-first root-cause analysis for AI inference apps and GPU fleets, on NVIDIA Nemotron through Nebius Token Factory. I wrote the tests down before running them, and one well-built call matched or beat a tool-using agent at about a tenth of the cost, so the agent is now the fallback. The GPU telemetry is simulated and labelled as such.',
        url: 'https://github.com/vishalbanwari26/clusterdoctor',
      },
      {
        name: 'AI Ledger',
        year: '2026',
        desc: 'Asks whether AI spend paid off, with a 95% range on every return, and says so when the data cannot tell. Runs entirely in the browser.',
        url: 'https://vishalbanwari.tech/ai-ledger/',
      },
      {
        name: 'evalhouse',
        year: '2026',
        desc: 'An evaluation lab for an LLM order-triage agent on messy real-world input. Kotlin, Spark, Delta Lake, MLflow, Databricks and Groq.',
        url: 'https://github.com/vishalbanwari26/evalhouse',
      },
      {
        name: 'cdp-draft',
        year: '2026',
        desc: 'Drafts climate-disclosure answers from a company report. Every figure carries its quote and page, sums are checked in code, and missing evidence is stated instead of guessed.',
        url: 'https://github.com/vishalbanwari26/cdp-draft',
      },
      {
        name: 'DueDiligence',
        year: '2026',
        desc: 'Document intelligence for supply-chain compliance over 139 English and German documents: extraction, entity resolution, risk classification and RAG search, each stage measured on labelled data. A TF-IDF model beat few-shot prompting, 85.2% to 81.5%.',
        url: 'https://github.com/vishalbanwari26/duediligence',
      },
      {
        name: 'memlens',
        year: '2026',
        desc: 'See why a memory was or was not retrieved. It wraps a backend\'s own retrieval and reports the scores it computed, for mnemos, mem0 or plain pgvector.',
        url: 'https://github.com/vishalbanwari26/memlens',
      },
      {
        name: 'mcp-shop-agent',
        year: '2026',
        desc: 'An agent that takes real actions inside a business system over MCP. The server holds the credentials and enforces the rules, so the agent only ever sees tool names and JSON.',
        url: 'https://github.com/vishalbanwari26/mcp-shop-agent',
      },
      {
        name: 'Cortex',
        year: '2026',
        desc: 'A provider-agnostic orchestrator: a vision model for perception, multi-step planning, sub-agents, and a critic that triggers replanning when a step fails. Swap the model without touching the agent.',
        url: 'https://github.com/vishalbanwari26/cortex',
      },
      {
        name: 'mastra-memory-fidelity',
        year: '2026',
        desc: 'Does an agent\'s memory keep straight who said what? In 2 of 11 real sessions, Mastra\'s Observer wrote what the agent had found down as something the user said.',
        url: 'https://github.com/vishalbanwari26/mastra-memory-fidelity',
      },
    ],
  },
  {
    group: 'Energy and industry',
    items: [
      {
        name: 'second-plant',
        year: '2026',
        desc: 'Takes an agent from one plant to the next. A model proposes which tag means what, data checks catch wrong units and swapped columns, and an engineer approves. Without the checks, all 21 fault runs raised a false alarm.',
        url: 'https://vishalbanwari.tech/second-plant/',
      },
      {
        name: 'loadshift',
        year: '2026',
        desc: 'When should a flexible factory load run? Finds the cheapest slots in German day-ahead prices, updated every day. Built in about 30 minutes.',
        url: 'https://vishalbanwari.tech/loadshift/',
      },
      {
        name: 'gridfeed',
        year: '2026',
        desc: 'Measurement integration for a grid digital twin. Two sensor vendors over MQTT, a device over IEC 104 with my own client, and CSV backfill, all into TimescaleDB and checked against a real SimBench grid model.',
        url: 'https://github.com/vishalbanwari26/gridfeed',
      },
      {
        name: 'pvfleet',
        year: '2026',
        desc: 'A GraphQL API over solar fleet telemetry, TypeScript end to end. One dashboard query in 6 database queries instead of 95, and a cost budget that refuses expensive queries before they run.',
        url: 'https://github.com/vishalbanwari26/pvfleet',
      },
    ],
  },
  {
    group: 'Learning, voice and developer tools',
    items: [
      {
        name: 'Think First',
        year: '2026',
        desc: 'Interview prep that scrolls like Reels. Every card is one small problem, the answer shows only after you commit, and missed cards come back.',
        url: 'https://vishalbanwari.tech/think-first/',
      },
      {
        name: 'voice-coach',
        year: '2026',
        desc: 'A mock interviewer and a German tutor I can talk to like a phone call, and talk over. Installs on a phone from the browser.',
        url: 'https://vishalbanwari.tech/voice-coach/',
      },
      {
        name: 'deepdive',
        year: '2026',
        desc: 'Turns the repository you are in into a ten-minute project talk for a technical interview, with a source for every number.',
        url: 'https://vishalbanwari.tech/deepdive/',
      },
      {
        name: 'flowscope',
        year: '2026',
        desc: 'Explains how a Python or TypeScript project works on one page, made from what its tests actually run.',
        url: 'https://vishalbanwari.tech/flowscope/',
      },
      {
        name: 'Walkthrough',
        year: '2026',
        desc: 'A voice agent that gives a live product demo by operating a web app in a real browser. You can interrupt it, or break the app while it talks.',
        url: 'https://github.com/vishalbanwari26/walkthrough',
      },
    ],
  },
  {
    group: 'Earlier',
    items: [
      {
        name: 'HILL Framework',
        year: '2025',
        desc: 'Human in the Latent Loop. Lets a person reshape latent representations during training through a distillation-inspired objective.',
        url: 'https://www.arxiv.org/pdf/2505.06325',
      },
      {
        name: 'Tasteful RAG',
        year: '2024',
        desc: 'Retrieval-augmented generation built for style transfer. An ensemble retriever pairs Chroma dense vectors with BM25, and style lives at the prompt layer rather than in the weights.',
        url: 'https://github.com/vishalbanwari26/TASTEFUL_RAG',
      },
      {
        name: 'Continual Video Anomaly Detection',
        year: '2024',
        desc: 'Continual learning on RGB frames of ATARI gameplay. Incremental updates that detect anomalous behaviour without catastrophic forgetting.',
        url: 'https://github.com/vishalbanwari26/CLAD',
      },
      {
        name: 'LLM Translation',
        year: '2024',
        desc: 'bloomz-3b fine-tuned for German to French translation with PEFT/LoRA, scored on BLEU and BERTScore, served through Gradio.',
        url: 'https://github.com/vishalbanwari26/FineTuningLLMforLanguageTranslation',
      },
      {
        name: 'RAG Bot Study',
        year: '2024',
        desc: 'Retrieval over academic PDFs. Upload papers, ask questions, generate MCQs, on local embeddings and Groq models.',
        url: 'https://github.com/vishalbanwari26/RAG-BOT-STUDY',
      },
      {
        name: 'Multi-Agent Meal Planner',
        year: '2024',
        desc: 'Agents that negotiate a daily meal plan against dietary preferences, nutritional targets and a budget.',
        url: 'https://github.com/vishalbanwari26/MULTI-AGENT-MEAL-PLANNER',
      },
    ],
  },
];

document.documentElement.classList.add('js-anim');

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initTheme();
  initScene();
  initCairn();
  initTrail();
  initArchive();
  initReveal();
  initNav();
  initDemos();
  initLantern();
});

/* ── Seeded randomness ──────────────────────────────────────────────────── */
function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Loader: a cairn builds itself ──────────────────────────────────────── */
function initLoader() {
  const loader = $('#loader');
  if (!loader) return;
  const FLOOR = REDUCED ? 0 : 1300;
  const start = performance.now();
  const dismiss = () => {
    const wait = Math.max(0, FLOOR - (performance.now() - start));
    setTimeout(() => { loader.classList.add('is-done'); setTimeout(() => loader.remove(), 700); }, wait);
  };
  if (document.readyState === 'complete') dismiss();
  else window.addEventListener('load', dismiss, { once: true });
}

/* ── Theme: night by default, day on request ────────────────────────────── */
function initTheme() {
  const btn = $('#themeToggle');
  const apply = (id) => {
    document.documentElement.setAttribute('data-theme', id);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim());
  };
  let stored = null;
  try { stored = localStorage.getItem('vb-theme-v2'); } catch (e) { /* private mode */ }
  apply(stored === 'day' ? 'day' : 'night');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'night' ? 'day' : 'night';
    try { localStorage.setItem('vb-theme-v2', next); } catch (e) { /* ignore */ }
    apply(next);
  });
}

/* ── The scene: pines, lake, stars, fireflies, grass ────────────────────── */
function initScene() {
  const scene = $('#scene');
  if (!scene) return;

  // Pine ridges. Each ridge is one path: a rolling hill plus separate tree
  // polygons wound the same way, so they merge into one silhouette.
  const ridge = (el, { seed, base, amp, treeH, treeW }) => {
    if (!el) return;
    const r = rng(seed);
    const hill = (x) => base - (Math.sin(x / 210 + seed) * amp + Math.sin(x / 83 + seed * 2) * amp * 0.38);
    let d = 'M0 320 L0 ' + hill(0).toFixed(1);
    for (let x = 0; x <= 1440; x += 12) d += ' L' + x + ' ' + hill(x).toFixed(1);
    d += ' L1440 320 Z';
    let x = -treeW;
    while (x < 1440) {
      const y = hill(Math.max(0, x)) + 3;
      const h = treeH * (0.55 + r() * 0.9);
      const w = treeW * (0.7 + r() * 0.7);
      const p = (px, py) => (x + w * px).toFixed(1) + ' ' + (y - h * py).toFixed(1);
      d += ` M${p(0, 0)} L${p(0.2, 0.3)} L${p(0.07, 0.3)} L${p(0.32, 0.6)} L${p(0.18, 0.6)} L${p(0.5, 1)} L${p(0.82, 0.6)} L${p(0.68, 0.6)} L${p(0.93, 0.3)} L${p(0.8, 0.3)} L${p(1, 0)} Z`;
      x += w * (0.5 + r() * 0.55);
    }
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    el.appendChild(path);
  };
  ridge($('#ridgeFar'),  { seed: 3, base: 250, amp: 26, treeH: 46, treeW: 22 });
  ridge($('#ridgeMid'),  { seed: 8, base: 262, amp: 20, treeH: 58, treeW: 27 });
  ridge($('#ridgeNear'), { seed: 14, base: 276, amp: 12, treeH: 74, treeW: 34 });

  // Water shimmer: thin lines that fade in and out.
  const lake = $('#lake');
  if (lake) {
    const r = rng(21);
    for (let i = 0; i < 34; i++) {
      const line = document.createElement('i');
      line.className = 'wl';
      line.style.top = (6 + (i / 34) * 88).toFixed(1) + '%';
      line.style.left = (r() * 92).toFixed(1) + '%';
      line.style.width = (3 + r() * 11).toFixed(1) + '%';
      line.style.animationDelay = (-r() * 6).toFixed(2) + 's';
      line.style.animationDuration = (4 + r() * 5).toFixed(2) + 's';
      lake.appendChild(line);
    }
  }

  // Stars
  const stars = $('#stars');
  if (stars && !REDUCED) {
    const r = rng(5);
    for (let i = 0; i < 70; i++) {
      const s = document.createElement('i');
      s.style.left = (r() * 100).toFixed(1) + '%';
      s.style.top = (r() * 100).toFixed(1) + '%';
      const size = r() < 0.15 ? 3 : 2;
      s.style.width = s.style.height = size + 'px';
      s.style.animationDelay = (-r() * 4).toFixed(2) + 's';
      s.style.animationDuration = (3 + r() * 4).toFixed(2) + 's';
      stars.appendChild(s);
    }
  }

  // Fireflies
  const ff = $('#fireflies');
  if (ff && !REDUCED) {
    const r = rng(9);
    for (let i = 0; i < 22; i++) {
      const f = document.createElement('i');
      f.style.left = (4 + r() * 92).toFixed(1) + '%';
      f.style.top = (r() * 92).toFixed(1) + '%';
      f.style.setProperty('--dx', ((r() - 0.5) * 120).toFixed(0) + 'px');
      f.style.setProperty('--dy', ((r() - 0.7) * 90).toFixed(0) + 'px');
      f.style.setProperty('--dur', (9 + r() * 9).toFixed(1) + 's');
      f.style.setProperty('--bl', (3 + r() * 4).toFixed(1) + 's');
      f.style.animationDelay = (-r() * 10).toFixed(1) + 's, ' + (-r() * 5).toFixed(1) + 's';
      ff.appendChild(f);
    }
  }

  // Grass along the shore
  const grass = $('#grass');
  if (grass) {
    const r = rng(33);
    let d = '';
    for (let i = 0; i < 230; i++) {
      const x = r() * 1440;
      const y = 128 + r() * 108;
      const h = 12 + r() * 30;
      const lean = (r() - 0.5) * 16;
      d += `M${x.toFixed(0)} ${y.toFixed(0)}q${(lean * 0.3).toFixed(1)} ${(-h * 0.55).toFixed(0)} ${lean.toFixed(0)} ${(-h).toFixed(0)}`;
    }
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    grass.appendChild(path);
  }

  // A little parallax: the far ridges drift slower than the near ones.
  if (!REDUCED) {
    const layers = [['#ridgeFar', 0.10], ['#ridgeMid', 0.18], ['#ridgeNear', 0.26], ['.celestial', 0.06]]
      .map(([sel, k]) => [$(sel), k]).filter(([el]) => el);
    let ticking = false;
    const run = () => {
      const y = Math.min(window.scrollY, window.innerHeight);
      layers.forEach(([el, k]) => { el.style.transform = `translateY(${(y * k).toFixed(1)}px)`; });
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
  }
}

/* ── The cairn: stack a stone, and see how far you get ──────────────────── */
function initCairn() {
  const svg = $('#cairn');
  const group = $('#cairnStones');
  if (!svg || !group) return;
  const NS = 'http://www.w3.org/2000/svg';
  const SPECS = [ // [rx, ry, dx], widest at the bottom
    [38, 12, 0], [30, 10, 3], [24, 9, -3], [18, 7.5, 2], [14, 6.5, -2], [10, 5.5, 1], [7, 4.5, 0],
  ];
  const hint = $('#cairnHint');
  const say = (t) => { if (hint) { hint.textContent = t; hint.style.animation = 'none'; hint.style.opacity = '.9'; hint.style.display = ''; } };
  let count = 4;
  let busy = false;

  const y = (i) => -(SPECS.slice(0, i).reduce((a, s) => a + s[1] * 1.55, 0)) - SPECS[i][1];

  function stone(i, drop) {
    const [rx, ry, dx] = SPECS[i];
    const e = document.createElementNS(NS, 'ellipse');
    e.setAttribute('class', 'st' + (i % 2 ? ' alt' : '') + (drop ? ' drop' : ''));
    e.setAttribute('rx', rx); e.setAttribute('ry', ry);
    e.setAttribute('cx', dx); e.setAttribute('cy', y(i).toFixed(1));
    group.appendChild(e);
    return e;
  }
  const build = (n) => { group.innerHTML = ''; for (let i = 0; i < n; i++) stone(i, false); };
  build(count);

  function add() {
    if (busy) return;
    if (count >= SPECS.length) { // too tall: it topples
      busy = true;
      say('Balance is hard. Starting again.');
      $$('.st', group).forEach((s, i) => {
        s.classList.add('topple');
        const dir = i % 2 ? 1 : -1;
        s.style.transform = `translate(${dir * (40 + i * 14)}px, ${12 + i * 3}px) rotate(${dir * 160}deg)`;
      });
      setTimeout(() => { count = 3; build(count); busy = false; }, 1200);
      return;
    }
    stone(count, true);
    count += 1;
    if (count === SPECS.length) say('Seven stones. One more and it falls.');
    else say(['Nice.', 'Steady hands.', 'Still standing.', 'Careful now.'][count % 4]);
  }
  svg.addEventListener('click', add);
  svg.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); add(); } });

  const foot = $('.foot-cairn');
  if (foot) { foot.style.cursor = 'pointer'; foot.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); setTimeout(add, REDUCED ? 0 : 900); }); }
}

/* ── The trail: draws itself down the margin ────────────────────────────── */
function initTrail() {
  const trail = $('#trail');
  const draw = $('#trailDraw');
  const dot = $('#trailDot');
  if (!trail || !draw || !dot) return;
  const mq = window.matchMedia('(min-width: 1260px)');
  let len = 0;

  const hero = $('#top');
  let top = 0;
  const size = () => {
    top = hero ? hero.offsetHeight : window.innerHeight;
    trail.style.top = top + 'px';
    trail.style.height = Math.max(400, document.documentElement.scrollHeight - top) + 'px';
    len = draw.getTotalLength();
    draw.style.strokeDasharray = len;
    update();
  };
  const update = () => {
    if (!mq.matches || !len) return;
    const start = top * 0.45;
    const max = document.documentElement.scrollHeight - window.innerHeight - start;
    const p = max > 0 ? Math.min(1, Math.max(0, (window.scrollY - start) / max)) : 0;
    draw.style.strokeDashoffset = len * (1 - p);
    dot.style.opacity = p > 0.003 ? '1' : '0';
    const pt = draw.getPointAtLength(len * p);
    dot.style.transform = `translate(${(pt.x * trail.clientWidth / 60).toFixed(1)}px, ${(pt.y * trail.clientHeight / 1000).toFixed(1)}px)`;
  };
  let ticking = false;
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { update(); ticking = false; }); } }, { passive: true });
  window.addEventListener('resize', size);
  window.addEventListener('load', size);
  size();
}

/* ── Back issues ────────────────────────────────────────────────────────── */
function initArchive() {
  const list = $('#archiveList');
  if (!list) return;
  const row = (p) => `
    <li class="archive-row">
      <a href="${p.url}" target="_blank" rel="noopener">
        <span class="archive-year">${p.year} &nbsp;↗</span>
        <span class="archive-name">${p.name}</span>
        <span class="archive-desc">${p.desc}</span>
      </a>
    </li>`;
  list.innerHTML = ARCHIVE.map((g) => `
    <h4 class="archive-group">${g.group}</h4>
    <ul class="archive-list">${g.items.map(row).join('')}</ul>
  `).join('');
}

/* ── Scroll reveal ──────────────────────────────────────────────────────── */
function initReveal() {
  const items = $$('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });
  items.forEach((el) => io.observe(el));
}

/* ── Nav ────────────────────────────────────────────────────────────────── */
function initNav() {
  const nav = $('#nav');
  const burger = $('#navBurger');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  if (burger) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    $$('.nav-link', nav).forEach((a) => a.addEventListener('click', () => { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }));
  }
  // highlight the section you are in
  const links = new Map($$('.nav-link').map((a) => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const link = links.get(e.target.id);
        if (link && e.isIntersecting) { links.forEach((l) => l.classList.remove('is-active')); link.classList.add('is-active'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }
}

/* ── Demo recordings: play only while on screen ─────────────────────────── */
function initDemos() {
  const videos = $$('video.case-demo-media');
  if (!videos.length || REDUCED || !('IntersectionObserver' in window)) return;
  const onScreen = new Set();
  const start = (v) => { if (v.preload === 'none') v.preload = 'auto'; if (!document.hidden) v.play().catch(() => {}); };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { onScreen.add(v); start(v); } else { onScreen.delete(v); if (!v.paused) v.pause(); }
    });
  }, { threshold: 0.25 });
  videos.forEach((v) => io.observe(v));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) onScreen.forEach(start); });
}

/* ── Lantern: a warm light that follows the cursor (night, mouse only) ──── */
function initLantern() {
  const el = $('#lantern');
  if (!el || REDUCED || !window.matchMedia('(pointer: fine)').matches) return;
  let raf = 0;
  window.addEventListener('pointermove', (e) => {
    el.classList.add('on');
    if (raf) return;
    raf = requestAnimationFrame(() => { el.style.setProperty('--mx', e.clientX + 'px'); el.style.setProperty('--my', e.clientY + 'px'); raf = 0; });
  }, { passive: true });
  document.addEventListener('pointerleave', () => el.classList.remove('on'));
}
