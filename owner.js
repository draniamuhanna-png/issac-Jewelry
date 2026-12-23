/* لوحة المالك — إحصائيات الموقع والإعدادات المباشرة (استوديو رانيا v45)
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
  var ls = {
    get: function (k) { try { return localStorage.getItem(k) } catch (e) { return null } },
    set: function (k, v) { try { localStorage.setItem(k, v) } catch (e) { } }
  };
  var jget = function (k, d) { try { var v = JSON.parse(ls.get(k)); return v == null ? d : v } catch (e) { return d } };
  var K_EV = 'own-ev-' + SID, K_SET = 'own-set-' + SID, K_LSET = 'own-lset-' + SID, K_DAY = 'own-day-' + SID;
  var vid = ls.get('own-vid'); if (!vid) { vid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); ls.set('own-vid', vid) }
  var dev = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || '') ? 'm' : 'd';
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
  var seen = {};
  function send(rec) {
    if (LIVE) {
      if (EDIT) return; /* معاينة الاستوديو لا تُرسل لقاعدة البيانات الحقيقية */
      try {
        fetch(URL0 + '/rest/v1/site_events', { method: 'POST', keepalive: true, headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(rec) }).catch(function () { });
      } catch (e) { }
      return;
    }
    rec.created_at = new Date().toISOString();
    var a = jget(K_EV, []); a.push(rec); if (a.length > 6000) a = a.slice(-6000); ls.set(K_EV, JSON.stringify(a));
  }
  function track(kind, id, name, x) {
    if (['visit', 'view', 'share', 'order', 'contact'].indexOf(kind) < 0) return;
    if (kind === 'view') { if (seen[id]) return; seen[id] = 1 }
    x = x || {};
    var rec = { site: SID, kind: kind, product: id ? String(id).slice(0, 80) : null, pname: name ? String(name).slice(0, 160) : null, vid: vid, ref: x.ref ? String(x.ref).slice(0, 60) : null, lang: lang(), dev: dev };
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
  if (!window.__ownHooks && navigator.share) {
    var ns = navigator.share.bind(navigator);
    try { navigator.share = function (d) { var c = window.__ownCur || {}; track('share', c.id || null, c.name || (d && d.title) || null); return ns(d) } } catch (e) { }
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
  var today = new Date().toISOString().slice(0, 10);
  if (ls.get(K_DAY) !== today) { ls.set(K_DAY, today); track('visit', null, null, { ref: src() }) }
})();
