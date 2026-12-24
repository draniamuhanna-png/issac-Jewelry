/* لوحة المالك — إحصائيات الموقع والإعدادات المباشرة (استوديو رانيا v47)
   يعمل فقط إذا كان window.SITE.owner.on = true
   - يسجّل الأحداث: زيارة، مشاهدة منتج، مشاركة، طلب
   - يقرأ إعدادات المالك (سعر الغرام، إخفاء الأسعار، الأقسام المختارة) من قاعدة البيانات أو من هذا الجهاز في وضع التجربة */
(function () {
  'use strict';
  var S = window.SITE || {}, O = window.OWNER || S.owner;
  if (!O || !O.on) return;
  var SID = String(O.site || 'site').replace(/[^\w-]/g, '') || 'site', SB = O.sb || {};
  var URL0 = String(SB.url || '').replace(/\/+$/, ''), KEY = String(SB.key || ''), LIVE = !!(URL0 && KEY);
  var EDIT = !!window.__RS_EDIT;
  /* v47: فتح المنتج من لوحة المالك للمعاينة لا يُحسب زيارة ولا مشاهدة */
  var PREV = /[?&]ownpv=1\b/.test(location.search); try { if (window.parent !== window && window.parent.__OWN_ADMIN) PREV = true } catch (e) { }
  var TZ = ''; try { TZ = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').slice(0, 60) } catch (e) { }
  var ls = {
    get: function (k) { try { return localStorage.getItem(k) } catch (e) { return null } },
    set: function (k, v) { try { localStorage.setItem(k, v) } catch (e) { } }
  };
  var jget = function (k, d) { try { var v = JSON.parse(ls.get(k)); return v == null ? d : v } catch (e) { return d } };
  var K_EV = 'own-ev-' + SID, K_SET = 'own-set-' + SID, K_LSET = 'own-lset-' + SID, K_DAY = 'own-day-' + SID;
  /* معرّف الجهاز: يُحفظ في التخزين وفي كوكي معاً، فلا يُعدّ الجهاز زائراً جديداً إن امتلأ التخزين أو مُسح */
  var ck = function (k) { var m = document.cookie.match(new RegExp('(?:^|; )' + k + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : null };
  var setCk = function (k, v, days) { try { document.cookie = k + '=' + encodeURIComponent(v) + '; max-age=' + days * 86400 + '; path=/; SameSite=Lax' } catch (e) { } };
  var vid = ls.get('own-vid') || ck('own_vid'); if (!vid) vid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  ls.set('own-vid', vid); setCk('own_vid', vid, 400);
  /* لا نسجّل من معاينة الاستوديو، ولا من ملف مفتوح على الجهاز، ولا من خادم تجربة محلي */
  /* الروبوتات ومعاينات الروابط (واتساب، فيسبوك، تيليجرام، جوجل…) والمتصفحات الآلية لا تُحسب */
  var BOT = !!navigator.webdriver || /bot|crawl|spider|slurp|facebookexternalhit|facebot|meta-external|whatsapp|telegram|twitter|linkedin|discord|slack|skype|pinterest|embedly|preview|headless|lighthouse|pagespeed|gtmetrix|ahrefs|semrush|yandex|baidu|petal|bytespider|applebot|google-|googleother|vercel|netlify|github-camo|prerender|phantom|puppeteer|playwright/i.test(navigator.userAgent || '');
  try { if (window.top !== window.self && !EDIT) { var ref0 = document.referrer || ''; if (/claude\.ai|claudeusercontent|localhost/.test(ref0)) BOT = true } } catch (e) { }
  var LOCAL = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname);
  /* نوع الجهاز كما يذكره المتصفح فقط (لا يُعرف طراز الآيفون بدقة) */
  var UA = navigator.userAgent || '', mob = /Mobi|Android|iPhone|iPad/i.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
  var brandOf = function (s) { s = s || ''; return /SM-|SAMSUNG|Galaxy/i.test(s) ? 'Samsung' : /Redmi|Xiaomi|\bMI\b|POCO|\b2\d{3}[A-Z0-9]{4,}/i.test(s) ? 'Xiaomi' : /HUAWEI|Honor|\b(ELE|VOG|ANA|NOH|JNY|LYA)-/i.test(s) ? 'Huawei' : /OPPO|\bCPH\d/i.test(s) ? 'Oppo' : /vivo|\bV2\d{3}/i.test(s) ? 'Vivo' : /Pixel/i.test(s) ? 'Pixel' : /Infinix/i.test(s) ? 'Infinix' : /TECNO/i.test(s) ? 'Tecno' : /Nokia/i.test(s) ? 'Nokia' : /OnePlus/i.test(s) ? 'OnePlus' : /moto/i.test(s) ? 'Motorola' : '' };
  var devT = /iPhone/.test(UA) ? 'iPhone' : (/iPad/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1)) ? 'iPad' : /Android/.test(UA) ? (brandOf(UA) || 'Android') : /Windows/.test(UA) ? 'Windows' : /Macintosh|Mac OS X/.test(UA) ? 'Mac' : /CrOS/.test(UA) ? 'Chromebook' : /Linux/.test(UA) ? 'Linux' : '';
  var dev = (mob ? 'm' : 'd') + (devT ? '|' + devT : '');
  /* أندرويد على كروم يخفي الطراز في النص العام، فنسأل المتصفح عنه إن سمح */
  var hints = (devT === 'Android' && navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) ? Promise.race([navigator.userAgentData.getHighEntropyValues(['model']).then(function (h) { var b = brandOf(h && h.model); if (b) { devT = b; dev = 'm|' + b } }).catch(function () { }), new Promise(function (r) { setTimeout(r, 900) })]) : Promise.resolve();
  var lang = function () { return document.documentElement.lang === 'en' ? 'en' : 'ar' };

  /* ===== الأقسام: أساسية دائماً، اختيارية حسب اختيار المالك، إضافية مقفلة إلا إذا فُعّلت ===== */
  var secs = O.secs || {};
  function shown(d) {
    var picked = (d && d.picked) || [], paid = O.paid || [], n = Math.max(0, +O.picks || 0), used = 0, hide = [];
    (S.sections || []).forEach(function (b) {
      var m = secs[b.id] || 'basic';
      if (m === 'basic') return;
      if (m === 'pick') { if (picked.indexOf(b.id) >= 0 && used < n) { used++; return } hide.push(b.id); return }
      if (m === 'addon' && paid.indexOf(b.id) < 0) hide.push(b.id);
    });
    return hide;
  }
  function secCss(d) {
    var st = document.getElementById('own-css'); if (!st) { st = document.createElement('style'); st.id = 'own-css'; (document.head || document.documentElement).appendChild(st) }
    st.textContent = shown(d).map(function (id) { return '#sb-' + String(id).replace(/[^\w-]/g, '') + '{display:none!important}' }).join('');
  }

  /* ===== تطبيق الإعدادات على الموقع ===== */
  function apply(d) {
    d = d || {}; var B = S.bars;
    if (B) {
      var g = d.gram || {}, any = false;
      for (var k in g) if (+g[k] > 0) { any = true }
      if (any) { B.src = 'own'; B.gram = Object.assign({}, B.gram || {}, g) }
      if (d.hide != null) B.ask = !!d.hide;
      var add = d.add || {};
      var fx = d.fixed || {};
      (B.rows || []).forEach(function (r) { var id = String(r.id || r.w); if (add[id] != null && add[id] !== '') r.add = +add[id] || 0; if (fx[id] != null && fx[id] !== '') r.price = +fx[id] || 0 });
    }
    secCss(d);
  }
  var cur = LIVE ? jget(K_LSET, null) : jget(K_SET, null);
  apply(cur || O.def || {});
  var rerender = function () { try { window.__yjBars && window.__yjBars() } catch (e) { } };
  function fresh(d) { if (JSON.stringify(d) === JSON.stringify(cur)) return; cur = d; apply(d); rerender() }

  if (LIVE) {
    var H = { apikey: KEY, Authorization: 'Bearer ' + KEY };
    fetch(URL0 + '/rest/v1/site_settings?site=eq.' + encodeURIComponent(SID) + '&select=data', { headers: H, cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null })
      .then(function (j) { if (j && j[0] && j[0].data) { ls.set(K_LSET, JSON.stringify(j[0].data)); fresh(j[0].data) } })
      .catch(function () { });
  } else {
    /* وضع التجربة: لوحة المالك المفتوحة في تبويب آخر تحدّث الموقع فوراً */
    addEventListener('storage', function (e) { if (e.key === K_SET) fresh(jget(K_SET, {})) });
  }

  /* ===== تسجيل الأحداث ===== */
  var seen = {}, last = {};
  /* قاعدة بيانات لم يُشغَّل عليها تحديث v47 بعد: نرسل الأعمدة القديمة فقط حتى لا يضيع أي حدث */
  var K_OLD = 'own-olddb-' + SID, OLD = +(ls.get(K_OLD) || 0) > Date.now() - 6 * 3600000, NEWC = ['vis', 'tz', 'area', 'dur'];
  var H0 = { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' };
  function strip(r) { var o = {}; for (var k in r) if (NEWC.indexOf(k) < 0) o[k] = r[k]; return o }
  function post(rec) { return fetch(URL0 + '/rest/v1/site_events', { method: 'POST', keepalive: true, headers: H0, body: JSON.stringify(OLD ? strip(rec) : rec) }) }
  function send(rec) {
    if (PREV) return;
    if (LIVE) {
      if (EDIT || LOCAL || BOT) return; /* معاينة الاستوديو والملفات المحلية لا تُرسل لقاعدة البيانات الحقيقية */
      try {
        post(rec).then(function (r) { if (r.status === 400 && !OLD) return r.text().then(function (t) { if (/column|PGRST204|schema cache/i.test(t)) { OLD = true; ls.set(K_OLD, String(Date.now())); post(rec) } }) }).catch(function () { });
      } catch (e) { }
      return;
    }
    rec.created_at = new Date().toISOString(); if (rec.kind === 'visit') rec.last_at = rec.created_at;
    var a = jget(K_EV, []); a.push(rec); if (a.length > 6000) a = a.slice(-6000); ls.set(K_EV, JSON.stringify(a));
  }
  function track(kind, id, name, x) {
    if (['visit', 'view', 'share', 'order', 'contact'].indexOf(kind) < 0) return;
    if (kind === 'view') { if (seen[id]) return; seen[id] = 1 }
    else if (kind !== 'visit') { var dk = kind + '|' + (id || ''), now = Date.now(); if (last[dk] && now - last[dk] < 4000) return; last[dk] = now } /* ضغطة واحدة = حدث واحد */
    x = x || {};
    var rec = { site: SID, kind: kind, product: id ? String(id).slice(0, 80) : null, pname: name ? String(name).slice(0, 160) : null, vid: vid, ref: x.ref ? String(x.ref).slice(0, 60) : null, lang: lang(), dev: dev, vis: VIS || null, tz: TZ || null };
    if (kind === 'visit') rec.dur = 0;
    if (kind === 'order') { var ar = x.area || (Area && Area.get()); if (ar) rec.area = String(ar).slice(0, 60) }
    if (+x.qty > 0) rec.qty = Math.round(+x.qty);
    if (+x.amount > 0) rec.amount = Math.round(+x.amount);
    send(rec);
  }
  window.__own = track;

  /* ===== التقاط عام لكل القوالب ومواقع HTML =====
     واتساب برقم: طلب إن كان معه نص (في المواقع بلا ربط خاص)، وإلا تواصل. المشاركة الأصلية ونافذة المنتج في مواقع HTML. */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href') || '', m = /^(?:https?:)?\/\/(?:wa\.me|api\.whatsapp\.com\/send\?phone=)\/?(\d{6,})/.exec(h);
    if (!m && !/^tel:/.test(h)) return;
    var hasText = /[?&]text=./.test(h), c = window.__ownCur || {};
    if (window.__ownHooks) { if (!hasText || /^tel:/.test(h)) track('contact', null, null, { ref: /^tel:/.test(h) ? 'tel' : 'wa' }); return }
    if (hasText) track('order', c.id || null, c.name || null); else track('contact', null, null, { ref: /^tel:/.test(h) ? 'tel' : 'wa' });
  }, true);
  /* مواقع HTML فقط: قوالب الاستوديو تسجّل المشاركة بنفسها، فلا نعدّها مرتين (يُفحص وقت الضغط لأن هذا الملف يُحمَّل قبل الموقع) */
  if (navigator.share) {
    var ns = navigator.share.bind(navigator);
    try { navigator.share = function (d) { if (!window.__ownHooks) { var c = window.__ownCur || {}; track('share', c.id || null, c.name || (d && d.title) || null) } return ns(d) } } catch (e) { }
  }
  function wrapPop() {
    if (typeof window.openPop !== 'function' || window.openPop.__own) return;
    var o = window.openPop; window.openPop = function (p) {
      try { var id = p && (p.id || p.code || p.name || p.title), nmv = p && (p.name || p.title || p.ar || id); if (nmv && typeof nmv === 'object') nmv = nmv.ar || nmv.en || ''; if (id) { window.__ownCur = { id: 'item:' + id, name: nmv }; track('view', 'item:' + id, nmv) } } catch (e) { }
      return o.apply(this, arguments) };
    window.openPop.__own = 1;
  }
  addEventListener('load', function () { wrapPop(); setTimeout(wrapPop, 1500) });

  /* زيارة واحدة لكل زائر في اليوم، مع مصدرها */
  function src() {
    var h = location.hash || '';
    if (/[#&](b|p|l|w)=/.test(h)) return 'link';
    var r = ''; try { r = document.referrer ? new URL(document.referrer).hostname : '' } catch (e) { }
    if (!r || r === location.hostname) return 'direct';
    if (/instagram/.test(r)) return 'instagram';
    if (/facebook|fb\./.test(r)) return 'facebook';
    if (/whatsapp|wa\.me/.test(r)) return 'whatsapp';
    if (/t\.me|telegram/.test(r)) return 'telegram';
    if (/tiktok/.test(r)) return 'tiktok';
    if (/google\./.test(r)) return 'google';
    return r.replace(/^www\./, '').slice(0, 40);
  }
  /* زيارة = فتح الموقع بعد غياب 30 دقيقة أو أكثر (أو في يوم جديد). الجهاز نفسه يبقى زائراً واحداً مهما زار.
     v47: لكل زيارة معرّف، وتُحسب مدتها: الوقت والموقع ظاهر أمام الزائر فقط (لا في الخلفية)، ويتوقف العدّ بعد 5 دقائق بلا أي لمسة أو تمرير.
     المدة تُحفظ أثناء التصفح (كل دقيقة وعند مغادرة الصفحة) بتحديث سطر الزيارة نفسه، لا بإضافة أسطر. */
  var lastK = 'own_last_' + SID, visK = 'own_vis_' + SID, durK = 'own_dur_' + SID, VIS = ls.get(visK) || ck(visK) || '', ACC = 0, ON = 0, ACT = Date.now(), SENT = 0, PING = true;
  var dj = jget(durK, null); if (dj && dj.v === VIS) ACC = +dj.s || 0;
  var touch = function () { var n = String(Date.now()); ls.set(lastK, n); setCk(lastK, n, 2) };
  var lastAt = function () { return +(ls.get(lastK) || ck(lastK) || 0) };
  function isNew() { var lt = lastAt(); return !lt || !VIS || Date.now() - lt > 30 * 60000 || new Date(lt).toDateString() !== new Date().toDateString() }
  function elapsed() { var a = ACC; if (ON) a += Math.max(0, Math.min(Date.now(), ACT + 5 * 60000) - ON) / 1000; return Math.round(a) }
  function keep() { ls.set(durK, JSON.stringify({ v: VIS, s: elapsed() })) }
  function ping(force) {
    var s0 = elapsed(); keep(); if (!VIS || !PING || PREV || (LIVE && (EDIT || LOCAL || BOT))) return;
    if (s0 - SENT < (force ? 2 : 10)) return; SENT = s0;
    if (!LIVE) { var a = jget(K_EV, []); for (var i = a.length - 1; i >= 0; i--) if (a[i].kind === 'visit' && a[i].vis === VIS) { a[i].dur = Math.max(a[i].dur || 0, s0); a[i].last_at = new Date().toISOString(); ls.set(K_EV, JSON.stringify(a)); break } return }
    if (OLD) return;
    try { fetch(URL0 + '/rest/v1/rpc/site_visit_ping', { method: 'POST', keepalive: true, headers: H0, body: JSON.stringify({ p_site: SID, p_vis: VIS, p_sec: s0 }) }).then(function (r) { if (r.status === 404) PING = false }).catch(function () { }) } catch (e) { }
  }
  function pause() { if (ON) { ACC = elapsed(); ON = 0 } ping(true) }
  function resume() {
    if (PREV || document.visibilityState === 'hidden') return;
    if (isNew()) { if (ON) pause(); VIS = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-5); ls.set(visK, VIS); setCk(visK, VIS, 2); ACC = 0; SENT = 0; keep(); hints.then(function () { track('visit', null, null, { ref: src() }) }) }
    if (!ON) { ON = Date.now(); ACT = ON } touch();
  }
  resume();
  ['click', 'scroll', 'keydown', 'touchstart', 'pointermove'].forEach(function (ev) { var tm = 0; addEventListener(ev, function () { var n = Date.now(); if (n - ACT > 5 * 60000 && ON) { ACC = elapsed(); ON = n } ACT = n; if (!ON && document.visibilityState !== 'hidden') resume(); if (n - tm > 60000) { tm = n; touch() } }, { passive: true, capture: true }) });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') pause(); else resume() });
  addEventListener('pagehide', pause); addEventListener('pageshow', function (e) { if (e.persisted) resume() });
  setInterval(function () { if (ON && document.visibilityState !== 'hidden') { if (Date.now() - ACT < 5 * 60000) touch(); ping() } }, 60000);

  /* ===== v47: منطقة الزبون مع الطلب (يختارها مرة، وتُحفظ على جهازه) ===== */
  var Area = (function () {
    var A = O.area || {}, K = 'own-area-' + SID, en = function () { return lang() === 'en' };
    var list = function () { return (A.list || []).map(function (x) { return typeof x === 'string' ? { ar: x, en: x } : x }).filter(function (x) { return x && (x.ar || x.en) }) };
    var on = function () { return !!A.on && list().length > 0 };
    var nmA = function (x) { return en() ? (x.en || x.ar) : (x.ar || x.en) };
    function get() { if (!on()) return ''; var v = ls.get(K) || ck('own_area') || ''; return list().some(function (x) { return x.ar === v }) ? v : '' }
    function label(v) { var x = list().filter(function (y) { return y.ar === v })[0]; return x ? nmA(x) : v }
    function css() { if (document.getElementById('own-area-css')) return; var C = O.colors || {}, st = document.createElement('style'); st.id = 'own-area-css';
      st.textContent = '#own-area{position:fixed;inset:0;z-index:2147483000;background:#0008;display:flex;align-items:flex-end;justify-content:center;font-family:inherit}#own-area .bx{width:min(440px,100%);max-height:86vh;overflow:auto;background:var(--oa-bg);color:var(--oa-ink);border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px #0005}@media(min-width:600px){#own-area{align-items:center}#own-area .bx{border-radius:22px}}#own-area h3{margin:0 0 2px;font-size:17px;font-weight:800}#own-area p{margin:0 0 12px;font-size:13px;opacity:.7}#own-area .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}#own-area .g button{border:1.5px solid var(--oa-line);background:none;color:inherit;border-radius:14px;padding:12px 8px;font:inherit;font-weight:700;font-size:14px;cursor:pointer}#own-area .g button.on{border-color:var(--oa-acc);background:var(--oa-acc);color:var(--oa-on)}#own-area .oa-x{display:block;margin:12px auto 0;background:none;border:0;color:inherit;opacity:.7;font:inherit;font-size:13px;cursor:pointer;text-decoration:underline}' +
        '#own-pill{position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147482000;background:var(--oa-bg);color:var(--oa-ink);border:1px solid var(--oa-line);border-radius:30px;padding:7px 8px 7px 14px;font-size:13px;box-shadow:0 6px 24px #0003;display:flex;gap:8px;align-items:center;white-space:nowrap;font-family:inherit}#own-pill button{border:0;background:var(--oa-acc);color:var(--oa-on);border-radius:20px;padding:4px 10px;font:inherit;font-weight:700;font-size:12px;cursor:pointer}';
      (document.head || document.documentElement).appendChild(st); void C }
    function theme(el) { var C = O.colors || {}, bg = '#fff', ink = '#1d2433';
      try { var b = getComputedStyle(document.body).backgroundColor, m = b.match(/\d+/g); if (m && m.length >= 3 && (m.length < 4 || +m[3] > 0)) { var L = (+m[0] * 299 + +m[1] * 587 + +m[2] * 114) / 1000; if (L < 110) { bg = '#1f1f24'; ink = '#f5f1e8' } } } catch (e) { }
      el.style.setProperty('--oa-bg', bg); el.style.setProperty('--oa-ink', ink); el.style.setProperty('--oa-line', bg === '#fff' ? '#e5ddcf' : '#ffffff33'); el.style.setProperty('--oa-acc', C.gold || '#c4a061'); el.style.setProperty('--oa-on', '#1d1d1d') }
    function pick(cb, cur) {
      css(); var o = document.getElementById('own-area'); if (o) o.remove(); o = document.createElement('div'); o.id = 'own-area'; theme(o); o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.dir = en() ? 'ltr' : 'rtl';
      o.innerHTML = '<div class="bx"><h3>' + (en() ? 'Where are you ordering from?' : 'من أي منطقة تطلب؟') + '</h3><p>' + (en() ? 'So the shop knows your area. We remember it on this device.' : 'حتى يعرف المحل منطقتك. نحفظها على جهازك فلا نسألك مرة أخرى.') + '</p><div class="g">' +
        list().map(function (x) { return '<button type="button" data-ar="' + String(x.ar).replace(/"/g, '&quot;') + '" class="' + (x.ar === cur ? 'on' : '') + '">' + String(nmA(x)).replace(/[<&]/g, '') + '</button>' }).join('') + '</div><button type="button" class="oa-x" data-x>' + (en() ? 'Cancel' : 'إلغاء') + '</button></div>';
      o.addEventListener('click', function (e) { var b = e.target.closest('[data-ar]'); if (b) { ls.set(K, b.dataset.ar); setCk('own_area', b.dataset.ar, 400); o.remove(); if (cb) cb(b.dataset.ar); return } if (e.target === o || e.target.closest('[data-x]')) o.remove() });
      document.body.appendChild(o);
    }
    function pill(v) { css(); var p = document.getElementById('own-pill'); if (p) p.remove(); p = document.createElement('div'); p.id = 'own-pill'; theme(p); p.dir = en() ? 'ltr' : 'rtl';
      p.innerHTML = '<span>' + (en() ? 'Your area: ' : 'منطقتك: ') + '<b>' + String(label(v)).replace(/[<&]/g, '') + '</b></span><button type="button">' + (en() ? 'Change' : 'تغيير') + '</button>';
      p.querySelector('button').onclick = function () { p.remove(); pick(function (nv) { toastA(nv) }, v) }; document.body.appendChild(p); clearTimeout(pill.t); pill.t = setTimeout(function () { p.remove() }, 6000) }
    function toastA(v) { pill(v) }
    /* قبل إرسال الطلب: إن لم يختر الزبون منطقته نسأله، ثم نكمل الضغطة نفسها */
    function gate(again) { if (!on()) return false; var v = get(); if (v) { pill(v); return false } pick(function () { try { again() } catch (e) { } }); return true }
    function line() { var v = get(); return v ? (en() ? 'Area: ' : 'المنطقة: ') + label(v) : '' }
    return { on: on, get: get, gate: gate, line: line, label: label, pick: pick };
  })();
  window.__ownArea = Area;
})();
