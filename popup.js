// EvoHamza Free Extension — popup

const CDN       = 'https://cdn.eu.evoworld.io';
const ASSET     = 'https://evohamza.com';
const SITE      = 'https://evohamza.com';

// Official effect definitions
const BASE_EVOL_EFFECTS = [
  { key: 'fireworks',        label: 'Fireworks',        path: '/sprites/effects/lvlup/fireworks/',        frames: 10 },
  { key: 'fireworks_double', label: 'Double Fireworks', path: '/sprites/effects/lvlup/fireworks_double/', frames: 15 },
  { key: 'stars',            label: 'Stars',            path: '/sprites/effects/lvlup/stars/',            frames: 20 },
  { key: 'confetti_pop',     label: 'Confetti Pop',     path: '/sprites/effects/lvlup/confetti_pop/',     frames: 15 },
  { key: 'leaf_vortex',      label: 'Leaf Vortex',      path: '/sprites/effects/lvlup/leaf_vortex/',      frames: 19 },
  { key: 'level_up_pop',     label: 'Level Up Pop',     path: '/sprites/effects/lvlup/level_up_pop/',     frames: 15 },
  { key: 'pixel_ascend',     label: 'Pixel Ascend',     path: '/sprites/effects/lvlup/pixel_ascend/',     frames: 15 },
  { key: 'thunderbolt',      label: 'Thunderbolt',      path: '/sprites/effects/lvlup/thunderbolt/',      frames: 16 },
];
const BASE_KILL_EFFECTS = [
  { key: 'k_skull',  label: 'Exploding Skull', path: '/sprites/effects/kill/exploding_skull/', frames: 14 },
  { key: 'k_nova',   label: 'Exploding Nova',  path: '/sprites/effects/kill/exploding_nova/',  frames: 11 },
  { key: 'k_dust',   label: 'Dust',            path: '/sprites/effects/kill/dust/',            frames: 4  },
  { key: 'k_bats',   label: 'Bat Swarm',       path: '/sprites/effects/kill/bat_swarm/',       frames: 16 },
  { key: 'k_bones',  label: 'Bone Burst',      path: '/sprites/effects/kill/bone_burst/',      frames: 15 },
  { key: 'k_chomp',  label: 'Chomp Snap',      path: '/sprites/effects/kill/chomp_snap/',      frames: 13 },
  { key: 'k_heart',  label: 'Heart Break',     path: '/sprites/effects/kill/heart_break/',     frames: 14 },
];
const CUSTOM_EVOL_EFFECTS = [
  { key: 'cosmic',     label: 'Cosmic Singularity', group: 'legendary',  variant: 'cosmic',     frames: 12 },
  { key: 'kitsune_fx', label: 'Kitsune Ascension',  group: 'legendary',  variant: 'kitsune',    frames: 12 },
  { key: 'phoenix_fx', label: 'Phoenix Rebirth',     group: 'legendary',  variant: 'phoenix',    frames: 15 },
  { key: 'azazel_fx',  label: 'Azazel Awakening',    group: 'legendary',  variant: 'azazel',     frames: 12 },
  { key: 'gladiator_fx', label: "Gladiator's Triumph", group: 'legendary', variant: 'gladiator', frames: 14 },
  { key: 'haunting',   label: 'Haunted Ascension',   group: 'spooky',     variant: 'haunting',   frames: 14 },
  { key: 'aurora',     label: 'Aurora',              group: 'realistic',  variant: 'aurora',     frames: 13 },
  { key: 'ascension',  label: 'Divine Ascension',    group: 'divine',     variant: 'ascension',  frames: 20 },
  { key: 'timeburst',  label: 'Chrono Ascension',    group: 'chrono',     variant: 'timeburst',  frames: 20 },
  { key: 'wildbloom',  label: 'Wild Bloom',          group: 'verdant',    variant: 'wildbloom',  frames: 20 },
  { key: 'prismburst', label: 'Prism Burst',         group: 'crystal',    variant: 'prismburst', frames: 20 },
];
const CUSTOM_KILL_EFFECTS = [
  { key: 'horizon4',       label: 'Event Horizon',        group: 'killlegend',  variant: 'horizon4',       frames: 3  },
  { key: 'kitsune11',      label: "Kitsune's Curse",      group: 'killlegend',  variant: 'kitsune11',      frames: 5  },
  { key: 'phoenix11',      label: "Phoenix's Pyre",       group: 'killlegend',  variant: 'phoenix11',      frames: 5  },
  { key: 'singularity11',  label: 'Singularity Collapse', group: 'killlegend',  variant: 'singularity11',  frames: 6  },
  { key: 'gladiator11',    label: "Gladiator's Verdict",  group: 'killlegend',  variant: 'gladiator11',    frames: 6  },
  { key: 'judgment11',     label: 'Divine Judgment',      group: 'divinekill',  variant: 'judgment11',     frames: 11 },
  { key: 'timeshatter11',  label: 'Time Shatter',         group: 'chronokill',  variant: 'timeshatter11',  frames: 11 },
  { key: 'thornreap11',    label: 'Thorn Reap',           group: 'verdantkill', variant: 'thornreap11',    frames: 11 },
  { key: 'shatter11',      label: 'Crystal Shatter',      group: 'crystalkill', variant: 'shatter11',      frames: 11 },
];

