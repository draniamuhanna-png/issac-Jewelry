/* أقسام إضافية من استوديو رانيا — تُقرأ من window.SITE.sections
   كل قسم: type, pos (مكان ظهوره), on (العناصر الظاهرة), title/sub, items */
(function () {
'use strict';
var S = window.STUDIO_SECTIONS || window.SITE || {}, LIST = (S.sections || []).filter(function (b) { return !b.off }), HIDE = S.hideNative || [];
var MOUNTS = S.sectionMounts || {
  top: '.search', hero: '#hero', quick: '#quick', cats: '#dots', gold: '.gold', promo: '#promo', wed: '#wed'
};
var NATIVE = S.nativeParts || {
  hero: ['#hero'], quick: ['#quick'], cats: ['#catsT', '#cats', '#res', '#rail', '#dots'], gold: ['.gold'], promo: ['#promo'], wed: ['#wed', '#wed@prev']
};

var CSS = '.sb-sec{margin:22px 20px 0;color:var(--ink,#222)}.sb-hidden{display:none!important}'
+ '.sb-i{width:1em;height:1em;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none;vertical-align:middle}'
+ '.sb-head{text-align:center;margin-bottom:12px}.sb-t{display:flex;justify-content:center;align-items:center;gap:8px;margin:0;color:var(--sb-acc,var(--gold,#a47a1e));font-size:18px;font-weight:800}.sb-t .sb-i{font-size:22px}.sb-s{margin:4px 0 0;color:var(--mut,#777);font-size:13px}'
+ '.sb-card{transition:transform .25s,box-shadow .25s,border-color .25s}.sb-card.sb-act{transform:translateY(-2px);box-shadow:0 8px 20px #0002;border-color:var(--sb-acc,var(--gold,#a47a1e))}'
+ '.sb-rail{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 8px;scrollbar-width:none;touch-action:pan-x pan-y}.sb-rail::-webkit-scrollbar{display:none}.sb-rail>*{scroll-snap-align:start;flex:0 0 auto}'
+ '.sb-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;overflow:visible}'
+ '.sb-reel{width:42%;max-width:170px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line,#ddd);overflow:hidden}.sb-grid .sb-reel{width:auto;max-width:none}'
+ '.sb-rlink{position:relative;display:block;aspect-ratio:9/16;background:var(--bg2,#eee);color:#fff;overflow:hidden}.sb-cv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
+ '.sb-shade{position:absolute;inset:0;background:linear-gradient(to top,#0009,transparent 40%);pointer-events:none}.sb-plat{position:absolute;top:8px;inset-inline-end:8px;font-size:18px;filter:drop-shadow(0 1px 2px #0008)}'
+ '.sb-pin{position:absolute;top:8px;inset-inline-start:8px;font-size:16px}.sb-views{position:absolute;bottom:8px;inset-inline-start:8px;display:flex;gap:4px;align-items:center;font:700 12px Cairo,sans-serif}'
+ '.sb-playbtn{position:absolute;inset:0;margin:auto;width:44px;height:44px;font-size:44px;opacity:.85;filter:drop-shadow(0 2px 4px #0006)}'
+ '.sb-rfoot{display:flex;gap:6px;align-items:flex-start;padding:8px}.sb-cap{flex:1;margin:0;font-size:12px;line-height:1.5;color:var(--ink,#222);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}'
+ '.sb-mini{flex:none;width:32px;height:32px;border-radius:50%;border:1px solid var(--line,#ddd);background:var(--bg2,#f5f5f5);color:var(--sb-acc,var(--gold2,#a47a1e));display:inline-flex;align-items:center;justify-content:center;font-size:16px;cursor:pointer;padding:0}'
+ '.sb-cards,.sb-links,.sb-faq{display:flex;flex-direction:column;gap:10px}'
+ '.sb-cardrow,.sb-btn{display:flex;align-items:center;gap:12px;padding:14px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line,#ddd);color:inherit;text-decoration:none}'
+ '.sb-icw{width:46px;height:46px;border-radius:14px;flex:none;display:flex;align-items:center;justify-content:center;background:var(--bg2,#f3f3f3);color:var(--sb-acc,var(--gold,#a47a1e));font-size:24px}'
+ '.sb-ico{width:1.4em;height:1.4em;object-fit:contain;font-size:inherit}.sb-btn>.sb-ico,.sb-btn>.sb-i{font-size:22px;color:var(--sb-acc,var(--gold,#a47a1e))}'
+ '.sb-tx{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}.sb-tx b{font-size:15px}.sb-tx small{color:var(--mut,#777);font-size:12px;line-height:1.5}.sb-go{color:var(--mut,#777)}[dir=ltr] .sb-go{transform:scaleX(-1)}'
+ '.sb-btn{justify-content:center;text-align:center;background:linear-gradient(100deg,var(--card,#fff),var(--bg2,#f5f5f5))}.sb-btn .sb-tx{flex:0 1 auto}'
+ '.sb-soc{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}.sb-sc{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:76px;padding:12px 8px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line,#ddd);color:inherit;text-decoration:none;font-size:12px;font-weight:700}.sb-sc .sb-i{font-size:24px;color:var(--sb-acc,var(--gold,#a47a1e))}.sb-sc small{color:var(--mut,#777);font-weight:400;font-size:11px}'
+ '.sb-gal.sb-grid .sb-gi{aspect-ratio:3/4}.sb-gal.sb-rail .sb-gi{width:40%;aspect-ratio:3/4}.sb-gi{position:relative;padding:0;border:1px solid var(--line,#ddd);border-radius:14px;overflow:hidden;background:var(--bg2,#eee);cursor:pointer}.sb-gi img,.sb-gi .sb-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
+ '.sb-gcap{position:absolute;inset-inline:0;bottom:0;padding:18px 8px 6px;background:linear-gradient(transparent,#000a);color:#fff;font:700 11px Cairo,sans-serif;text-align:start}'
+ '.sb-ph{display:flex;align-items:center;justify-content:center;color:var(--mut,#999);font-size:28px;background:var(--bg2,#eee)}'
+ '.sb-prod{width:46%;border-radius:16px;background:var(--card,#fff);border:1px solid var(--line,#ddd);overflow:hidden;display:flex;flex-direction:column}.sb-grid.sb-prods{grid-template-columns:repeat(2,minmax(0,1fr))}.sb-grid .sb-prod{width:auto}'
+ '.sb-pimg{display:block;width:100%;aspect-ratio:1;object-fit:cover}.sb-pinfo{padding:10px;display:flex;flex-direction:column;gap:2px}.sb-pinfo b{font-size:14px}.sb-pinfo small{color:var(--mut,#777);font-size:12px}.sb-price{color:var(--sb-acc,var(--gold,#a47a1e));font-weight:800}.sb-price:after{content:" \\20AA"}'
+ '.sb-pact{display:flex;gap:6px;padding:0 10px 10px;margin-top:auto}'
+ '.sb-wa{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:0 12px;border-radius:17px;background:linear-gradient(100deg,#b8893d,#d8b878 55%,#b8893d);color:#2a1c0c;font:800 12px Cairo,sans-serif;text-decoration:none}'
+ '.sb-bans{display:flex;flex-direction:column;gap:12px}.sb-ban{position:relative;min-height:150px;border-radius:20px;overflow:hidden;background:var(--card,#fff);border:1px solid var(--line,#ddd)}.sb-bimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
+ '.sb-btx{position:relative;padding:18px;max-width:62%;display:flex;flex-direction:column;align-items:flex-start;gap:4px}.sb-bimg~.sb-btx{color:#fff;text-shadow:0 1px 6px #0008}.sb-btx h3{margin:0;font-size:19px}.sb-btx p{margin:0;font-size:13px}'
+ '.sb-cta{display:inline-flex;align-items:center;gap:6px;margin-top:6px;height:34px;padding:0 14px;border-radius:17px;background:linear-gradient(100deg,#b8893d,#d8b878 55%,#b8893d);color:#2a1c0c;text-shadow:none;font:800 13px Cairo,sans-serif;text-decoration:none}[dir=ltr] .sb-cta .sb-i{transform:scaleX(-1)}'
+ '.sb-text{padding:4px 2px;margin-bottom:10px}.sb-text h3{margin:0 0 6px;font-size:16px}.sb-text p{margin:0;color:var(--mut,#666);font-size:14px;line-height:1.8}'
+ '.sb-faq details{border-radius:14px;background:var(--card,#fff);border:1px solid var(--line,#ddd);padding:0 14px}.sb-faq summary{list-style:none;display:flex;align-items:center;gap:8px;justify-content:space-between;padding:12px 0;font-weight:700;font-size:14px;cursor:pointer}.sb-faq summary::-webkit-details-marker{display:none}.sb-dd{transform:rotate(-90deg);transition:transform .2s;color:var(--mut,#777)}details[open] .sb-dd{transform:rotate(90deg)}.sb-faq p{margin:0 0 12px;color:var(--mut,#666);font-size:13px;line-height:1.8}'
+ '.sb-video{border-radius:16px;overflow:hidden;background:var(--card,#fff);border:1px solid var(--line,#ddd);margin-bottom:10px}.sb-video iframe,.sb-video video{display:block;width:100%;aspect-ratio:16/9;border:0;background:#000}.sb-video .sb-rlink{aspect-ratio:16/9}.sb-video .sb-cap{padding:8px 10px}'
+ '.sb-embed{border-radius:16px;overflow:hidden;border:1px solid var(--line,#ddd);background:#fff;margin-bottom:10px}.sb-embed iframe{display:block;width:100%;border:0}'
  + '.sb-mapv{position:relative;display:block;border-radius:16px;overflow:hidden;background:#000;margin-bottom:10px;border:1px solid var(--line,#ddd)}.sb-mapv video{display:block;width:100%;height:auto;max-height:78vh;object-fit:cover}.sb-mapv .sb-mapb{position:absolute;inset-inline:12px;bottom:12px;display:flex;align-items:center;justify-content:center;gap:8px;padding:11px 14px;border-radius:999px;background:var(--sb-ac,var(--gold,#c4a061));color:#2b2219;font:800 14px/1.2 Cairo,sans-serif;text-decoration:none;box-shadow:0 6px 18px #0005}.sb-mapv .sb-mapb svg{width:18px;height:18px}'
+ '.sb-lb{position:fixed;inset:0;z-index:400;background:#000c;display:flex;align-items:center;justify-content:center;padding:16px}.sb-lbin{position:relative;max-width:440px;width:100%;background:var(--card,#fff);border-radius:20px;overflow:hidden;color:var(--ink,#222)}.sb-lbin>img{display:block;width:100%;max-height:70vh;object-fit:contain;background:#000}.sb-lbin p{margin:10px 14px 0;font-size:14px}'
+ '.sb-lbact{display:flex;gap:8px;padding:12px 14px 14px}.sb-x{position:absolute;top:10px;inset-inline-end:10px;width:34px;height:34px;border-radius:50%;border:0;background:#0008;color:#fff;font-size:18px;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:1}'
+ '.sb-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);opacity:0;background:#222;color:#fff;padding:8px 16px;border-radius:20px;font:700 13px Cairo,sans-serif;z-index:500;transition:.25s;pointer-events:none}.sb-toast.on{opacity:1;transform:translate(-50%,0)}'
+ '@media (hover:none){.sb-card.sb-act{transform:scale(.985)}}';
(function () { var st = document.createElement('style'); st.id = 'sb-css'; st.textContent = CSS; document.head.appendChild(st) })();
var IC = {
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
  send: '<path d="M21 3 3 10.5l7 2.5 2.5 7z"/><path d="M10 13 21 3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.5 5.2"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.9l7.6-4.3M8.2 13.1l7.6 4.3"/>',
  wa: '<path d="M3.5 20.5l1.3-4.6A8.5 8.5 0 1 1 8 19.2z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2.2-1.1-.9.9c-1-.4-2-1.4-2.4-2.4l.9-.9L10.8 7.7z" fill="currentColor" stroke="none"/>',
  phone: '<path d="M5 3.5h3.5l1.5 4.5-2.2 1.4a11 11 0 0 0 4.8 4.8l1.4-2.2 4.5 1.5V17a3 3 0 0 1-3 3A15 15 0 0 1 2 6.5a3 3 0 0 1 3-3z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3 1.8"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>',
  gift: '<rect x="3" y="8" width="18" height="4.5" rx="1"/><path d="M12 8v13M4.5 12.5V21h15v-8.5M12 8C9.5 8 7.5 6.8 7.5 5.3S9.8 3.5 12 8zm0 0c2.5 0 4.5-1.2 4.5-2.7S14.2 3.5 12 8z"/>',
  gem: '<path d="M6 3.5h12L21.5 9 12 21 2.5 9z M2.5 9h19M9 3.5 7.5 9 12 21l4.5-12L15 3.5"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="currentColor"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  home: '<path d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  dollar: '<path d="M12 3v18M16.5 7.5C16 6 14.3 5 12 5S7.5 6.2 7.5 8.3c0 4.7 9 2.6 9 7.4 0 2-2 3.3-4.5 3.3S7.6 17.8 7.2 16"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.2v.3"/>',
  reel: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 9h18M9 3l3 6M15 3l3 6"/><path d="m10.5 12.5 4 2.5-4 2.5z"/>',
  ig: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>',
  tt: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6"/>',
  fb: '<path d="M14 8h2.5V4.5H14c-2.2 0-3.5 1.5-3.5 3.6V10H8v3.4h2.5V20H14v-6.6h2.4L17 10h-3V8.4c0-.3.2-.4.5-.4z"/>',
  yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  li: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 7.6v.2M11.5 16v-5.5M11.5 13c0-1.6 1-2.5 2.3-2.5S16 11.4 16 13v3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  chev: '<path d="M15 5l-7 7 7 7"/>',
  eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  pinned: '<path d="M9 3h6l-1 6 3 3H7l3-3zM12 12v9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  shop: '<path d="M4 8h16l-1.2 12H5.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'
};
var ic = function (k, c) { return '<svg class="sb-i ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[k] || IC.link) + '</svg>' };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) };
var L = function () { return document.documentElement.lang === 'en' ? 'en' : 'ar' };
var tx = function (o) { if (o == null) return ''; if (typeof o === 'string') return o; return o[L()] || o.ar || o.en || '' };
var UI = {
  ar: { share: 'مشاركة', order: 'اطلب عبر واتساب', copied: 'تم نسخ الرابط', open: 'فتح', close: 'إغلاق', ask: 'مرحباً، أرغب بالاستفسار عن:' },
  en: { share: 'Share', order: 'Order on WhatsApp', copied: 'Link copied', open: 'Open', close: 'Close', ask: 'Hello, I would like to ask about:' }
};
var u = function (k) { return UI[L()][k] };
var PLAT = [['instagram.com', 'ig', 'Instagram'], ['tiktok.com', 'tt', 'TikTok'], ['youtu', 'yt', 'YouTube'], ['facebook.com', 'fb', 'Facebook'], ['fb.watch', 'fb', 'Facebook'], ['linkedin.com', 'li', 'LinkedIn'], ['wa.me', 'wa', 'WhatsApp'], ['whatsapp', 'wa', 'WhatsApp'], ['x.com', 'x', 'X'], ['twitter.com', 'x', 'X'], ['mailto:', 'mail', 'Email'], ['tel:', 'phone', 'Phone'], ['maps', 'pin', 'Map']];
var plat = function (url) { url = (url || '').toLowerCase(); for (var i = 0; i < PLAT.length; i++) if (url.indexOf(PLAT[i][0]) > -1) return PLAT[i]; return ['', 'link', ''] };
var waNum = function (b) { return (b.wa || (S.whatsapp && S.whatsapp[0]) || '').replace(/\D/g, '') };
var waHref = function (b, txt) { var n = waNum(b); return n ? 'https://wa.me/' + n + '?text=' + encodeURIComponent(txt) : '' };
var toast = function (m) { var t = document.getElementById('sbToast'); if (!t) { t = document.createElement('div'); t.id = 'sbToast'; t.className = 'sb-toast'; document.body.appendChild(t) } t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on') }, 2200) };
var shareLink = function (title, url) {
  url = url || (location.protocol.indexOf('http') === 0 ? location.href : '');
  if (navigator.share && location.protocol === 'https:') { navigator.share({ title: title, url: url }).catch(function () {}); return }
  if (!url) { toast(title); return }
  var done = function () { toast(u('copied')) };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, done); else done();
};
var abs = function (p) { try { return location.protocol.indexOf('http') === 0 ? new URL(p, location.href).href : '' } catch (e) { return '' } };
var on = function (b, k) { return !b.on || b.on[k] !== false };
var head = function (b) {
  var t = on(b, '_title') ? tx(b.title) : '', s = on(b, '_sub') ? tx(b.sub) : '';
  if (!t && !s) return '';
  return '<div class="sb-head">' + (t ? '<h2 class="sb-t">' + (b.icon ? ic(b.icon) : '') + '<span>' + esc(t) + '</span></h2>' : '') + (s ? '<p class="sb-s">' + esc(s) + '</p>' : '') + '</div>';
};
var img = function (src, cls) { return src ? '<img class="' + (cls || '') + '" src="' + esc(src) + '" alt="" loading="lazy" decoding="async" draggable="false">' : '<span class="sb-ph ' + (cls || '') + '">' + ic('gem') + '</span>' };
var icon = function (it) { return it.img ? '<img class="sb-ico" src="' + esc(it.img) + '" alt="">' : ic(it.icon || 'link', 'sb-ico') };
var lnk = function (url, inner, cls, extra) { return url ? '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener" ' + (extra || '') + '>' + inner + '</a>' : '<div class="' + cls + '" ' + (extra || '') + '>' + inner + '</div>' };

var R = {
  reels: function (b) {
    return head(b) + '<div class="sb-rail sb-' + (b.layout || 'rail') + '">' + (b.items || []).map(function (it, i) {
      var p = plat(it.url), cap = on(b, 'caption') ? tx(it.caption) : '';
      return '<div class="sb-reel sb-card" data-i="' + i + '">' + lnk(it.url, (on(b, 'cover') ? img(it.cover, 'sb-cv') : '<span class="sb-ph sb-cv">' + ic('play') + '</span>') +
        '<span class="sb-shade"></span>' + (on(b, 'badge') && p[1] !== 'link' ? '<span class="sb-plat">' + ic(p[1]) + '</span>' : '') +
        (on(b, 'pin') && it.pin ? '<span class="sb-pin">' + ic('pinned') + '</span>' : '') +
        (on(b, 'views') && it.views ? '<span class="sb-views">' + ic('eye') + esc(it.views) + '</span>' : '') + '<span class="sb-playbtn">' + ic('play') + '</span>', 'sb-rlink', 'aria-label="' + esc(cap || p[2] || 'video') + '"') +
        (cap || on(b, 'share') ? '<div class="sb-rfoot">' + (cap ? '<p class="sb-cap">' + esc(cap) + '</p>' : '') + (on(b, 'share') ? '<button type="button" class="sb-mini" data-share="' + i + '" aria-label="' + u('share') + '">' + ic('share') + '</button>' : '') + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  },
  cards: function (b) {
    return head(b) + '<div class="sb-cards">' + (b.items || []).map(function (it) {
      return lnk(on(b, 'url') ? it.url : '', (on(b, 'icon') ? '<span class="sb-icw">' + icon(it) + '</span>' : '') + '<span class="sb-tx"><b>' + esc(tx(it.title)) + '</b>' + (on(b, 'desc') && tx(it.desc) ? '<small>' + esc(tx(it.desc)) + '</small>' : '') + '</span>' + (on(b, 'url') && it.url ? ic('chev', 'sb-go') : ''), 'sb-cardrow sb-card');
    }).join('') + '</div>';
  },
  links: function (b) {
    return head(b) + '<div class="sb-links">' + (b.items || []).map(function (it) {
      return lnk(it.url, (on(b, 'icon') ? icon(it) : '') + '<span class="sb-tx"><b>' + esc(tx(it.title)) + '</b>' + (on(b, 'desc') && tx(it.desc) ? '<small>' + esc(tx(it.desc)) + '</small>' : '') + '</span>', 'sb-btn sb-card');
    }).join('') + '</div>';
  },
  socials: function (b) {
    return head(b) + '<div class="sb-soc">' + (b.items || []).map(function (it) {
      var p = plat(it.url);
      return lnk(it.url, ic(p[1]) + (on(b, 'label') ? '<span>' + esc(tx(it.label) || p[2]) + '</span>' : '') + (on(b, 'handle') && it.handle ? '<small>' + esc(it.handle) + '</small>' : ''), 'sb-sc sb-card', 'aria-label="' + esc(tx(it.label) || p[2]) + '"');
    }).join('') + '</div>';
  },
  gallery: function (b) {
    return head(b) + '<div class="sb-gal sb-' + (b.layout || 'grid') + '">' + (b.items || []).map(function (it, i) {
      return '<button type="button" class="sb-gi sb-card" data-lb="' + i + '">' + img(it.img) + (on(b, 'caption') && tx(it.caption) ? '<span class="sb-gcap">' + esc(tx(it.caption)) + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  },
  products: function (b) {
    return head(b) + '<div class="sb-prods sb-' + (b.layout || 'rail') + '">' + (b.items || []).map(function (it, i) {
      var name = tx(it.name), meta = [];
      if (on(b, 'karat') && it.karat) meta.push(esc(it.karat));
      if (on(b, 'weight') && it.weight) meta.push(esc(it.weight));
      return '<div class="sb-prod sb-card">' + (on(b, 'img') ? img(it.img, 'sb-pimg') : '') + '<div class="sb-pinfo"><b>' + esc(name) + '</b>' + (meta.length ? '<small>' + meta.join(' · ') + '</small>' : '') +
        (on(b, 'price') && it.price ? '<span class="sb-price">' + esc(it.price) + '</span>' : '') + '</div>' +
        (on(b, 'wa') || on(b, 'share') ? '<div class="sb-pact">' + (on(b, 'wa') && waNum(b) ? '<a class="sb-wa" target="_blank" rel="noopener" href="' + esc(waHref(b, u('ask') + ' ' + name + (it.img ? '\n' + abs(it.img) : ''))) + '">' + ic('wa') + '<span>' + u('order') + '</span></a>' : '') + (on(b, 'share') ? '<button type="button" class="sb-mini" data-pshare="' + i + '" aria-label="' + u('share') + '">' + ic('share') + '</button>' : '') + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  },
  banner: function (b) {
    return head(b) + '<div class="sb-bans">' + (b.items || []).map(function (it) {
      return '<div class="sb-ban sb-card">' + (on(b, 'img') ? img(it.img, 'sb-bimg') : '') + '<div class="sb-btx">' + (on(b, 'title') && tx(it.title) ? '<h3>' + esc(tx(it.title)) + '</h3>' : '') + (on(b, 'desc') && tx(it.desc) ? '<p>' + esc(tx(it.desc)) + '</p>' : '') +
        (on(b, 'btn') && tx(it.btn) ? lnk(it.url, '<span>' + esc(tx(it.btn)) + '</span>' + ic('chev'), 'sb-cta') : '') + '</div></div>';
    }).join('') + '</div>';
  },
  text: function (b) {
    return head(b) + (b.items || []).map(function (it) {
      return '<div class="sb-text">' + (on(b, 'title') && tx(it.title) ? '<h3>' + esc(tx(it.title)) + '</h3>' : '') + (tx(it.body) ? '<p>' + esc(tx(it.body)).replace(/\n/g, '<br>') + '</p>' : '') + '</div>';
    }).join('');
  },
  faq: function (b) {
    return head(b) + '<div class="sb-faq">' + (b.items || []).map(function (it) {
      return '<details class="sb-card"><summary>' + esc(tx(it.q)) + ic('chev', 'sb-dd') + '</summary>' + (on(b, 'a') && tx(it.a) ? '<p>' + esc(tx(it.a)).replace(/\n/g, '<br>') + '</p>' : '') + '</details>';
    }).join('') + '</div>';
  },
  video: function (b) {
    return head(b) + (b.items || []).map(function (it) {
      var url = it.url || '', yt = url.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{6,})/), mp4 = /\.(mp4|webm|mov)(\?|$)/i.test(url);
      var media = yt ? '<iframe src="https://www.youtube.com/embed/' + yt[1] + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>'
        : mp4 ? '<video src="' + esc(url) + '" ' + (it.cover ? 'poster="' + esc(it.cover) + '"' : '') + ' controls playsinline preload="none"></video>'
        : lnk(url, img(it.cover, 'sb-cv') + '<span class="sb-playbtn">' + ic('play') + '</span>', 'sb-rlink');
      return '<div class="sb-video sb-card">' + media + (on(b, 'caption') && tx(it.caption) ? '<p class="sb-cap">' + esc(tx(it.caption)) + '</p>' : '') + '</div>';
    }).join('');
  },
  embed: function (b) {
    return head(b) + (b.items || []).map(function (it) {
      /* الخريطة كفيديو: فيديو يعمل وحده بلا صوت، وزر يفتح الموقع على الخرائط */
      if (on(b, 'video') && it.video) {
        var go = it.link || it.url || '';
        return '<div class="sb-mapv sb-card"><video src="' + esc(it.video) + '" ' + (it.cover ? 'poster="' + esc(it.cover) + '" ' : '') + 'autoplay muted loop playsinline preload="metadata"></video>'
          + (go ? '<a class="sb-mapb" href="' + esc(go) + '" target="_blank" rel="noopener">' + ic('pin') + esc(tx(it.btn) || (L() === 'en' ? 'Open on the map' : 'افتحي الموقع على الخريطة')) + '</a>' : '') + '</div>';
      }
      return it.url ? '<div class="sb-embed sb-card"><iframe src="' + esc(it.url) + '" style="height:' + (parseInt(it.height, 10) || 480) + 'px" loading="lazy"></iframe></div>' : '';
    }).join('');
  }
};

/* ===== جهّزي مهرك: قسم يُضاف لأي موقع (بطاقة في الصفحة + معالج من 4 خطوات + بطاقة مصممة للمحل) ===== */
var MZT = {
  ar: { start: 'ابدئي الآن', budgetQ: 'ما ميزانيتك؟', budgetS: 'حدّدي ميزانية لتجدي قطعاً تناسب مهرك.', upTo: 'حتى', other: 'مبلغ آخر', addVal: 'اكتبي المبلغ',
    catQ: 'ماذا تريدين في مهرك؟', catS: 'اختاري صنفاً أو أكثر.', all: 'كل القطع', pickQ: 'اختاري قطعك', pickS: 'اضغطي على القطعة لإضافتها أو إزالتها.', next: 'التالي', back: 'رجوع', show: 'عرض بطاقة المهر',
    card: 'بطاقة المهر', cardS: 'راجعي اختياراتك قبل إرسالها لصاحب المحل', budget: 'الميزانية', total: 'الإجمالي', left: 'المتبقي', over: 'فوق الميزانية', overT: 'هذه القطعة تتجاوز ميزانيتك المتبقية',
    send: 'أرسلي طلبك لصاحب المحل', save: 'حفظ البطاقة كصورة', empty: 'لم تختاري قطعاً بعد', noBudget: 'اختاري الميزانية أولاً', noCat: 'اختاري صنفاً واحداً على الأقل', noPick: 'اختاري قطعة واحدة على الأقل',
    g: 'غ', k: 'عيار', cur: '₪', onReq: 'السعر عند الطلب', msg: 'مرحباً، هذه بطاقة مهري من موقع', saved: 'تم حفظ صورة البطاقة', sentD: 'حفظنا البطاقة كصورة، أرفقيها في محادثة المحل',
    disc: 'الأسعار تقريبية وتُؤكَّد من المحل', pcs: 'قطعة', other2: 'أخرى', steps: ['الميزانية', 'الأصناف', 'القطع', 'البطاقة'], date: 'التاريخ', close: 'إغلاق' },
  en: { start: 'Start now', budgetQ: 'What’s your budget?', budgetS: 'Pick a budget to find pieces for your mahr.', upTo: 'Up to', other: 'Other amount', addVal: 'Enter amount',
    catQ: 'What do you want in your mahr?', catS: 'Choose one type or more.', all: 'All pieces', pickQ: 'Choose your pieces', pickS: 'Tap a piece to add or remove it.', next: 'Next', back: 'Back', show: 'Show mahr card',
    card: 'Mahr Card', cardS: 'Review your choices before sending them to the shop', budget: 'Budget', total: 'Total', left: 'Left', over: 'Over budget', overT: 'This piece is over your remaining budget',
    send: 'Send your request to the shop', save: 'Save card as image', empty: 'No pieces selected yet', noBudget: 'Choose a budget first', noCat: 'Choose at least one type', noPick: 'Choose at least one piece',
    g: 'g', k: 'K', cur: '₪', onReq: 'Price on request', msg: 'Hello, this is my mahr card from', saved: 'Card image saved', sentD: 'We saved the card as an image. Attach it in the shop chat.',
    disc: 'Prices are indicative and confirmed by the shop', pcs: 'pieces', other2: 'Other', steps: ['Budget', 'Types', 'Pieces', 'Card'], date: 'Date', close: 'Close' }
};
var mz = function (k) { return MZT[L()][k] };
var CSS2 = '.sb-mzp{position:relative;display:flex;align-items:flex-end;min-height:190px;border-radius:22px;overflow:hidden;cursor:pointer;background:linear-gradient(135deg,var(--sand2,#f3e2d0),var(--sand,#f7ebdf));border:1px solid var(--line,#e8dccb)}'
  + '.sb-mzp .sb-mzpi{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.sb-mzp .sb-mzpi+.sb-mzpt{color:#fff;background:linear-gradient(to top,rgba(20,12,4,.78),rgba(20,12,4,.35) 60%,transparent);text-shadow:0 1px 6px #0008}'
  + '.sb-mzpt{position:relative;width:100%;padding:22px 18px 16px;display:flex;flex-direction:column;align-items:flex-start;gap:4px}.sb-mzpt b{font-size:20px;font-weight:800}.sb-mzpt small{font-size:13px;opacity:.92}.sb-mzpt .sb-cta{margin-top:8px}';
(function () { var st = document.createElement('style'); st.id = 'sb-css-mz'; st.textContent = CSS2; document.head.appendChild(st) })();
var num = function (v) { return parseFloat(String(v == null ? '' : v).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d) }).replace(/[^\d.]/g, '')) || 0 };
var money = function (n) { return Math.round(n).toLocaleString('en-US') + ' ' + mz('cur') };
/* سعر غرام عيار 21: من القسم إن كُتب، وإلا من مؤشر الذهب في الموقع */
var gram21 = function (b) {
  var v = num(b.gram); if (v > 0) return v;
  var e = document.querySelector('#gp'); v = e ? num(e.textContent) : 0; if (v > 20) return v;
  try { if (typeof GOLD !== 'undefined' && GOLD && num(GOLD.price) > 0) return num(GOLD.price) } catch (x) {}
  return 0;
};
var mzPrice = function (b, it) {
  var p = num(it.price); if (p > 0) return Math.round(p);
  var w = num(it.weight), k = num(it.karat) || 21, g = gram21(b);
  return w > 0 && g > 0 ? Math.round(w * (g * k / 21 + num(b.make))) : 0;
};
var mzCat = function (it) { return String(it.cat || '').trim() || mz('other2') };
var mzMeta = function (it) { var m = []; if (num(it.weight)) m.push(num(it.weight) + ' ' + mz('g')); if (num(it.karat)) m.push(mz('k') + ' ' + num(it.karat)); return m.join(' · ') };
var mzBudgets = function (b) { var a = String(b.budgets || '5000, 10000, 15000, 20000').split(/[,،\s]+/).map(num).filter(function (x) { return x > 0 }); return a.length ? a : [5000, 10000, 15000, 20000] };
var brandName = function () { var m = document.querySelector('meta[property="og:site_name"]'); return (m && m.content) || (document.title || '').split(/[|–\-·]/)[0].trim() || location.hostname };
var waNum2 = function (b) { var n = waNum(b); if (!n) try { if (typeof WA !== 'undefined') n = String(WA).replace(/\D/g, '') } catch (x) {} return n };

/* ===== معالج "جهّزي مهرك" بتصميم موقع محلكم (يونس) نفسه: الميزانية + اقتراح قطع لكل صنف، القطع المختارة، الأطقم، بطاقة المهر ===== */
var MZ2 = {
  ar: { budgetQ: 'ما ميزانيتك؟', budgetS: 'حدّدي نطاقاً لتجدي قطعاً تناسب مهرك.', upTo: 'حتى', other: 'مبلغ آخر', addVal: 'اضف القيمة', pickCat: 'اختاري الصنف', options: 'خيارات تناسبك',
    readyT: 'أطقم جاهزة', readyS: 'ابدئي بطقم وعدّلي كل قطعة على حدة.', noteT: 'اقتراح قابل للتعديل', noteS: 'اقترحنا قطعاً ضمن ميزانيتك، ويمكنك تبديل أي قطعة أو الاستغناء عنها.', next: 'التالي', skip: 'تخطي',
    selT: 'القطع المختارة', selS: 'جهّزي طقمك المفضل بما يناسب ميزانيتك', selHint: 'اضغطي على القطعة لاختيارها أو إلغائها', editBudget: 'تعديل الميزانية', chosen: 'المختار', moreOpts: 'عرض خيارات أخرى', lessOpts: 'إخفاء الخيارات الأخرى',
    catPrice: 'سعر القسم', goldTotal: 'إجمالي الذهب المختار', budget: 'الميزانية', setsT: 'أطقم مميزة', setsS: 'اختاري طقمك بما يناسب ميزانيتك', cardT: 'بطاقة المهر', cardS: 'راجعي اختياراتك قبل مشاركتها مع صاحب المحل',
    myPicks: 'اختيارات مهري', budgetSel: 'الميزانية المحددة', finalTotal: 'الإجمالي النهائي', disc: 'معاينة تجريبية · الأسعار والأوزان للتوضيح', cardNote: 'على الجوال تُرسل البطاقة كصورة مع رسالتك، ومن الكمبيوتر تُحفظ ثم ترفقينها في محادثة المحل.',
    shareWa: 'أرسلي طلبك لصاحب المحل', saveImg: 'حفظ البطاقة كصورة', empty: 'لم تختاري قطعاً بعد', karatGold: 'ذهب عيار', priceS: 'السعر₪', back: 'رجوع', noBudget: 'اختاري الميزانية أولاً', over: 'تجاوزتِ الميزانية بهذه القطعة' },
  en: { budgetQ: 'What’s your budget?', budgetS: 'Pick a range to find pieces for your mahr.', upTo: 'Up to', other: 'Other amount', addVal: 'Enter amount', pickCat: 'Choose types', options: 'Options for you',
    readyT: 'Ready sets', readyS: 'Start with a set and adjust each piece.', noteT: 'Editable suggestion', noteS: 'We suggested pieces within your budget; swap or drop any of them.', next: 'Next', skip: 'Skip',
    selT: 'Selected pieces', selS: 'Build your favourite set within your budget', selHint: 'Tap a piece to choose or remove it', editBudget: 'Edit budget', chosen: 'chosen', moreOpts: 'Show more options', lessOpts: 'Hide other options',
    catPrice: 'Section price', goldTotal: 'Total selected gold', budget: 'Budget', setsT: 'Featured sets', setsS: 'Choose your set within your budget', cardT: 'Mahr card', cardS: 'Review your choices before sharing them with the shop',
    myPicks: 'My mahr choices', budgetSel: 'Selected budget', finalTotal: 'Final total', disc: 'Preview only · prices and weights are indicative', cardNote: 'On a phone the card is sent as an image with your message; on a computer it is saved for you to attach in the shop chat.',
    shareWa: 'Send your request to the shop', saveImg: 'Save card as image', empty: 'No pieces selected yet', karatGold: 'Gold karat', priceS: 'Price ₪', back: 'Back', noBudget: 'Choose a budget first', over: 'This piece goes over your budget' }
};
var y2 = function (k) { return MZ2[L()][k] };
var CI = {
  ring: '<circle cx="12" cy="14.5" r="6"/><path d="M9.5 6.5L12 3l2.5 3.5L12 8.5z"/>', chain: '<path d="M5 4l7 9 7-9"/><path d="M12 13v2.5"/><circle cx="12" cy="18.3" r="2.5"/>',
  bangle: '<ellipse cx="12" cy="12" rx="9" ry="5.5"/><ellipse cx="12" cy="12" rx="5.5" ry="2.8"/>', ear: '<circle cx="8" cy="5" r="1.8"/><circle cx="16" cy="5" r="1.8"/><path d="M8 7v3M16 7v3"/><path d="M8 10l-2.5 5a2.6 2.6 0 0 0 5 0z"/><path d="M16 10l-2.5 5a2.6 2.6 0 0 0 5 0z"/>',
  set: '<path d="M4 6c2.5 5 13.5 5 16 0"/><circle cx="12" cy="13" r="2.2"/><circle cx="6.5" cy="17" r="1.3"/><circle cx="17.5" cy="17" r="1.3"/>', gift: IC.gift, gem: IC.gem,
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', chev: '<path d="M15 5l-7 7 7 7"/>', wa: IC.wa
};
var ci = function (k) { return '<svg class="sb-i" viewBox="0 0 24 24" aria-hidden="true">' + (CI[k] || CI.gem) + '</svg>' };
var catIc = function (c) { c = String(c); return /طقم|أطقم|اطقم|set/i.test(c) ? 'set' : /خات|خوات|ring/i.test(c) ? 'ring' : /سوار|أساور|اساور|أسور|bangle|bracelet/i.test(c) ? 'bangle' : /قرط|أقراط|اقراط|حلق|ear/i.test(c) ? 'ear' : /سنسال|سلاس|سلسل|قلاد|عقد|chain|neck/i.test(c) ? 'chain' : /هدي|هدايا|gift/i.test(c) ? 'gift' : 'gem' };
var isSet = function (c) { return /طقم|أطقم|اطقم|set/i.test(String(c)) };
var fmt0 = function (n) { return Math.round(n).toLocaleString('en-US') };
var CSS3 = '.sb-mz2{position:fixed;inset:0;z-index:450;overflow-y:auto;overscroll-behavior:contain;background:var(--sb-mzbg,#f1e6d4);color:var(--ink,#2b2117);font-family:inherit;animation:sbmz .25s ease;--g1:var(--sb-acc,var(--gold,#b8893d));--g2:var(--gold2,#a47a1e);--ln:var(--line,#e5d6bd);--cd:var(--card,#fbf6ee);--b2:var(--bg2,#efe3cf);--mt:var(--mut,#8a7d6c)}@keyframes sbmz{from{opacity:0;transform:translateY(14px)}}'
  + '.sb-mz2 *,.mzfoot *{box-sizing:border-box}.sb-mz2 button,.mzfoot button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none}.sb-mz2 .sb-i,.mzfoot .sb-i{width:1em;height:1em}.mzfoot{font-family:inherit;color:var(--ink,#2b2117);--g1:var(--sb-acc,var(--gold,#b8893d));--ln:var(--line,#e5d6bd);--mt:var(--mut,#8a7d6c)}'
  + '.mzin{max-width:480px;margin:0 auto;padding:14px 18px 230px;position:relative}.mzhd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;min-height:70px}.mzhd>:first-child{justify-self:start}'
  + '.mzx{width:40px;height:40px;border-radius:50%;background:var(--cd)!important;box-shadow:0 2px 8px #0002;display:grid;place-items:center;font-size:20px}.mzx .sb-i{stroke-width:2.2}html[lang=en] .mzx .sb-i,[dir=ltr] .mzx .sb-i{transform:scaleX(-1)}'
  + '.mzlogo{width:64px;height:64px;border-radius:50%;border:1px solid var(--g1);background:#fff;object-fit:cover}.mzlb{text-align:center;font-weight:800;font-size:15px;margin-top:4px}'
  + '.mzsteps{display:flex;justify-content:center;gap:8px;margin:8px 0 6px}.mzsteps i{width:34px;height:3px;border-radius:2px;background:var(--ln)}.mzsteps i.on{background:var(--g1)}'
  + '.mzt{text-align:center;font-size:30px;font-weight:800;color:var(--g1);line-height:1.5;margin:0}.mzs{text-align:center;font-size:14px;font-weight:600;color:var(--mt);margin:2px 0 14px}'
  + '.mzo{width:100%;display:flex!important;align-items:center;gap:12px;min-height:56px;padding:0 16px!important;margin-bottom:10px;border-radius:16px;background:var(--cd)!important;border:1px solid var(--ln)!important;font-weight:800!important;font-size:17px!important;text-align:start}'
  + '.mzo .mzrd{width:24px;height:24px;border-radius:50%;border:1.6px solid var(--mt);flex:none;display:grid;place-items:center}.mzo.on .mzrd{border-color:var(--g1)}.mzo.on .mzrd:after{content:"";width:12px;height:12px;border-radius:50%;background:var(--g1)}'
  + '.mzam{direction:ltr;unicode-bidi:isolate}'
  + '.mzamt{display:flex;align-items:center;gap:10px;margin:-2px 0 10px}.mzamt label{font-weight:800;font-size:15px;flex:none}.mzamt input{flex:1;min-width:0;height:46px;border-radius:14px;border:1.3px solid var(--ln);background:var(--cd);font:800 18px inherit;font-family:inherit;color:inherit;padding:0 14px;direction:ltr;text-align:right;outline-color:var(--g1)}'
  + '.mzcpk{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:12px;font-weight:800;font-size:15px}.mzcp{display:flex!important;align-items:center;gap:4px}.mzcp .mzic{width:34px;height:34px;border-radius:50%;border:1.3px solid var(--g1);display:grid;place-items:center;color:var(--g1);font-size:20px}.mzcp .mzbx{width:18px;height:18px;border-radius:4px;border:1.5px solid var(--mt);display:grid;place-items:center;font-size:12px;color:#fff}.mzcp.on .mzbx{background:var(--g1);border-color:var(--g1)}'
  + '.mzrow{display:flex;align-items:center;gap:10px;padding:8px 10px;margin-bottom:8px;border-radius:16px;background:var(--cd);border:1px solid var(--ln)}.mzrow .mzpc{flex:none;width:58px;display:flex;flex-direction:column;align-items:center;font-weight:800;font-size:14px;color:var(--g2);gap:2px;text-align:center}.mzrow .mzpc small{font-size:10px;color:var(--mt);font-weight:600}.mzrow .mzpc .mzic{width:34px;height:34px;border-radius:50%;border:1.3px solid var(--g1);display:grid;place-items:center;font-size:18px;color:var(--g1)}'
  + '.mz3{flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.mztb{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:var(--b2)!important;border:2px solid transparent!important;transition:.2s}.mztb img,.mztb .sb-ph{width:100%;height:100%;object-fit:cover;font-size:22px;display:block}.mztb.on{border-color:var(--g1)!important}'
  + '.mztb .mzck{position:absolute;top:4px;right:4px;width:18px;height:18px;border-radius:50%;background:#fff;color:var(--g2);display:none;place-items:center;font-size:12px}.mztb.on .mzck{display:grid}.mztb .mzpr{position:absolute;left:0;right:0;bottom:0;font-weight:700;font-size:10px;color:#fff;background:#0008;direction:ltr;text-align:center}'
  + '.mztot{display:flex;justify-content:space-between;align-items:flex-end;margin:12px 4px 4px}.mztot span{display:block;font-size:12px;color:var(--mt);font-weight:700}.mztot b{font-size:24px;font-weight:800;direction:ltr;display:block}.mztot.bad b,.mztot.bad span{color:#c0392b}'
  + '.mzbar{height:4px;border-radius:2px;background:var(--ln);margin:0 4px 14px;overflow:hidden}.mzbar i{display:block;height:100%;background:var(--g1);transition:width .3s}.mzbar.bad i{background:#c0392b}'
  + '.mzrs{display:flex!important;align-items:center;gap:12px;width:100%;padding:10px 14px!important;margin:4px 0 10px;border-radius:16px;background:var(--cd)!important;border:1px solid var(--ln)!important;text-align:start;box-shadow:0 4px 12px #6e502814}.mzrs img,.mzrs .sb-ph{width:80px;height:60px;border-radius:10px;object-fit:cover;flex:none;font-size:24px}.mzrs div{flex:1}.mzrs b{display:block;font-size:18px;font-weight:800}.mzrs small{font-size:12px;color:var(--mt);font-weight:600}.mzrs>.sb-i{font-size:20px;color:var(--mt)}'
  + '.mznote{padding:12px 16px;border-radius:16px;border:1px solid var(--ln);font-size:12px;color:var(--mt);font-weight:600;line-height:1.7}.mznote b{display:block;color:var(--ink,#2b2117);font-size:13px}'
  + '.mztabs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:12px 2px 6px;margin:0 -2px}.mztabs::-webkit-scrollbar{display:none}.mztab{position:relative;flex:none;display:flex!important;align-items:center;gap:6px;height:44px;padding:0 14px!important;border-radius:14px;background:var(--cd)!important;border:1.3px solid var(--ln)!important;font-weight:800!important;font-size:14px!important}.mztab .sb-i{font-size:20px;color:var(--g1)}.mztab.on{border-color:var(--g1)!important;background:var(--b2)!important;box-shadow:0 0 0 1px var(--g1)}.mztab em{position:absolute;top:-8px;inset-inline-end:-6px;min-width:18px;height:18px;border-radius:9px;background:var(--g1);color:#fff;font-weight:800;font-size:11px;line-height:18px;font-style:normal;text-align:center}'
  + '.mzhint{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;color:var(--mt);font-weight:700;margin:6px 0 10px}.mzhint button{height:30px;padding:0 12px!important;border-radius:15px;border:1px solid var(--ln)!important;font-size:12px!important;font-weight:800!important;flex:none}.mzh3{font-size:20px;font-weight:800;margin:6px 0 10px}'
  + '.mzg2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mzc2{position:relative;display:flex!important;flex-direction:column;border-radius:16px;padding:8px!important;background:var(--cd)!important;border:1.5px solid var(--ln)!important;text-align:start;transition:.2s;min-width:0}.mzc2.on{border-color:var(--g1)!important;box-shadow:0 0 0 1px var(--g1)}'
  + '.mzc2>img,.mzc2>.sb-ph{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;display:block}.mzc2 .mzck{position:absolute;top:14px;right:14px;width:24px;height:24px;border-radius:50%;background:#fff;color:var(--g2);display:grid;place-items:center;font-size:14px;border:1.5px solid var(--g2)}.mzc2:not(.on) .mzck{display:none}'
  + '.mzc2 h4{font-size:15px;font-weight:800;margin:9px 2px 4px;display:flex;justify-content:space-between;align-items:flex-start;gap:4px;line-height:1.45;min-height:calc(2em*1.45)}.mzc2 h4>span:first-child{flex:1;min-width:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
  + '.mzwb{font-weight:800;font-size:10px;background:#e8d3a6;color:#3b2e20;border-radius:8px;padding:0 6px;direction:ltr;flex:none;margin-top:2px;line-height:1.7}.mzm{display:grid;grid-template-columns:1fr 1fr;font-size:11px;color:var(--mt);font-weight:600;padding:0 2px;margin-top:auto;align-items:end}.mzm b{display:block;color:var(--ink,#2b2117);font-size:13px;margin-top:2px}.mzm>div:last-child{text-align:end}'
  + '.mzob{display:flex!important;align-items:center;justify-content:center;gap:8px;width:100%;height:48px;margin-top:12px;border-radius:24px;border:1.5px solid var(--g1)!important;font-weight:800!important;font-size:15px!important;background:var(--cd)!important}'
  + '.mzempty{grid-column:1/-1;min-height:160px;border-radius:18px;background:var(--cd);display:grid;place-items:center;color:var(--mt);font-weight:700;padding:20px;text-align:center}'
  + '.mzfoot{position:fixed;left:0;right:0;bottom:0;z-index:451;background:linear-gradient(180deg,transparent,var(--sb-mzbg,#f1e6d4) 22%);padding:22px 18px calc(10px + env(safe-area-inset-bottom))}.mzfoot .mzfi{max-width:444px;margin:0 auto}'
  + '.mzgo{display:flex!important;align-items:center;justify-content:center;gap:8px;width:100%;height:54px;border-radius:27px;background:linear-gradient(100deg,#b8893d,#d8b878 55%,#b8893d)!important;color:#fff!important;font-weight:800!important;font-size:18px!important;box-shadow:0 5px 14px #a8803f40}.mzgo[disabled]{filter:grayscale(.6);opacity:.6}.mzgo .sb-i{font-size:20px}'
  + '.mzskip{display:block!important;margin:12px auto 0;font-weight:800!important;font-size:17px!important}'
  + '.mzcard{background:var(--cd);border-radius:22px;border:1px solid var(--ln);padding:16px;box-shadow:0 8px 22px #6e502814}.mzch{display:flex;align-items:center;gap:12px;margin-bottom:12px}.mzch img{width:56px;height:56px;border-radius:50%;border:1px solid var(--g1);background:#fff;object-fit:cover}.mzch h3{font-size:22px;font-weight:800;margin:0}.mzch small{color:var(--mt);font-weight:700}'
  + '.mzmi{display:flex;align-items:center;gap:10px;padding:8px 10px;margin-bottom:8px;border-radius:14px;border:1.5px solid var(--g1)}.mzmi img,.mzmi .sb-ph{width:50px;height:50px;border-radius:10px;object-fit:cover;font-size:22px;flex:none}.mzmi div{flex:1;min-width:0}.mzmi b{font-size:16px;font-weight:800}.mzmi small{display:block;font-size:11px;color:var(--mt);font-weight:700}.mzmi .mzp{font-size:17px;font-weight:800;direction:ltr}'
  + '.mzsum{display:grid;grid-template-columns:1fr auto;gap:4px 10px;margin-top:12px;font-weight:800;font-size:14px}.mzsum b{direction:ltr;text-align:end}.mzdisc{font-size:11px;color:var(--mt);font-weight:600;margin-top:10px}.mzcn{text-align:center;font-size:12px;color:var(--mt);font-weight:600;margin-top:8px}';
(function () { var st = document.createElement('style'); st.id = 'sb-css-mz2'; st.textContent = CSS3; document.head.appendChild(st) })();

function mahrOpen(b, sec) {
  var IT = (b.items || []).map(function (it, i) { return { i: i, it: it, c: mzCat(it), p: mzPrice(b, it) } });
  var cats = []; IT.forEach(function (x) { if (cats.indexOf(x.c) < 0) cats.push(x.c) });
  var setC = cats.filter(isSet)[0] || null, base = cats.filter(function (c) { return c !== setC });
  var B = mzBudgets(b), R = B.map(function (v, k) { return [k ? B[k - 1] : 0, v] });
  var st = { step: 1, b: -1, amount: 0, cats: [], sel: {}, tab: '', more: false };
  var lg = document.querySelector('header .logo, header img, img.logo, .logo img'), logo = lg ? (lg.currentSrc || lg.src) : '';
  var o = document.createElement('div'); o.className = 'sb-mz2'; o.setAttribute('role', 'dialog'); if (b.accent) o.style.setProperty('--sb-acc', b.accent);
  try { var bgc = getComputedStyle(document.body).backgroundColor; if (bgc && !/rgba?\(0, 0, 0, 0\)|transparent/.test(bgc)) o.style.setProperty('--sb-mzbg', bgc) } catch (x) {}
  var foot = document.createElement('div'); foot.className = 'mzfoot'; if (b.accent) foot.style.setProperty('--sb-acc', b.accent); foot.style.setProperty('--sb-mzbg', o.style.getPropertyValue('--sb-mzbg') || '');
  document.body.appendChild(o); document.body.appendChild(foot); var ov = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
  var close = function () { o.remove(); foot.remove(); document.documentElement.style.overflow = ov; removeEventListener('keydown', key) };
  var key = function (e) { if (e.key === 'Escape') close() }; addEventListener('keydown', key);
  var byI = function (i) { return IT[i] }, inCat = function (c) { return IT.filter(function (x) { return x.c === c }) };
  var selIn = function (c) { return IT.filter(function (x) { return x.c === c && st.sel[x.i] }) };
  var total = function () { return IT.reduce(function (s, x) { return s + (st.sel[x.i] ? x.p : 0) }, 0) };
  var bmax = function () { return st.b === 'o' ? st.amount : st.b >= 0 ? R[st.b][1] : 0 };
  var active = function () { return st.b === 'o' ? st.cats.slice() : base.slice() };
  var rangeTxt = function (r) { return r[0] ? '<span class="mzam">' + fmt0(r[0]) + ' - ' + fmt0(r[1]) + ' ₪</span>' : y2('upTo') + ' <span class="mzam">' + fmt0(r[1]) + ' ₪</span>' };
  var budgetTxt = function () { return st.b === 'o' ? (st.amount ? fmt0(st.amount) + ' ₪' : '—') : st.b >= 0 ? (R[st.b][0] ? fmt0(R[st.b][0]) + ' - ' : y2('upTo') + ' ') + fmt0(R[st.b][1]) + ' ₪' : '—' };
  /* اقتراح قطعة لكل صنف ضمن الميزانية: نصيب كل صنف من الميزانية، والأقرب إليه دون تجاوز المتبقي */
  function suggest() {
    IT.forEach(function (x) { if (x.c !== setC) delete st.sel[x.i] });
    var mx = bmax(), A = active(); if (!mx || !A.length) return; var left = mx - IT.reduce(function (s, x) { return s + (st.sel[x.i] && x.c === setC ? x.p : 0) }, 0);
    A.forEach(function (c, k) { var share = left / (A.length - k), L = inCat(c).filter(function (x) { return x.p > 0 && x.p <= left }); if (!L.length) return;
      L.sort(function (a, b2) { return Math.abs(a.p - share) - Math.abs(b2.p - share) }); var pk = L[0]; st.sel[pk.i] = 1; left -= pk.p });
  }
  var head = function (t, s) { return '<h2 class="mzt">' + y2(t) + '</h2><p class="mzs">' + y2(s) + '</p>' };
  var thumb = function (x, cls) { return '<button type="button" class="mztb ' + (st.sel[x.i] ? 'on' : '') + '" data-pick="' + x.i + '">' + img(x.it.img) + '<span class="mzck">' + ci('check') + '</span><span class="mzpr">' + (x.p ? fmt0(x.p) : '—') + '</span></button>' };
  var rows = function () { var mx = bmax(); return active().map(function (c) { var L = inCat(c).slice().sort(function (a, b2) { return (mx ? Math.abs(a.p - mx / Math.max(1, active().length)) : a.p) - (mx ? Math.abs(b2.p - mx / Math.max(1, active().length)) : b2.p) }).slice(0, 3);
      selIn(c).forEach(function (s, k) { if (L.indexOf(s) < 0) L[Math.max(0, 2 - k)] = s });
      return '<div class="mzrow"><div class="mzpc"><span class="mzic">' + ci(catIc(c)) + '</span>' + esc(c) + '<small>' + y2('options') + '</small></div><div class="mz3">' + L.map(function (x) { return thumb(x) }).join('') + '</div></div>' }).join('') };
  var totBlock = function () { var t = total(), mx = bmax(), bad = mx && t > mx; return '<div class="mztot' + (bad ? ' bad' : '') + '"><div><span>' + y2('budget') + '</span><b>' + (mx ? fmt0(mx) + ' ₪' : '—') + '</b></div><div style="text-align:end"><span>' + y2('goldTotal') + '</span><b>' + fmt0(t) + ' ₪</b></div></div><div class="mzbar' + (bad ? ' bad' : '') + '"><i style="width:' + (mx ? Math.min(100, t / mx * 100) : 0) + '%"></i></div>' };
  var ready = function () { if (!setC) return ''; var s = inCat(setC)[0], im = b.img || (s && s.it.img); return '<button type="button" class="mzrs" data-go="3">' + img(im) + '<div><b>' + y2('readyT') + '</b><small>' + y2('readyS') + '</small></div>' + ci('chev') + '</button>' };
  var card2 = function (x) { return '<button type="button" class="mzc2 ' + (st.sel[x.i] ? 'on' : '') + '" data-pick="' + x.i + '">' + img(x.it.img) + '<span class="mzck">' + ci('check') + '</span><h4><span>' + esc(tx(x.it.name)) + '</span>' + (num(x.it.weight) ? '<span class="mzwb">' + num(x.it.weight) + 'G</span>' : '') + '</h4><div class="mzm"><div>' + y2('karatGold') + '<b>' + (num(x.it.karat) || '—') + '</b></div><div>' + y2('priceS') + '<b>' + (x.p ? fmt0(x.p) : '—') + '</b></div></div></button>' };
  function step1() {
    var h = head('budgetQ', 'budgetS');
    R.forEach(function (r, k) { h += '<button type="button" class="mzo ' + (st.b === k ? 'on' : '') + '" data-b="' + k + '"><span class="mzrd"></span>' + rangeTxt(r) + '</button>'; if (st.b === k) h += rows() + totBlock() });
    h += '<button type="button" class="mzo ' + (st.b === 'o' ? 'on' : '') + '" data-b="o"><span class="mzrd"></span><span>' + y2('other') + '</span></button>';
    if (st.b === 'o') { h += '<div class="mzamt"><label for="mzam">' + y2('addVal') + '</label><input id="mzam" inputmode="numeric" value="' + (st.amount || '') + '"></div><div class="mzcpk"><span>' + y2('pickCat') + '</span>' + base.map(function (c) { return '<button type="button" class="mzcp ' + (st.cats.indexOf(c) > -1 ? 'on' : '') + '" data-cp="' + esc(c) + '" aria-label="' + esc(c) + '" title="' + esc(c) + '"><span class="mzbx">' + (st.cats.indexOf(c) > -1 ? ci('check') : '') + '</span><span class="mzic">' + ci(catIc(c)) + '</span></button>' }).join('') + '</div>';
      if (st.cats.length) h += rows(); if (st.amount) h += totBlock() }
    return h + ready() + '<div class="mznote"><b>' + y2('noteT') + '</b>' + y2('noteS') + '</div>';
  }
  function step2() {
    var cs = active().concat(setC && selIn(setC).length ? [setC] : []); if (!cs.length) cs = base.slice();
    if (!st.tab || cs.indexOf(st.tab) < 0) st.tab = cs.filter(function (c) { return selIn(c).length })[0] || cs[0];
    var ch = selIn(st.tab), others = inCat(st.tab).filter(function (x) { return !st.sel[x.i] });
    var h = head('selT', 'selS') + '<div class="mztabs">' + cs.map(function (c) { var n = selIn(c).length; return '<button type="button" class="mztab ' + (c === st.tab ? 'on' : '') + '" data-tab="' + esc(c) + '">' + ci(catIc(c)) + esc(c) + (n ? '<em>' + n + '</em>' : '') + '</button>' }).join('') + '</div>'
      + '<div class="mzhint"><span>' + y2('selHint') + '</span><button type="button" data-go="1">' + y2('editBudget') + '</button></div><h3 class="mzh3">' + esc(st.tab || '') + ' ' + y2('chosen') + '</h3><div class="mzg2">' + (ch.length ? ch.map(card2).join('') : '<div class="mzempty">' + y2('empty') + '</div>') + (st.more ? others.map(card2).join('') : '') + '</div>';
    if (others.length) h += '<button type="button" class="mzob" data-more>' + (st.more ? y2('lessOpts') : y2('moreOpts')) + '</button>';
    return h;
  }
  function step3() { return head('setsT', 'setsS') + '<div class="mzg2">' + inCat(setC).map(card2).join('') + '</div>' }
  function step4() {
    var L1 = IT.filter(function (x) { return st.sel[x.i] });
    return head('cardT', 'cardS') + '<div class="mzcard"><div class="mzch">' + (logo ? '<img src="' + esc(logo) + '" alt="">' : '') + '<div><h3>' + y2('myPicks') + '</h3><small>' + esc(brandName()) + '</small></div></div>'
      + (L1.length ? L1.map(function (x) { return '<div class="mzmi">' + img(x.it.img) + '<div><b>' + esc(tx(x.it.name)) + '</b> ' + (num(x.it.weight) ? '<span class="mzwb">' + num(x.it.weight) + 'G</span>' : '') + '<small>' + y2('karatGold') + ' ' + (num(x.it.karat) || '—') + '</small></div><span class="mzp">' + (x.p ? fmt0(x.p) + ' ₪' : '—') + '</span></div>' }).join('') : '<div class="mzempty">' + y2('empty') + '</div>')
      + '<div class="mzsum"><span>' + y2('budgetSel') + '</span><b>' + budgetTxt() + '</b><span>' + y2('finalTotal') + '</span><b>' + fmt0(total()) + ' ₪</b></div><div class="mzdisc">' + y2('disc') + '</div></div><p class="mzcn">' + y2('cardNote') + '</p>';
  }
  function draw() {
    var s = st.step;
    o.innerHTML = '<div class="mzin"><div class="mzhd"><button type="button" class="mzx" data-back aria-label="' + y2('back') + '">' + ci('arrow') + '</button>' + (logo ? '<img class="mzlogo" src="' + esc(logo) + '" alt="">' : '<span></span>') + '<span></span></div><div class="mzlb">' + esc(tx(b.title) || (L() === 'en' ? 'Build Your Mahr' : 'جهّزي مهرك')) + '</div><div class="mzsteps">' + [1, 2, 3, 4].map(function (k) { return '<i class="' + (k <= s ? 'on' : '') + '"></i>' }).join('') + '</div><div id="mzstep">' + [0, step1, step2, step3, step4][s]() + '</div></div>';
    if (s === 2 || s === 3) { var c = s === 3 ? setC : st.tab, cs = selIn(c).reduce(function (a, x) { return a + x.p }, 0), t = total(), mx = bmax(), bad = mx && t > mx;
      foot.innerHTML = '<div class="mzfi"><div class="mztot' + (bad ? ' bad' : '') + '"><div><span>' + y2('catPrice') + '</span><b>' + fmt0(cs) + ' ₪</b></div><div style="text-align:end"><span>' + y2('goldTotal') + '</span><b>' + fmt0(t) + ' ₪</b></div></div><div class="mzbar' + (bad ? ' bad' : '') + '"><i style="width:' + (mx ? Math.min(100, t / mx * 100) : 0) + '%"></i></div><button type="button" class="mzgo" data-next>' + y2('next') + '</button></div>' }
    else if (s === 4) foot.innerHTML = '<div class="mzfi"><button type="button" class="mzgo" data-send>' + ci('wa') + '<span>' + y2('shareWa') + '</span></button><button type="button" class="mzskip" data-save>' + y2('saveImg') + '</button></div>';
    else foot.innerHTML = '<div class="mzfi"><button type="button" class="mzgo" data-next ' + (st.b === -1 ? 'disabled' : '') + '>' + y2('next') + '</button><button type="button" class="mzskip" data-next data-skip>' + y2('skip') + '</button></div>';
    var tb = o.querySelector('.mztab.on'); if (tb) try { tb.scrollIntoView({ inline: 'center', block: 'nearest' }) } catch (x) {}
  }
  var go = function (n) { if (n === 3 && !setC) n = 4; if (n === 3 && st.step === 4) n = 2; st.step = Math.max(1, Math.min(4, n)); st.more = false; draw(); o.scrollTop = 0 };
  var picked = function () { return IT.filter(function (x) { return st.sel[x.i] }).map(function (x) { return { it: x.it, i: x.i, p: x.p } }) };
  o.addEventListener('click', function (e) {
    var el = e.target.closest('[data-back],[data-b],[data-pick],[data-go],[data-tab],[data-more],[data-cp]'); if (!el) return;
    if (el.hasAttribute('data-back')) return st.step > 1 ? go(st.step === 4 && !setC ? 2 : st.step - 1) : close();
    if (el.dataset.b != null) { var v = el.dataset.b === 'o' ? 'o' : +el.dataset.b; if (st.b !== v) { st.b = v; suggest() } return draw() }
    if (el.dataset.go) return go(+el.dataset.go);
    if (el.dataset.tab != null) { st.tab = el.dataset.tab; st.more = false; return draw() }
    if (el.hasAttribute('data-more')) { st.more = !st.more; return draw() }
    if (el.dataset.cp != null) { var c = el.dataset.cp, k = st.cats.indexOf(c); if (k > -1) { st.cats.splice(k, 1); selIn(c).forEach(function (x) { delete st.sel[x.i] }) } else st.cats.push(c); suggest(); return draw() }
    if (el.dataset.pick != null) { var x = byI(+el.dataset.pick); if (!x) return; var sc = o.scrollTop;
      if (st.step === 1) { selIn(x.c).forEach(function (y) { delete st.sel[y.i] }); st.sel[x.i] = 1 } else if (st.sel[x.i]) delete st.sel[x.i]; else { st.sel[x.i] = 1; if (bmax() && total() > bmax()) toast(y2('over')) }
      draw(); o.scrollTop = sc }
  });
  o.addEventListener('input', function (e) { if (e.target.id !== 'mzam') return; var v = +e.target.value.replace(/[^\d]/g, ''); e.target.value = v || ''; clearTimeout(st.tm);
    st.tm = setTimeout(function () { st.amount = v; suggest(); var pos = e.target.selectionStart; draw(); var n = o.querySelector('#mzam'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos) } catch (x) {} } }, 500) });
  foot.addEventListener('click', function (e) {
    if (e.target.closest('[data-next]')) { if (st.step === 1 && st.b === -1 && !e.target.closest('[data-skip]')) return toast(y2('noBudget')); return go(st.step + 1) }
    if (e.target.closest('[data-send]')) return mahrCard(b, picked(), bmax(), false);
    if (e.target.closest('[data-save]')) return mahrCard(b, picked(), bmax(), true);
  });
  draw();
}

function mahrCard(b, P1, budget, save) {
  var W = 1080, rowH = 150, H = 330 + Math.max(1, P1.length) * rowH + 300, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  var x = cv.getContext('2d'), cs = getComputedStyle(document.documentElement), font = getComputedStyle(document.body).fontFamily || 'Cairo,sans-serif';
  var acc = (b.accent || cs.getPropertyValue('--gold') || '#a47a1e').trim(), acc2 = (cs.getPropertyValue('--gold2') || acc).trim(), ink = (cs.getPropertyValue('--ink') || '#2b2117').trim(), mut = (cs.getPropertyValue('--mut') || '#8a7d6c').trim();
  var rtl = L() !== 'en', R0 = rtl ? W - 60 : 60, L0 = rtl ? 60 : W - 60, t = P1.reduce(function (s, y) { return s + y.p }, 0);
  var rr = function (X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath() };
  var txt = function (s, X, Y, f, c, al) { x.font = f + ' ' + font; x.fillStyle = c; x.textAlign = al; x.fillText(s, X, Y) };
  var load = function (src) { return new Promise(function (res) { if (!src) return res(null); var im = new Image(); im.onload = function () { res(im) }; im.onerror = function () { res(null) }; im.src = src }) };
  return Promise.all(P1.map(function (y) { return load(y.it.img) })).then(function (ims) {
    var paint = function (withImg) {
      x.direction = rtl ? 'rtl' : 'ltr'; x.clearRect(0, 0, W, H);
      x.fillStyle = (cs.getPropertyValue('--sand') || '#f7ebdf').trim() || '#f7ebdf'; x.fillRect(0, 0, W, H);
      x.save(); rr(30, 30, W - 60, H - 60, 44); x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,.08)'; x.shadowBlur = 30; x.fill(); x.restore();
      x.save(); rr(30, 30, W - 60, 250, 44); x.clip(); var g = x.createLinearGradient(0, 0, W, 250); g.addColorStop(0, acc); g.addColorStop(1, acc2); x.fillStyle = g; x.fillRect(30, 30, W - 60, 250); x.restore();
      txt(brandName(), W / 2, 125, '800 54px', '#fff', 'center');
      txt(mz('card'), W / 2, 190, '700 36px', 'rgba(255,255,255,.92)', 'center');
      txt(new Date().toLocaleDateString(rtl ? 'ar-EG' : 'en-GB'), W / 2, 240, '500 28px', 'rgba(255,255,255,.8)', 'center');
      var Y = 310;
      if (!P1.length) txt(mz('empty'), W / 2, Y + 80, '600 34px', mut, 'center');
      P1.forEach(function (y, j) {
        var top = Y + j * rowH, th = 110, tx0 = rtl ? W - 70 - th : 70;
        x.save(); rr(tx0, top + 20, th, th, 22); x.clip(); x.fillStyle = '#f3ece2'; x.fillRect(tx0, top + 20, th, th);
        var im = withImg && ims[j]; if (im) { var s = Math.max(th / im.width, th / im.height), w = im.width * s, h = im.height * s; x.drawImage(im, tx0 + (th - w) / 2, top + 20 + (th - h) / 2, w, h) }
        x.restore();
        var nx = rtl ? tx0 - 26 : tx0 + th + 26;
        txt(tx(y.it.name), nx, top + 70, '800 38px', ink, rtl ? 'right' : 'left');
        txt([mzCat(y.it), mzMeta(y.it)].filter(Boolean).join(' · '), nx, top + 115, '500 28px', mut, rtl ? 'right' : 'left');
        txt(y.p ? money(y.p) : mz('onReq'), L0 + (rtl ? 10 : -10), top + 92, '800 36px', acc, rtl ? 'left' : 'right');
        if (j < P1.length - 1) { x.fillStyle = '#efe6d8'; x.fillRect(80, top + rowH - 1, W - 160, 2) }
      });
      var fy = Y + Math.max(1, P1.length) * rowH + 20;
      x.save(); rr(70, fy, W - 140, 170, 30); x.fillStyle = '#faf5ec'; x.fill(); x.restore();
      var cols = [[mz('budget'), money(budget), ink], [mz('total'), money(t), acc], [budget && t > budget ? mz('over') : mz('left'), money(Math.abs(budget - t)), budget && t > budget ? '#c0392b' : ink]];
      if (rtl) cols.reverse();
      cols.forEach(function (c, j) { var cx = 70 + (W - 140) / 6 * (j * 2 + 1); txt(c[0], cx, fy + 65, '600 28px', mut, 'center'); txt(c[1], cx, fy + 125, '800 ' + (j === 1 ? 44 : 38) + 'px', c[2], 'center') });
      txt(mz('disc'), W / 2, fy + 230, '500 26px', mut, 'center');
    };
    paint(true);
    return new Promise(function (res) { try { cv.toBlob(res, 'image/png') } catch (e) { paint(false); cv.toBlob(res, 'image/png') } });
  }).then(function (blob) {
    if (!blob) return;
    var lines = [mz('msg') + ' ' + brandName(), ''];
    P1.forEach(function (y) { lines.push('• ' + tx(y.it.name) + (mzMeta(y.it) ? ' (' + mzMeta(y.it) + ')' : '') + ' — ' + (y.p ? money(y.p) : mz('onReq'))) });
    lines.push('', mz('budget') + ': ' + money(budget), mz('total') + ': ' + money(t));
    var page = location.protocol.indexOf('http') === 0 ? location.href.split('#')[0] : ''; if (page) lines.push(page);
    var text = lines.join('\n'), file = new File([blob], 'mahr-card.png', { type: 'image/png' });
    var phone = matchMedia('(pointer:coarse)').matches;
    if (!save && phone && navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], text: text }).catch(function () {}); return }
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'mahr-card.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href) }, 4000);
    if (save) return toast(mz('saved'));
    var n = waNum2(b); if (n) window.open('https://wa.me/' + n + '?text=' + encodeURIComponent(text), '_blank');
    toast(mz('sentD'));
  });
}
R.mahr = function (b) {
  var cov = b.img || ((b.items || []).filter(function (x) { return x.img })[0] || {}).img, t = tx(b.title) || (L() === 'en' ? 'Build Your Mahr' : 'جهّزي مهرك'), s = tx(b.sub);
  var hh = num(b.h), ww = num(b.w), sty = (hh > 0 ? 'min-height:' + Math.max(120, Math.min(560, hh)) + 'px;height:' + Math.max(120, Math.min(560, hh)) + 'px;' : '') + (ww > 0 && ww < 100 ? 'width:' + Math.max(40, ww) + '%;margin-left:auto;margin-right:auto;' : '');
  return '<div class="sb-mzp sb-card" data-mzo role="button" tabindex="0"' + (sty ? ' style="' + sty + '"' : '') + '>' + (cov ? '<img class="sb-mzpi" src="' + esc(cov) + '" alt="" loading="lazy" decoding="async">' : '') + '<div class="sb-mzpt"><b>' + esc(t) + '</b>' + (s ? '<small>' + esc(s) + '</small>' : '') + '<span class="sb-cta"><span>' + esc(tx(b.btn) || mz('start')) + '</span>' + ic('chev') + '</span></div></div>';
};

/* نافذة الصور */
function lightbox(b, i) {
  var it = b.items[i]; if (!it) return;
  var o = document.createElement('div'); o.className = 'sb-lb';
  var cap = tx(it.caption), wa = on(b, 'wa') && waNum(b) ? waHref(b, u('ask') + ' ' + (cap || (tx(b.title) + ' ' + (i + 1))) + (it.img ? '\n' + abs(it.img) : '')) : '';
  o.innerHTML = '<div class="sb-lbin"><button type="button" class="sb-x" aria-label="' + u('close') + '">' + ic('x') + '</button>' + img(it.img) + (cap ? '<p>' + esc(cap) + '</p>' : '') +
    '<div class="sb-lbact">' + (wa ? '<a class="sb-wa" target="_blank" rel="noopener" href="' + esc(wa) + '">' + ic('wa') + '<span>' + u('order') + '</span></a>' : '') + (on(b, 'share') ? '<button type="button" class="sb-mini" data-s>' + ic('share') + '</button>' : '') + '</div></div>';
  o.onclick = function (e) { if (e.target === o || e.target.closest('.sb-x')) o.remove(); else if (e.target.closest('[data-s]')) shareLink(cap || tx(b.title), abs(it.img)) };
  document.body.appendChild(o);
}

/* حالة اللمس: السكون أولاً، وتنشط البطاقة عند اقتراب الإصبع وتعود عند الابتعاد */
function touchCalm(root) {
  var act = null, set = function (el) { if (act && act !== el) act.classList.remove('sb-act'); act = el; if (el) el.classList.add('sb-act') };
  root.addEventListener('pointerdown', function (e) { set(e.target.closest('.sb-card')) }, { passive: true });
  root.addEventListener('pointerover', function (e) { if (e.pointerType === 'mouse') set(e.target.closest('.sb-card')) });
  root.addEventListener('pointerleave', function () { set(null) });
  ['pointerup', 'pointercancel'].forEach(function (t) { root.addEventListener(t, function (e) { if (e.pointerType !== 'mouse') setTimeout(function () { set(null) }, 350) }, { passive: true }) });
  document.addEventListener('pointerdown', function (e) { if (!root.contains(e.target)) set(null) }, { passive: true });
}

function q(sel) {
  if (sel.slice(-5) === '@prev') { var e = document.querySelector(sel.slice(0, -5)); return e && e.previousElementSibling }
  return document.querySelector(sel);
}
var nodes = [];
function render() {
  nodes.forEach(function (n) { n.remove() }); nodes = [];
  Object.keys(NATIVE).forEach(function (k) { NATIVE[k].forEach(function (s) { var e = q(s); if (e) e.classList.toggle('sb-hidden', HIDE.indexOf(k) > -1) }) });
  var groups = {};
  LIST.forEach(function (b) { (groups[b.pos || 'end'] = groups[b.pos || 'end'] || []).push(b) });
  Object.keys(groups).forEach(function (pos) {
    var ms = MOUNTS[pos] || '', before = ms.charAt(0) === '^'; if (before) ms = ms.slice(1);
    var anchor = ms ? q(ms) : null, after = before ? null : anchor;
    if (after) { var nx = after.nextElementSibling; while (nx && /(^|\s)\w*dots(\s|$)/.test(nx.className || '')) { after = nx; nx = after.nextElementSibling } }
    if (!anchor) { anchor = document.querySelector('footer') || null }
    groups[pos].forEach(function (b) {
      var R1 = R[b.type]; if (!R1) return;
      var sec = document.createElement('section'); sec.className = 'sb-sec sb-' + b.type; sec.id = 'sb-' + b.id;
      if (b.accent) sec.style.setProperty('--sb-acc', b.accent);
      sec.innerHTML = R1(b);
      sec.addEventListener('click', function (e) {
        if (e.target.closest('[data-mzo]')) return mahrOpen(b, sec);
        var s = e.target.closest('[data-share]'), ps = e.target.closest('[data-pshare]'), g = e.target.closest('[data-lb]');
        if (s) { var it = b.items[+s.dataset.share]; shareLink(tx(it.caption) || tx(b.title), it.url) }
        else if (ps) { var p = b.items[+ps.dataset.pshare]; shareLink(tx(p.name), abs(p.img)) }
        else if (g) lightbox(b, +g.dataset.lb);
      });
      if (b.type === 'mahr') sec.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.closest('[data-mzo]')) mahrOpen(b, sec) });
      touchCalm(sec);
      if (after) { after.insertAdjacentElement('afterend', sec); after = sec }
      else if (anchor) anchor.insertAdjacentElement('beforebegin', sec);
      else document.body.appendChild(sec);
      nodes.push(sec);
    });
  });
}
var go = function () { render(); new MutationObserver(function () { render() }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }) };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
