// Anglická verze průvodce: přepínač CZ / EN vpravo nahoře.
// Stránka zůstává česká; v EN se každý text a popisek přeloží podle slovníku EN (en_slovnik.js), i to, co vznikne později
// (bubliny, záložky, týmy), přes MutationObserver. Klíč = text bez okrajových mezer, čísla nahrazená {0}, {1}…
// Chybějící překlady najde en_kontrola (README, oddíl Angličtina).
(() => {
  const NUM = /[+\-−]?\d{1,3}(?:[  ]\d{3})+(?:,\d+)?|[+\-−]?\d+(?:[.,]\d+)?/g;
  const norm = t => { const n = []; const k = t.replace(/\s+/g, ' ').trim().replace(NUM, m => '{' + (n.push(m) - 1) + '}'); return [k, n]; };
  window.EN_NORM = norm;
  const num = m => m.replace(/,(?=\d+$)/, '.').replace(/[  ](?=\d{3})/g, ',');   // 4,35 → 4.35; 25 103 → 25,103
  const D = window.EN || {};
  const SLOVA = [[/Schopnost:/g, 'Ability:'], [/\baktivace\b/g, 'active at'], [/ zl\./g, ' g'], [/rychlost útoku/g, 'AS'], [/zesílení poškození/g, 'Damage Amp'], [/\bkrit\b/g, 'crit'], [/(?<!\p{L})životy(?!\p{L})/gu, 'HP'], [/(?<!\p{L})brnění(?!\p{L})/gu, 'Armor'],
    [/\bmagie\b/g, 'magic'], [/(?<!\p{L})útok(?!\p{L})/gu, 'attack'], [/(?<!\p{L})bojovník(?!\p{L})/gu, 'fighter'], [/\bspecialista\b/g, 'specialist'], [/(?<!\p{L})střelec(?!\p{L})/gu, 'marksman'], [/(?<!\p{L})kouzelník(?!\p{L})/gu, 'caster'], [/\bpodpora\b/g, 'support'], [/(?<!\p{L})zabiják(?!\p{L})/gu, 'assassin'], [/bez many/g, 'manaless']];
  // věty skládané z dat (mění se každou sobotu): přeloží se po částech, ve slovníku být nemusí
  const FRAZE = [["místo druhého ", "instead of the second "], ["místo třetího ", "instead of the third "], ["místo celého BIS", "instead of the whole BIS"], ["vylepšený BIS", "upgraded BIS"], ["(odhad)", "(estimate)"], ["málo her", "few games"], ["her od Emeraldu", "games, Emerald+"], ["her od Diamondu", "games, Diamond+"], ["her v téhle kompozici", "games in this comp"], [", protože k nim vychází nejlíp", ", because stats show it performs best with them"], [": protože k nim vychází nejlíp", ": because stats show it performs best with them"], ["mají ho experti a podle statistik k nim vychází nejlíp nebo skoro nejlíp", "experts have it and stats show it performs best or nearly best with them"], ["má ho experti", "experts have it"], ["mají desky společných", "the boards share"], ["; na levelu", "; at level"], ["% postav)", "% of units)"], [". Když nepadá právě", ". If you don't hit"], [", je lepší pivot", ", a better pivot is"], ["Rozhodni se nejpozději na levelu", "Decide by level"], [", na levelu", ", at level"], ["je na to pozdě", "it is too late"], [". Nejčastěji nosí", ". Most often holds"], ["synergii nepřidá", "adds no trait"], [": silný", ": a strong"], ["Prodej", "Sell"], ["stejný efekt se nesčítá", "the same effect doesn't stack"], ["Ne na:", "Not on:"], ["třetí je", "the third is"], ["🔓 nejdřív odemkni:", "🔓 unlock first:"], ["jen když nejde složit", "only if you can't build"], [", dá ", ", gives "], ["z BIS ·", "from BIS ·"], [" nemá", " doesn't have"], [" her)", " games)"], [" dej čisté AP", " gets pure AP"], ["✅ BIS expertů = nejčastější build ve statistikách", "✅ expert BIS = the most common build in the stats"], ["✅ shodují se experti i statistiky", "✅ experts and stats agree"], ["✅ shoda expertů a statistik", "✅ experts and stats agree"], ["BIS = stránka kompozice", "BIS = the comp page"], ["Podle dat tu žádný emblém týmu nepomáhá.", "The data shows no Emblem helps the team here."]];
  // „avg“ i „průměrné umístění“ všude zkratkou: CZ prům. místo, EN avg place; celé jen ve vysvětlivce za „= “. „top 4 58,8 %“ → „top 4: 58,8 %“.
  // Stránka a klíče slovníku zůstávají s „avg“; mění se až zobrazení. Výsledek se nesmí při dalším průchodu změnit (MutationObserver).
  const topD = t => t.replace(/\b(top \d) (?=\d+(?:[.,]\d+)?\s?%)/gi, '$1: ');
  const czAvg = t => topD(t).replace(/\b([Aa])vg\b\.?(?: místo)?/g, (m, a) => a === 'A' ? 'Prům. místo' : 'prům. místo').replace(/(?<!= )(p)růměrné umístění/gi, '$1rům. místo')
    .replace(/^(\s*)(Silver|Gold|Prismatic)(\s*)$/, (m, a, r, z) => a + { Silver: 'Stříbrný', Gold: 'Zlatý', Prismatic: 'Prizmatický' }[r] + z);   // rarita augmentu česky jen v CZ
  const enAvg = t => topD(t).replace(/\b([Aa])vg\b\.?(?: place(?:ment)?\b)?/g, '$1vg place').replace(/(?<!= )\b(a)verage placement\b/gi, '$1vg place').replace(/průměrné umístění/gi, m => m[0] === 'P' ? 'Avg place' : 'avg place');
  for (const k of Object.keys(D)) if (/\bavg\b/i.test(k)) { const c = czAvg(k); if (!(c in D)) D[c] = D[k]; }   // popisek data-l převzatý z už přepsané hlavičky
  const tr = s => { const e = on ? trEn(s) : null, b = e ?? s; if (!b || !/\S/.test(b)) return e; const f = on ? enAvg(b) : czAvg(b); return f === s ? null : f; };
  const trEn = s => {
    if (!s || !/\S/.test(s)) return null;
    const [k, n] = norm(s), v = D[k];
    if (v == null) {   // není ve slovníku: samotná čísla, popisky statistik a schopností z dat (mění se s patchem)
      if (!/[A-Za-zÀ-ž]/.test(s)) return s.replace(NUM, num);
      let t = s; for (const [a, b] of FRAZE) t = t.replaceAll(a, b); t = t.replace(/^(\s*)místo (?=\p{Lu})/u, '$1instead of '); for (const [a, b] of SLOVA) t = t.replace(a, b); t = t.replace(/ a(\s*)$/, ' and$1');   // „Nasus a“ před dalším jménem
     
      t = t.replace(/(\d) %/g, '$1%').replace(NUM, num); return t === s ? null : t;   // čísla anglicky i tam, kde se slova nemění
    }
    return s.match(/^\s*/)[0] + v.replace(/\{(\d+)\}/g, (_, i) => num(n[i] || '')) + s.match(/\s*$/)[0];
  };
  const ATTR = ['title', 'aria-label', 'placeholder', 'alt', 'data-l'];   // data-l = popisek sloupce v mobilních tabulkách (CSS attr)
  const puv = new Map();   // uzel/atribut → původní český text, pro návrat do CZ bez obnovení stránky
  let on = false;
  const tNode = n => { const p = n.parentNode; if (!p || /^(SCRIPT|STYLE)$/.test(p.nodeName) || p.closest('#lang') || (n.nodeValue.trim() === 'S' && p.childNodes.length === 1)) return; const e = tr(n.nodeValue); if (e != null && e !== n.nodeValue) { if (!puv.has(n)) puv.set(n, n.nodeValue); n.nodeValue = e; } };
  const tEl = el => { for (const a of ATTR) if (el.hasAttribute(a)) { const e = tr(el.getAttribute(a)); if (e != null && e !== el.getAttribute(a)) { const k = el.__puv || (el.__puv = {}); if (!(a in k)) k[a] = el.getAttribute(a); el.setAttribute(a, e); puv.set(el, 1); } } };
  const walk = root => {
    if (root.nodeType === 3) return tNode(root);
    if (root.nodeType !== 1) return;
    tEl(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) tNode(n);
    for (const el of root.querySelectorAll('[title],[aria-label],[placeholder],[alt],[data-l]')) tEl(el);
  };
  // Ikona před každým jménem postavy, které ji ještě nemá.
  // Až po překladu, aby klíče slovníku zůstaly celé věty; při přepnutí jazyka se vložené ikony nejdřív vrátí. window.IKO = jméno → kód (index.html); ?ikony=0 vypne (hledání chybějících překladů).
  const IKO = /[?&]ikony=0/.test(location.search) ? {} : window.IKO || {}, JM = Object.keys(IKO).filter(k => IKO[k]).sort((a, b) => b.length - a.length), re = k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const IKP = /[?&]ikony=0/.test(location.search) ? {} : window.IKP || {}, PM = Object.keys(IKP).sort((a, b) => b.length - a.length);   // předměty, artefakty, emblémy, augmenty (ikony_text.py)
  const PRX = PM.length && new RegExp(`(?<![\\p{L}'’+])(?:${PM.map(k => k === 'Ionic Spark' ? '(?<!\\d )Ionic Spark(?! (?:[Ee]mbl|postav|synergi|unit|trait|champion|Crown|Prismatic))' : re(k)).join('|')})(?=(?:u|em|y|ů)?(?![\\p{L}+]))`, 'gu');
  const VZOR = JM.map(k => `${re(k)}(?:a|u|em|ovi|ovy|ova|ovo|ův|ou|e|y|i|ům|ech)?`).concat(JM.filter(k => /[ao]$/.test(k)).map(k => `${re(k.slice(0, -1))}(?:y|u|ou|ě|e|i|í|a|em|ovi|ům)`));
  const JRX = JM.length && new RegExp(`(?<![\\p{L}'’])(?:${VZOR.join('|')})(?!\\p{L})`, 'gu');
  const kdo = m => JM.find(k => m.startsWith(k) || /[ao]$/.test(k) && m.startsWith(k.slice(0, -1)));   // od nejdelšího jména, jinak má „Viega“ obrázek Vi
  const VEN = 'script,style,option,h1,#nav,#lang,#tip,.jmn,.vi,.hx', BLOK = /^(P|LI|TD|TH|DIV|H\d|BODY)$/;
  const maIkonu = n => { let x = n; while (!x.previousSibling && x.parentElement && !BLOK.test(x.parentElement.tagName)) x = x.parentElement; let y = x.previousSibling; while (y && y.nodeType === 3 && !y.data.trim()) y = y.previousSibling; return !!y && y.nodeType === 1 && (y.tagName === 'IMG' || !y.textContent.trim() && !!y.querySelector('img')); };
  const vloz = new Map();   // uzel → [celý text, vložené uzly]
  const ikony = root => {
    if (!JRX && !PRX || !root.isConnected) return; const L = [];
    if (root.nodeType === 3) L.push(root); else if (root.nodeType === 1) { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) L.push(n); }
    for (const n of L) {
      const t = n.nodeValue; if (!/[A-Z\d]|reroll\./.test(t) || !n.parentElement || n.parentElement.closest(VEN)) continue;
      const P = PRX ? [...t.matchAll(PRX)] : [], J = JRX ? [...t.matchAll(JRX)].filter(x => !P.some(p => x.index < p.index + p[0].length && p.index < x.index + x[0].length)) : [];   // jméno předmětu má přednost před postavou v něm
      const uz = x => { const r = IKP[x[0]] && n.parentElement.closest('.au,.ac,.it,.slb,tr.tl'); return r && r.querySelector(`[data-a="${IKP[x[0]]}"]`); };   // řádek, který ikonku ukazuje jinde
      const m = [...P, ...J].sort((x, y) => x.index - y.index).filter(x => (t.slice(0, x.index).trim() || !maIkonu(n)) && !uz(x)); if (!m.length) continue;
      const nove = m.flatMap((x, i) => { const p = P.includes(x) && IKP[x[0]], k = p ? x[0] : kdo(x[0]), im = document.createElement('img'); if (p) { im.className = 'mi'; im.dataset.a = p; im.src = window.AIC && AIC[p] || `img/${p}.${p === 'DA_BigGrabBag' ? 'png' : 'webp'}`; } else { im.className = 'ci'; im.src = `img/c_${IKO[k]}.webp`; } im.alt = ''; im.title = k; im.loading = 'lazy'; return [im, document.createTextNode(t.slice(x.index, m[i + 1] ? m[i + 1].index : undefined))]; });
      vloz.set(n, [t, nove]); n.nodeValue = t.slice(0, m[0].index); n.after(...nove);
    }
  };
  const OPT = { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR };
  const mo = new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') tNode(m.target); else if (m.type === 'attributes') tEl(m.target); else m.addedNodes.forEach(walk); } mo.disconnect(); for (const m of ms) if (m.type === 'childList') m.addedNodes.forEach(ikony); mo.observe(document.body, OPT); });
  const csTitle = document.title;
  const set = en => {
    mo.disconnect(); for (const [n, [t, nove]] of vloz) { for (const x of nove) x.remove(); n.nodeValue = t; } vloz.clear(); for (const [x, v] of puv) { if (x.nodeType === 3) x.nodeValue = v; else if (x.__puv) { for (const a in x.__puv) x.setAttribute(a, x.__puv[a]); delete x.__puv; } } puv.clear();
    on = en; document.documentElement.lang = en ? 'en' : 'cs';
    try { localStorage.setItem('tftLang', en ? 'en' : 'cs'); } catch (e) {}
    for (const b of btn.querySelectorAll('button')) b.setAttribute('aria-pressed', String((b.dataset.lang === 'en') === en));
    walk(document.body); document.title = tr(csTitle) || csTitle; ikony(document.body); mo.observe(document.body, OPT);
  };
  const btn = document.createElement('div'); btn.id = 'lang'; btn.setAttribute('role', 'group'); btn.setAttribute('aria-label', 'Jazyk / Language');
  btn.innerHTML = '<button type="button" data-lang="cs">CZ</button><button type="button" data-lang="en">EN</button>';
  const st = document.createElement('style');
  st.textContent = '#lang{position:fixed;top:8px;right:8px;z-index:50;display:flex;border:1px solid var(--line,#44494F);border-radius:2px;overflow:hidden;background:var(--panel,#2A2E33)}#lang button{all:unset;cursor:pointer;padding:5px 11px;min-width:24px;min-height:24px;text-align:center;font:600 13px/1.2 "Barlow Condensed",Barlow,sans-serif;letter-spacing:.04em;color:var(--mute,#A9AEB4)}#lang button[aria-pressed=true]{background:var(--gold,#F26B1D);color:#1F2226}#lang button:focus-visible{outline:2px solid var(--acc,#B79CFF);outline-offset:-2px}';
  document.head.append(st); document.body.append(btn);
  btn.addEventListener('click', e => { const b = e.target.closest('button'); if (b && (b.dataset.lang === 'en') !== on) set(b.dataset.lang === 'en'); });
  let l = new URLSearchParams(location.search).get('lang');
  if (!l) try { l = localStorage.getItem('tftLang'); } catch (e) {}
  if (!l) l = /^cs|^sk/i.test(navigator.language || '') ? 'cs' : 'en';   // poprvé podle jazyka prohlížeče
  set(l === 'en');
})();