const TOMB_LABELS = {azazel:"Azazel's Tombstone",brokenHeart:'Broken Heart',coffin:'Coffin',demonic:'Demonic Tombstone',flowers:'Flowers',kitsune:"Kitsune's Tombstone",phoenix:"Phoenix's Tombstone",pixel:'Bit Tombstone',skeleton:'Skeleton',stone:'Stone Tombstone',sweetSoul:'Sweet Soul',talos:"Talos's Tombstone",wooden:'Wooden Tombstone'};
const BASE_TOMBS = ['azazel','brokenHeart','coffin','demonic','flowers','kitsune','phoenix','pixel','skeleton','stone','sweetSoul','talos','wooden'];

const ALL_CDNS = ['https://cdn.eu.evoworld.io','https://cdn.na.evoworld.io','https://cdn1.as.evoworld.io','https://cdn2.as.evoworld.io','https://cdn1.sa.evoworld.io','https://cdn1.aus.evoworld.io','https://evoworld.io/cdn'];

function mapFrames(n, m) {
  if (m <= 1 || n <= 1) return Array.from({length: n}, () => 1);
  return Array.from({length: n}, (_, i) => Math.round((i/(n-1))*(m-1)) + 1);
}

function offFxUrl(e, n) { return CDN + e.path + n + '.png?evhfx=1'; }

function skinLabel(id) {
  const KNOWN = { imperialDestroyer:'Imperial Destroyer',infernalBaron:'Infernal Baron',infernalBlacksmith:'Infernal Blacksmith',skullWarrior:'Skull Warrior',voidEye:'Void Eye',ladyhell:'Lady Hell',retroKnight:'Retro Knight',goldenKnight:'Golden Knight',cryptLord:'Crypt Lord',twinBladeEvil:'Twin Blade Evil',darkGladiator:'Dark Gladiator',botAi:'Bot AI','boss-old':'Boss (Old)',ninja2:'Ninja 2',faceless:'Faceless',pineapple:'Pineapple',prehistoric:'Prehistoric',dragonLord:'Dragon Lord',fallenKnight:'Fallen Knight',darkmatter:'Dark Matter',anarchess:'Anarchess',rebellious:'Rebellious',kingjustice:'King Justice',soulDivider:'Soul Divider',crybaby:'Cry Baby',ladybug:'Ladybug',mafioso:'Mafioso',impWisp:'Imp Wisp',screamingGhost:'Screaming Ghost',enamored:'Enamored',dapper:'Dapper',demon:'Demon' };
  if (KNOWN[id]) return KNOWN[id];
  let s = id;
  s = s.replace(/_1$/, '').replace(/_(\d+)$/, ' (Alt)').replace(/v(\d+)$/, ' v$1');
  s = s.replace(/^valentines(\d{4})/i, "Valentine's $1 ").replace(/^patrick(\d{4})/i, "St Patrick's $1 ").replace(/^lunar(\d{4})/i, 'Lunar $1 ').replace(/^halloween(\d{4})/i, 'Halloween $1 ').replace(/^easter(\d{4})/i, 'Easter $1 ').replace(/^xmas(\d{4})/i, 'Xmas $1 ').replace(/^birthday(\d{4})/i, 'Birthday $1 ');
  s = s.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([a-zA-Z])(\d{4})/g, '$1 $2').replace(/-/g, ' ');
  return s.trim().replace(/\b\w/g, c => c.toUpperCase());
}

// State
let state   = { redirects: [], tex_active: null };
let catalog = null;
let activeChar = 'grimReaper';
let activeSkinFilter = 'all';
let activeEtype = 'evol';
let activeEsub = 'normal';

