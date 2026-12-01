// EvoHamza Free Extension — background service worker
// No auth/tokens needed: published custom assets are publicly accessible.

importScripts('tex_packs.js');   // TEX_PACKS array

const FRAMES = {
  grimReaper:    { attack: 8,  flying: 5,  idle: 6 },
  pumpkinGhost:  { attack: 5,  flying: 9 },
  ghostlyReaper: { attack: 16, flying: 17 },
  ghost:         { flying: 7 }
};
const FLAT_CHARS  = { ghost: 7 };
const PUMPKIN_FLAT = 4;

const TOMB_CDN_FRAMES = {azazel:7,brokenHeart:10,coffin:10,demonic:9,flowers:7,kitsune:8,phoenix:14,pixel:6,skeleton:10,stone:9,sweetSoul:10,talos:13,wooden:9};

// Official pet CDN frame counts (probed 2026-08-29)
const PET_CDN_FRAMES = {1:8,2:4,3:4,4:8,5:6,6:4,7:4,8:4,9:8,10:8,11:8,12:4,13:4,14:4,15:6,16:5,17:5,18:5,19:3,20:4,21:5,22:10,23:4,24:5,25:8,26:5,27:5,28:4,29:5,30:4,31:6,32:6,33:6,34:12,35:6,36:4,37:4,38:4,39:5,40:8,41:4,42:5};
// Mirror frame counts on evohamza assets
const PET_FRAMES_DEFAULT = {1:5,2:4,3:4,4:7,5:6,6:4,7:4,8:4,9:8,10:5,11:5,12:4,13:4,14:4,15:5,16:5,17:5,18:5,19:3,20:4,21:5,22:10,23:4,24:5,25:8,26:5,27:5,28:4,29:5,30:4,31:6,32:5,33:5,34:12,35:6,36:4,37:4,38:4,39:5,40:8,41:4,42:5};

const CDNS = [
  "https://cdn.eu.evoworld.io",
  "https://cdn.na.evoworld.io",
  "https://cdn1.as.evoworld.io",
  "https://cdn2.as.evoworld.io",
  "https://cdn1.sa.evoworld.io",
  "https://cdn1.aus.evoworld.io",
  "https://evoworld.io/cdn"
];
const DEST_CDN = "https://cdn.eu.evoworld.io";
const ASSET_BASE = "https://evohamza.com";

function mapFrames(n, m) {
  if (m <= 1 || n <= 1) return Array.from({length: n}, () => 1);
  return Array.from({length: n}, (_, i) => Math.round((i / (n-1)) * (m-1)) + 1);
}