function send(msg) {
  return new Promise(r => chrome.runtime.sendMessage(msg, r));
}

async function saveRedirects() {
  await send({ type: 'setRedirects', redirects: state.redirects });
  updateBadge();
}

function updateBadge() {
  const n = state.redirects.length + (state.tex_active ? 1 : 0);
  const el = document.getElementById('activeBadge');
  if (n > 0) { el.textContent = n + ' active'; el.style.display = ''; }
  else el.style.display = 'none';
}

// ── Skins ─────────────────────────────────────────────────────────────────────

function getActiveRedirect(char) {
  return state.redirects.find(r => !r.type && r.char === char);
}

function renderSkins() {
  const grid = document.getElementById('skinGrid');
  if (!catalog) { grid.innerHTML = '<div class="loading">Catalog unavailable — skins from server not loaded.</div>'; return; }

  const eventSet = new Set(catalog.event || []);
  const official = (catalog.official || {})[activeChar] || [];
  const custom   = ((catalog.custom || {})[activeChar] || []).map(s => ({ ...s, isCustom: true }));

  let skins = [];
  if (activeSkinFilter === 'custom') {
    skins = custom;
  } else {
    const normalList = activeSkinFilter === 'event'
      ? official.filter(k => eventSet.has(k))
      : activeSkinFilter === 'normal'
        ? official.filter(k => !eventSet.has(k))
        : official;
    skins = normalList.map(k => ({ key: k }));
    if (activeSkinFilter === 'all' || activeSkinFilter === 'custom') skins = skins.concat(custom);
  }

  const active = getActiveRedirect(activeChar);
  const fromVal = document.getElementById('skinFrom').value;

  const THUMB_ANIM = { grimReaper: 'idle', pumpkinGhost: 'flying', ghostlyReaper: 'flying', ghost: 'flying' };
  const anim = THUMB_ANIM[activeChar] || 'idle';

  grid.innerHTML = '';
  for (const skin of skins) {
    const key = skin.key || skin;
    const isActive = active && active.to === key;
    const isEvent = eventSet.has(key);
    const isCustom = !!skin.isCustom;

    const thumbUrl = isCustom && skin.thumb
      ? skin.thumb
      : activeChar === 'ghost'
        ? `${CDN}/sprites/characters/${activeChar}/${key}/flying/1.png`
        : `${CDN}/sprites/characters/${activeChar}/${key}/${anim}/1.png`;

    const card = document.createElement('div');
    card.className = 'skin-card' + (isActive ? ' active' : '') + (isCustom ? ' custom-skin' : '');
    card.title = skinLabel(key);

    const img = document.createElement('img');
    img.className = 'skin-thumb';
    img.src = thumbUrl;
    img.alt = '';
    img.onerror = () => { img.style.display='none'; const ph=document.createElement('div'); ph.className='skin-thumb-err'; ph.textContent='🎭'; card.insertBefore(ph,img); };

    const lbl = document.createElement('div');
    lbl.className = 'skin-label';
    lbl.textContent = skinLabel(key);

    card.appendChild(img);
    if (isEvent) { const badge = document.createElement('div'); badge.className='event-badge'; badge.textContent='Event'; card.appendChild(badge); }
    card.appendChild(lbl);
    card.addEventListener('click', () => onSkinClick(key, skin));
    grid.appendChild(card);
  }
}

function onSkinClick(key, skinData) {
  const fromVal = document.getElementById('skinFrom').value || 'default';
  const existing = getActiveRedirect(activeChar);

  if (existing && existing.to === key) {
    // Clicking active skin deselects it
    state.redirects = state.redirects.filter(r => !(r.char === activeChar && !r.type));
  } else {
    const entry = { char: activeChar, from: fromVal, to: key };
    if (skinData && skinData.isCustom && skinData.frames) {
      // Custom skin — frames are bundled in catalog
    }
    if (existing) {
      const idx = state.redirects.indexOf(existing);
      state.redirects[idx] = entry;
    } else {
      state.redirects.push(entry);
    }
  }
  saveRedirects();
  renderSkins();
}

function populateSkinFrom() {
  const sel = document.getElementById('skinFrom');
  const official = (catalog ? (catalog.official || {})[activeChar] : null) || [];
  const eventSet = new Set(catalog ? catalog.event : []);
  sel.innerHTML = '<option value="default">Default skin</option>';
  for (const k of official) {
    const opt = document.createElement('option');
    opt.value = k; opt.textContent = skinLabel(k) + (eventSet.has(k) ? ' (event)' : '');
    sel.appendChild(opt);
  }
  const active = getActiveRedirect(activeChar);
  if (active) sel.value = active.from || 'default';
}

// ── Pets ──────────────────────────────────────────────────────────────────────

function renderPets() {
  const grid = document.getElementById('petGrid');
  grid.innerHTML = '';
  const active = state.redirects.find(r => r.type === 'pet');
  const CDN_PET = `${CDN}/sprites/pets`;
  for (let id = 1; id <= 42; id++) {
    const isActive = active && active.to === String(id);
    const card = document.createElement('div');
    card.className = 'pet-card' + (isActive ? ' active' : '');
    const img = document.createElement('img');
    img.className = 'pet-thumb';
    img.src = `${CDN_PET}/${id}/1.png`;
    img.alt = '';
    img.onerror = () => img.style.opacity = '0.3';
    const lbl = document.createElement('div');
    lbl.className = 'pet-label';
    lbl.textContent = 'Pet #' + id;
    card.appendChild(img);
    card.appendChild(lbl);
    card.addEventListener('click', () => onPetClick(id));
    grid.appendChild(card);
  }
}

function onPetClick(toId) {
  const fromId = String(document.getElementById('petFrom').value || '1');
  const existing = state.redirects.findIndex(r => r.type === 'pet');
  const active = state.redirects.find(r => r.type === 'pet');
  if (active && active.to === String(toId)) {
    state.redirects = state.redirects.filter(r => r.type !== 'pet');
  } else {
    const entry = { type: 'pet', from: fromId, to: String(toId) };
    if (existing >= 0) state.redirects[existing] = entry;
    else state.redirects.push(entry);
  }
  saveRedirects();
  renderPets();
}

function populatePetFrom() {
  const sel = document.getElementById('petFrom');
  sel.innerHTML = '';
  for (let i = 1; i <= 42; i++) {
    const opt = document.createElement('option');
    opt.value = i; opt.textContent = 'Pet #' + i;
    sel.appendChild(opt);
  }
  const active = state.redirects.find(r => r.type === 'pet');
  if (active) sel.value = active.from;
}

// ── Tombstones ────────────────────────────────────────────────────────────────

function renderTombstones() {
  const grid = document.getElementById('tombGrid');
  grid.innerHTML = '';
  const active = state.redirects.find(r => r.type === 'tombstone');

  for (const key of BASE_TOMBS) {
    const isActive = active && active.to === key;
    const card = document.createElement('div');
    card.className = 'tomb-card' + (isActive ? ' active' : '');
    const img = document.createElement('img');
    img.className = 'tomb-thumb';
    img.src = `${CDN}/sprites/tombstones/${key}/1.png`;
    img.alt = '';
    img.onerror = () => img.style.opacity = '0.3';
    const lbl = document.createElement('div');
    lbl.className = 'tomb-label';
    lbl.textContent = TOMB_LABELS[key] || key;
    card.appendChild(img);
    card.appendChild(lbl);
    card.addEventListener('click', () => onTombClick(key));
    grid.appendChild(card);
  }
}

function onTombClick(toKey) {
  const fromKey = document.getElementById('tombFrom').value || 'azazel';
  const active = state.redirects.find(r => r.type === 'tombstone');
  if (active && active.to === toKey) {
    state.redirects = state.redirects.filter(r => r.type !== 'tombstone');
  } else {
    const entry = { type: 'tombstone', from: fromKey, to: toKey };
    const idx = state.redirects.findIndex(r => r.type === 'tombstone');
    if (idx >= 0) state.redirects[idx] = entry; else state.redirects.push(entry);
  }
  saveRedirects();
  renderTombstones();
}

function populateTombFrom() {
  const sel = document.getElementById('tombFrom');
  sel.innerHTML = '';
  for (const k of BASE_TOMBS) {
    const opt = document.createElement('option');
    opt.value = k; opt.textContent = TOMB_LABELS[k] || k;
    sel.appendChild(opt);
  }
  const active = state.redirects.find(r => r.type === 'tombstone');
  if (active) sel.value = active.from;
}

// ── Effects ───────────────────────────────────────────────────────────────────