// Convert tex_pack source to a urlFilter (||evoworld.io/*sprites/...)
function texFilter(src) {
  const s = String(src || '').split(/[?#]/)[0];
  const i = s.indexOf('sprites/');
  if (i < 0) return null;
  const rel = s.slice(i);
  return /^[A-Za-z0-9_\-./]+$/.test(rel) ? '||evoworld.io/*' + rel : null;
}

async function rebuildRules() {
  const { redirects = [], tex_active } = await chrome.storage.local.get(['redirects','tex_active']);
  const { catalog } = await chrome.storage.local.get('catalog');
  const customFrames = catalog ? (catalog.custom_frames || {}) : {};

  const rules = [];
  let id = 1;

  for (const r of redirects) {
    if (r.type === 'pet') {
      const fromCount = PET_CDN_FRAMES[r.from] || 1;
      const toCount   = PET_FRAMES_DEFAULT[r.to] || 1;
      const frameMap  = mapFrames(fromCount, toCount);
      for (let f = 0; f < fromCount; f++) {
        const dst = frameMap[f];
        for (const cdn of CDNS) {
          rules.push({
            id: id++, priority: 1,
            action: { type: 'redirect', redirect: { url: `${ASSET_BASE}/assets/pets/variants/${r.to}_v${r.from}/${dst}.png` } },
            condition: { urlFilter: `${cdn.replace(/\/$/,'')}/sprites/pets/${r.from}/${f+1}.png`, resourceTypes: ['image','media','xmlhttprequest','other','script','stylesheet','font','object','sub_frame','main_frame'] }
          });
        }
      }
    } else if (r.type === 'tombstone') {
      const fromCount = TOMB_CDN_FRAMES[r.from] || 0;
      if (!fromCount || !TOMB_CDN_FRAMES[r.to] || r.from === r.to) continue;
      for (let f = 1; f <= fromCount; f++) {
        rules.push({
          id: id++, priority: 1,
          action: { type: 'redirect', redirect: { url: `${ASSET_BASE}/assets/tombstones/variants/${r.to}_v${r.from}/${f}.png` } },
          condition: { urlFilter: `evoworld.io/sprites/tombstones/${r.from}/${f}.png`, resourceTypes: ['image','media','xmlhttprequest','other','script','stylesheet','font','object','sub_frame','main_frame'] }
        });
      }
    } else if (r.type === 'effect') {
      // replacements = [{source_path, target_url}]
      for (const rep of (r.replacements || [])) {
        for (const cdn of CDNS) {
          const base = cdn.replace(/\/$/,'');
          rules.push({
            id: id++, priority: 2,
            action: { type: 'redirect', redirect: { url: rep.target } },
            condition: { urlFilter: `${base}${rep.source}`, resourceTypes: ['image','media','xmlhttprequest','other','script','stylesheet','font','object','sub_frame','main_frame'] }
          });
        }
      }
    } else {
      // Skin redirect: {char, from, to, customFromFrames?, customToFrames?}
      const { char, from, to } = r;
      const customTo = customFrames[char + '/' + to];
      const customFrom = customFrames[char + '/' + from];

      if (char === 'pumpkin') {
        const toFrames = customTo ? (customTo.flat || Object.values(customTo)[0] || []) : null;
        const toCount = toFrames ? toFrames.length : PUMPKIN_FLAT;
        const fmap = mapFrames(PUMPKIN_FLAT, toCount);
        for (let f = 1; f <= PUMPKIN_FLAT; f++) {
          const dst = fmap[f-1];
          const toUrl = (customTo && toFrames && toFrames[dst-1]) || `${DEST_CDN}/sprites/characters/pumpkin/${dst}.png`;
          if (customTo && !toFrames) continue;
          for (const cdn of CDNS) {
            const base = cdn.replace(/\/$/,'');
            rules.push({ id: id++, priority: 1,
              action: { type: 'redirect', redirect: { url: toUrl } },
              condition: { urlFilter: from === 'standard' ? `${base}/sprites/characters/pumpkin/${f}.png` : `${base}/sprites/characters/pumpkin/${from}/${f}.png`, resourceTypes: ['image','media','xmlhttprequest','other','script','stylesheet','font','object','sub_frame','main_frame'] }
            });
          }
        }
        continue;
      }

      if (FLAT_CHARS[char] !== undefined) {
        const flatCount = FLAT_CHARS[char];
        const flatArr = customTo ? (customTo.flying || customTo.flat || Object.values(customTo)[0]) : null;
        for (let f = 1; f <= flatCount; f++) {
          const flatUrl = (flatArr && flatArr[f-1]) || `${DEST_CDN}/sprites/characters/${char}/${to}/flying/${f}.png`;
          if (customTo && !flatArr) continue;
          for (const cdn of CDNS) {
            const base = cdn.replace(/\/$/,'');
            rules.push({ id: id++, priority: 1,
              action: { type: 'redirect', redirect: { url: flatUrl } },
              condition: { urlFilter: `${base}/sprites/characters/${char}/${from}/${f}.png`, resourceTypes: ['image','media','xmlhttprequest','other','script','stylesheet','font','object','sub_frame','main_frame'] }
            });
          }
        }
      }

      for (const type of Object.keys(FRAMES[char] || {})) {
        const fromCount = FRAMES[char][type];
        const toCount   = FRAMES[char][type];
        const fmap      = mapFrames(fromCount, toCount);
        for (let f = 1; f <= fromCount; f++) {
          const dst = fmap[f-1];
          const toUrl = (customTo && customTo[type] && customTo[type][dst-1]) ||
                        `${DEST_CDN}/sprites/characters/${char}/${to}/${type}/${dst}.png`;
          if (customTo && !(customTo[type] && customTo[type][dst-1])) continue;
          for (const cdn of CDNS) {
            const base = cdn.replace(/\/$/,'');
            rules.push({ id: id++, priority: 1,
              action: { type: 'redirect', redirect: { url: toUrl } },
              condition: { urlFilter: `${base}/sprites/characters/${char}/${from}/${type}/${f}.png`, resourceTypes: ['image','media','xmlhttprequest','other','script','stylesheet','font','object','sub_frame','main_frame'] }
            });
          }
        }
      }
    }
  }

  // Texture pack rules (lower priority, capped at 4990 total)
  if (tex_active !== undefined && tex_active !== null) {
    const pack = TEX_PACKS.find(p => p.slug === tex_active);
    if (pack && Array.isArray(pack.rules)) {
      const seen = new Set();
      for (const r of pack.rules) {
        if (id > 4990) break;
        const f = texFilter(r.source), t = String(r.target || '');
        if (!f || seen.has(f) || !/^https:\/\//.test(t)) continue;
        seen.add(f);
        rules.push({ id: id++, priority: 1,
          action: { type: 'redirect', redirect: { url: t } },
          condition: { urlFilter: f, resourceTypes: ['image','media','xmlhttprequest','other'] }
        });
      }
    }
  }

  // Allow rule so official effects used as targets don't loop
  rules.push({ id: id++, priority: 100,
    action: { type: 'allow' },
    condition: { urlFilter: '/sprites/effects/*evhfx=1', requestDomains: ['evoworld.io'], resourceTypes: ['image','media','xmlhttprequest','other','script','stylesheet','font','object','sub_frame','main_frame'] }
  });

  const existing = await chrome.declarativeNetRequest.getDynamicRules();
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: existing.map(r => r.id),
    addRules: rules
  });

  updateBadge(redirects.length);
}

function updateBadge(n) {
  chrome.action.setBadgeText({ text: n > 0 ? String(n) : '' });
  chrome.action.setBadgeBackgroundColor({ color: '#e94560' });
}

// Fetch catalog from server and cache it (refreshed once per session)
async function refreshCatalog() {
  try {
    const res = await fetch('https://evohamza.com/free_catalog.php', { cache: 'no-cache' });
    if (!res.ok) return;
    const data = await res.json();
    // Build a lookup of custom frames: {char/skin → {anim: [url,...]}}
    const custom_frames = {};
    for (const [char, skins] of Object.entries(data.custom || {})) {
      for (const s of skins) {
        custom_frames[char + '/' + s.key] = s.frames;
      }
    }
    await chrome.storage.local.set({ catalog: { ...data, custom_frames, fetched: Date.now() } });
  } catch (e) {}
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.type === 'rebuildRules') {
    rebuildRules().then(() => sendResponse({ ok: true }));
    return true;
  }
  if (msg.type === 'setRedirects') {
    chrome.storage.local.set({ redirects: msg.redirects }, async () => {
      await rebuildRules();
      sendResponse({ ok: true });
    });
    return true;
  }
  if (msg.type === 'setTexPack') {
    chrome.storage.local.set({ tex_active: msg.slug || null }, async () => {
      await rebuildRules();
      sendResponse({ ok: true });
    });
    return true;
  }
  if (msg.type === 'getCatalog') {
    chrome.storage.local.get('catalog', d => sendResponse(d.catalog || null));
    return true;
  }
  if (msg.type === 'getState') {
    chrome.storage.local.get(['redirects','tex_active','catalog'], d => sendResponse(d));
    return true;
  }
});

chrome.runtime.onStartup.addListener(async () => {
  await refreshCatalog();
  await rebuildRules();
});

chrome.runtime.onInstalled.addListener(async () => {
  await refreshCatalog();
  await rebuildRules();
});