function buildEffectReplacements(eff, fromEffects) {
  // Build modheader-style replacements: redirect each game effect frame to the custom effect
  const replacements = [];
  for (const src of fromEffects) {
    const fmap = mapFrames(src.frames, eff.frames || 20);
    for (let f = 1; f <= src.frames; f++) {
      const dst = fmap[f-1];
      let targetUrl;
      if (eff.group) {
        targetUrl = `${ASSET}/assets/effects/custom/${eff.group}/${eff.variant}/${dst}.png`;
      } else {
        // Official effect as target
        targetUrl = offFxUrl(eff, dst);
      }
      replacements.push({ source: src.path + f + '.png', target: targetUrl });
    }
  }
  return replacements;
}

function getActiveEffect() {
  return state.redirects.find(r => r.type === 'effect');
}

function renderEffects() {
  const grid = document.getElementById('effectGrid');
  grid.innerHTML = '';
  const isKill = activeEtype === 'kill';
  const isCustom = activeEsub === 'custom';
  const baseList  = isKill ? BASE_KILL_EFFECTS  : BASE_EVOL_EFFECTS;
  const customList = isKill ? CUSTOM_KILL_EFFECTS : CUSTOM_EVOL_EFFECTS;
  const list = isCustom ? customList : baseList;
  const active = getActiveEffect();

  for (const eff of list) {
    const isActive = active && active.effectKey === eff.key;
    const card = document.createElement('div');
    card.className = 'effect-card' + (isActive ? ' active' : '');

    let thumbUrl;
    if (eff.group) {
      thumbUrl = `${ASSET}/assets/effects/custom/${eff.group}/${eff.variant}/1.png`;
    } else {
      thumbUrl = `${CDN}${eff.path}1.png`;
    }

    const img = document.createElement('img');
    img.className = 'effect-thumb';
    img.src = thumbUrl;
    img.alt = '';
    img.onerror = () => img.style.opacity = '0.3';
    const lbl = document.createElement('div');
    lbl.className = 'effect-label';
    lbl.textContent = eff.label;
    card.appendChild(img);
    card.appendChild(lbl);
    card.addEventListener('click', () => onEffectClick(eff, isKill, baseList));
    grid.appendChild(card);
  }
}

function populateEffectFrom() {
  const sel = document.getElementById('effectFrom');
  const isKill = activeEtype === 'kill';
  const baseList = isKill ? BASE_KILL_EFFECTS : BASE_EVOL_EFFECTS;
  sel.innerHTML = '<option value="__all__">All ' + (isKill ? 'kill' : 'evolution') + ' effects</option>';
  for (const e of baseList) {
    const opt = document.createElement('option');
    opt.value = e.key; opt.textContent = e.label;
    sel.appendChild(opt);
  }
  const active = getActiveEffect();
  if (active) sel.value = active.fromKey || '__all__';
}

function onEffectClick(eff, isKill, baseList) {
  const sel = document.getElementById('effectFrom');
  const fromKey = sel.value;
  const active = getActiveEffect();
  if (active && active.effectKey === eff.key) {
    state.redirects = state.redirects.filter(r => r.type !== 'effect');
    saveRedirects(); renderEffects(); return;
  }
  const sources = fromKey === '__all__' ? baseList : baseList.filter(e => e.key === fromKey);
  const replacements = buildEffectReplacements(eff, sources);
  const entry = { type: 'effect', effectKey: eff.key, fromKey, replacements };
  const idx = state.redirects.findIndex(r => r.type === 'effect');
  if (idx >= 0) state.redirects[idx] = entry; else state.redirects.push(entry);
  saveRedirects();
  renderEffects();
}

// ── Texture Packs ─────────────────────────────────────────────────────────────

function renderPacks() {
  const grid = document.getElementById('packGrid');
  grid.innerHTML = '';
  for (const pack of TEX_PACKS) {
    const isActive = state.tex_active === pack.slug;
    const card = document.createElement('div');
    card.className = 'pack-card' + (isActive ? ' active' : '');

    const img = document.createElement('img');
    img.className = 'pack-thumb';
    img.src = pack.thumb;
    img.alt = '';
    img.onerror = () => img.style.background = '#1c2128';

    const info = document.createElement('div');
    info.className = 'pack-info-wrap';
    const name = document.createElement('div');
    name.className = 'pack-name';
    name.textContent = pack.name;
    const sub = document.createElement('div');
    if (isActive) { sub.className = 'pack-active-tag'; sub.textContent = '✓ Active'; }
    else { sub.className = 'pack-free'; sub.textContent = 'Free'; }

    info.appendChild(name);
    info.appendChild(sub);
    card.appendChild(img);
    card.appendChild(info);
    card.addEventListener('click', () => onPackClick(pack.slug, isActive));
    grid.appendChild(card);
  }
}

async function onPackClick(slug, wasActive) {
  state.tex_active = wasActive ? null : slug;
  await send({ type: 'setTexPack', slug: state.tex_active });
  updateBadge();
  renderPacks();
}

// ── Tab / filter wiring ───────────────────────────────────────────────────────

function setupTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
  });

  document.querySelectorAll('.char-row .char-btn').forEach(btn => {
    if (btn.dataset.char) {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.char-row .char-btn[data-char]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeChar = btn.dataset.char;
        populateSkinFrom();
        renderSkins();
      });
    }
    if (btn.dataset.etype) {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.char-row .char-btn[data-etype]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeEtype = btn.dataset.etype;
        populateEffectFrom();
        renderEffects();
      });
    }
  });

  document.querySelectorAll('.filter-row .filter-btn').forEach(btn => {
    if (btn.dataset.filter) {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-row .filter-btn[data-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeSkinFilter = btn.dataset.filter;
        renderSkins();
      });
    }
    if (btn.dataset.esub) {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-row .filter-btn[data-esub]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeEsub = btn.dataset.esub;
        renderEffects();
      });
    }
  });

  document.getElementById('skinFrom').addEventListener('change', e => {
    const active = getActiveRedirect(activeChar);
    if (active) { active.from = e.target.value; saveRedirects(); }
  });

  document.getElementById('petFrom').addEventListener('change', e => {
    const active = state.redirects.find(r => r.type === 'pet');
    if (active) { active.from = e.target.value; saveRedirects(); }
  });

  document.getElementById('tombFrom').addEventListener('change', e => {
    const active = state.redirects.find(r => r.type === 'tombstone');
    if (active) { active.from = e.target.value; saveRedirects(); }
  });

  document.getElementById('effectFrom').addEventListener('change', () => {
    // Re-render to update "from" selection
    renderEffects();
  });

  document.getElementById('clearSkin').addEventListener('click', () => {
    state.redirects = state.redirects.filter(r => !(r.char === activeChar && !r.type));
    saveRedirects(); renderSkins();
  });
  document.getElementById('clearPet').addEventListener('click', () => {
    state.redirects = state.redirects.filter(r => r.type !== 'pet');
    saveRedirects(); renderPets();
  });
  document.getElementById('clearTomb').addEventListener('click', () => {
    state.redirects = state.redirects.filter(r => r.type !== 'tombstone');
    saveRedirects(); renderTombstones();
  });
  document.getElementById('clearEffect').addEventListener('click', () => {
    state.redirects = state.redirects.filter(r => r.type !== 'effect');
    saveRedirects(); renderEffects();
  });
  document.getElementById('clearAll').addEventListener('click', async () => {
    state.redirects = [];
    state.tex_active = null;
    await send({ type: 'setRedirects', redirects: [] });
    await send({ type: 'setTexPack', slug: null });
    updateBadge(); renderSkins(); renderPets(); renderTombstones(); renderEffects(); renderPacks();
  });
}

// ── Init ──────────────────────────────────────────────────────────────────────

async function init() {
  setupTabs();

  const st = await send({ type: 'getState' });
  if (st) {
    state.redirects  = st.redirects  || [];
    state.tex_active = st.tex_active || null;
    catalog = st.catalog || null;
  }

  // Populate tombstone FROM
  populateTombFrom();
  // Populate pet FROM
  populatePetFrom();

  if (catalog) {
    populateSkinFrom();
    renderSkins();
  } else {
    // Try fetching catalog on demand
    document.getElementById('skinGrid').innerHTML = '<div class="loading">Fetching catalog…</div>';
    try {
      const res = await fetch('https://evohamza.com/free_catalog.php');
      catalog = await res.json();
      const custom_frames = {};
      for (const [char, skins] of Object.entries(catalog.custom || {})) {
        for (const s of skins) custom_frames[char + '/' + s.key] = s.frames;
      }
      catalog.custom_frames = custom_frames;
      chrome.storage.local.set({ catalog });
    } catch (e) {
      catalog = { official: {}, event: [], custom: {} };
    }
    populateSkinFrom();
    renderSkins();
  }

  renderPets();
  renderTombstones();
  populateEffectFrom();
  renderEffects();
  renderPacks();
  updateBadge();
}

document.addEventListener('DOMContentLoaded', init);
