/* لوحة المالك — إحصائيات الموقع والإعدادات المباشرة (استوديو رانيا v50)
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
  /* v50: دولة الجهاز من منطقته الزمنية (جدول داخل الملف، بلا أي خدمة خارجية). فلسطين = غزة أو الخليل (ويندوز يستخدمها لكل فلسطين) أو القدس */
  var TZC = (function () { var m = {}; 'AD:Europe/Andorra|AE:Asia/Dubai|AF:Asia/Kabul|AG:America/Antigua|AI:America/Anguilla|AL:Europe/Tirane|AM:Asia/Yerevan|AO:Africa/Luanda|AQ:Antarctica/McMurdo,Antarctica/Casey,Antarctica/Davis,Antarctica/DumontDUrville,Antarctica/Mawson,Antarctica/Palmer,Antarctica/Rothera,Antarctica/Syowa,Antarctica/Troll,Antarctica/Vostok|AR:America/Argentina/Buenos_Aires,America/Argentina/Cordoba,America/Argentina/Salta,America/Argentina/Jujuy,America/Argentina/Tucuman,America/Argentina/Catamarca,America/Argentina/La_Rioja,America/Argentina/San_Juan,America/Argentina/Mendoza,America/Argentina/San_Luis,America/Argentina/Rio_Gallegos,America/Argentina/Ushuaia,America/Buenos_Aires|AS:Pacific/Pago_Pago|AT:Europe/Vienna|AU:Australia/Lord_Howe,Antarctica/Macquarie,Australia/Hobart,Australia/Melbourne,Australia/Sydney,Australia/Broken_Hill,Australia/Brisbane,Australia/Lindeman,Australia/Adelaide,Australia/Darwin,Australia/Perth,Australia/Eucla|AW:America/Aruba|AX:Europe/Mariehamn|AZ:Asia/Baku|BA:Europe/Sarajevo|BB:America/Barbados|BD:Asia/Dhaka,Asia/Dacca|BE:Europe/Brussels|BF:Africa/Ouagadougou|BG:Europe/Sofia|BH:Asia/Bahrain|BI:Africa/Bujumbura|BJ:Africa/Porto-Novo|BL:America/St_Barthelemy|BM:Atlantic/Bermuda|BN:Asia/Brunei|BO:America/La_Paz|BQ:America/Kralendijk|BR:America/Noronha,America/Belem,America/Fortaleza,America/Recife,America/Araguaina,America/Maceio,America/Bahia,America/Sao_Paulo,America/Campo_Grande,America/Cuiaba,America/Santarem,America/Porto_Velho,America/Boa_Vista,America/Manaus,America/Eirunepe,America/Rio_Branco|BS:America/Nassau|BT:Asia/Thimphu|BW:Africa/Gaborone|BY:Europe/Minsk|BZ:America/Belize|CA:America/St_Johns,America/Halifax,America/Glace_Bay,America/Moncton,America/Goose_Bay,America/Blanc-Sablon,America/Toronto,America/Iqaluit,America/Atikokan,America/Winnipeg,America/Resolute,America/Rankin_Inlet,America/Regina,America/Swift_Current,America/Edmonton,America/Cambridge_Bay,America/Inuvik,America/Vancouver,America/Creston,America/Dawson_Creek,America/Fort_Nelson,America/Whitehorse,America/Dawson,Canada/Eastern,Canada/Central,Canada/Mountain,Canada/Pacific,Canada/Atlantic,Canada/Newfoundland|CC:Indian/Cocos|CD:Africa/Kinshasa,Africa/Lubumbashi|CF:Africa/Bangui|CG:Africa/Brazzaville|CH:Europe/Zurich|CI:Africa/Abidjan|CK:Pacific/Rarotonga|CL:America/Santiago,America/Coyhaique,America/Punta_Arenas,Pacific/Easter|CM:Africa/Douala|CN:Asia/Shanghai,Asia/Urumqi,Asia/Chongqing,Asia/Harbin,PRC|CO:America/Bogota|CR:America/Costa_Rica|CU:America/Havana|CV:Atlantic/Cape_Verde|CW:America/Curacao|CX:Indian/Christmas|CY:Asia/Nicosia,Asia/Famagusta|CZ:Europe/Prague|DE:Europe/Berlin,Europe/Busingen|DJ:Africa/Djibouti|DK:Europe/Copenhagen|DM:America/Dominica|DO:America/Santo_Domingo|DZ:Africa/Algiers|EC:America/Guayaquil,Pacific/Galapagos|EE:Europe/Tallinn|EG:Africa/Cairo,Egypt|EH:Africa/El_Aaiun|ER:Africa/Asmara|ES:Europe/Madrid,Africa/Ceuta,Atlantic/Canary|ET:Africa/Addis_Ababa|FI:Europe/Helsinki|FJ:Pacific/Fiji|FK:Atlantic/Stanley|FM:Pacific/Chuuk,Pacific/Pohnpei,Pacific/Kosrae|FO:Atlantic/Faroe|FR:Europe/Paris|GA:Africa/Libreville|GB:Europe/London,GB|GD:America/Grenada|GE:Asia/Tbilisi|GF:America/Cayenne|GG:Europe/Guernsey|GH:Africa/Accra|GI:Europe/Gibraltar|GL:America/Nuuk,America/Danmarkshavn,America/Scoresbysund,America/Thule|GM:Africa/Banjul|GN:Africa/Conakry|GP:America/Guadeloupe|GQ:Africa/Malabo|GR:Europe/Athens|GS:Atlantic/South_Georgia|GT:America/Guatemala|GU:Pacific/Guam|GW:Africa/Bissau|GY:America/Guyana|HK:Asia/Hong_Kong|HN:America/Tegucigalpa|HR:Europe/Zagreb|HT:America/Port-au-Prince|HU:Europe/Budapest|ID:Asia/Jakarta,Asia/Pontianak,Asia/Makassar,Asia/Jayapura|IE:Europe/Dublin|IL:Asia/Jerusalem,Asia/Tel_Aviv|IM:Europe/Isle_of_Man|IN:Asia/Kolkata,Asia/Calcutta|IO:Indian/Chagos|IQ:Asia/Baghdad|IR:Asia/Tehran,Iran|IS:Atlantic/Reykjavik|IT:Europe/Rome|JE:Europe/Jersey|JM:America/Jamaica|JO:Asia/Amman|JP:Asia/Tokyo|KE:Africa/Nairobi|KG:Asia/Bishkek|KH:Asia/Phnom_Penh|KI:Pacific/Tarawa,Pacific/Kanton,Pacific/Kiritimati|KM:Indian/Comoro|KN:America/St_Kitts|KP:Asia/Pyongyang|KR:Asia/Seoul|KW:Asia/Kuwait|KY:America/Cayman|KZ:Asia/Almaty,Asia/Qyzylorda,Asia/Qostanay,Asia/Aqtobe,Asia/Aqtau,Asia/Atyrau,Asia/Oral|LA:Asia/Vientiane|LB:Asia/Beirut|LC:America/St_Lucia|LI:Europe/Vaduz|LK:Asia/Colombo|LR:Africa/Monrovia|LS:Africa/Maseru|LT:Europe/Vilnius|LU:Europe/Luxembourg|LV:Europe/Riga|LY:Africa/Tripoli|MA:Africa/Casablanca|MC:Europe/Monaco|MD:Europe/Chisinau|ME:Europe/Podgorica|MF:America/Marigot|MG:Indian/Antananarivo|MH:Pacific/Majuro,Pacific/Kwajalein|MK:Europe/Skopje|ML:Africa/Bamako|MM:Asia/Yangon,Asia/Rangoon|MN:Asia/Ulaanbaatar,Asia/Hovd|MO:Asia/Macau|MP:Pacific/Saipan|MQ:America/Martinique|MR:Africa/Nouakchott|MS:America/Montserrat|MT:Europe/Malta|MU:Indian/Mauritius|MV:Indian/Maldives|MW:Africa/Blantyre|MX:America/Mexico_City,America/Cancun,America/Merida,America/Monterrey,America/Matamoros,America/Chihuahua,America/Ciudad_Juarez,America/Ojinaga,America/Mazatlan,America/Bahia_Banderas,America/Hermosillo,America/Tijuana|MY:Asia/Kuala_Lumpur,Asia/Kuching|MZ:Africa/Maputo|NA:Africa/Windhoek|NC:Pacific/Noumea|NE:Africa/Niamey|NF:Pacific/Norfolk|NG:Africa/Lagos|NI:America/Managua|NL:Europe/Amsterdam|NO:Europe/Oslo|NP:Asia/Kathmandu,Asia/Katmandu|NR:Pacific/Nauru|NU:Pacific/Niue|NZ:Pacific/Auckland,Pacific/Chatham|OM:Asia/Muscat|PA:America/Panama|PE:America/Lima|PF:Pacific/Tahiti,Pacific/Marquesas,Pacific/Gambier|PG:Pacific/Port_Moresby,Pacific/Bougainville|PH:Asia/Manila|PK:Asia/Karachi|PL:Europe/Warsaw|PM:America/Miquelon|PN:Pacific/Pitcairn|PR:America/Puerto_Rico|PS:Asia/Gaza,Asia/Hebron|PT:Europe/Lisbon,Atlantic/Madeira,Atlantic/Azores|PW:Pacific/Palau|PY:America/Asuncion|QA:Asia/Qatar|RE:Indian/Reunion|RO:Europe/Bucharest|RS:Europe/Belgrade|RU:Europe/Kaliningrad,Europe/Moscow,Europe/Kirov,Europe/Volgograd,Europe/Astrakhan,Europe/Saratov,Europe/Ulyanovsk,Europe/Samara,Asia/Yekaterinburg,Asia/Omsk,Asia/Novosibirsk,Asia/Barnaul,Asia/Tomsk,Asia/Novokuznetsk,Asia/Krasnoyarsk,Asia/Irkutsk,Asia/Chita,Asia/Yakutsk,Asia/Khandyga,Asia/Vladivostok,Asia/Ust-Nera,Asia/Magadan,Asia/Sakhalin,Asia/Srednekolymsk,Asia/Kamchatka,Asia/Anadyr|UA:Europe/Simferopol,Europe/Kyiv,Europe/Kiev|RW:Africa/Kigali|SA:Asia/Riyadh|SB:Pacific/Guadalcanal|SC:Indian/Mahe|SD:Africa/Khartoum|SE:Europe/Stockholm|SG:Asia/Singapore|SH:Atlantic/St_Helena|SI:Europe/Ljubljana|SJ:Arctic/Longyearbyen|SK:Europe/Bratislava|SL:Africa/Freetown|SM:Europe/San_Marino|SN:Africa/Dakar|SO:Africa/Mogadishu|SR:America/Paramaribo|SS:Africa/Juba|ST:Africa/Sao_Tome|SV:America/El_Salvador|SX:America/Lower_Princes|SY:Asia/Damascus|SZ:Africa/Mbabane|TC:America/Grand_Turk|TD:Africa/Ndjamena|TF:Indian/Kerguelen|TG:Africa/Lome|TH:Asia/Bangkok|TJ:Asia/Dushanbe|TK:Pacific/Fakaofo|TL:Asia/Dili|TM:Asia/Ashgabat|TN:Africa/Tunis|TO:Pacific/Tongatapu|TR:Europe/Istanbul,Asia/Istanbul|TT:America/Port_of_Spain|TV:Pacific/Funafuti|TW:Asia/Taipei|TZ:Africa/Dar_es_Salaam|UG:Africa/Kampala|UM:Pacific/Midway,Pacific/Wake|US:America/New_York,America/Detroit,America/Kentucky/Louisville,America/Kentucky/Monticello,America/Indiana/Indianapolis,America/Indiana/Vincennes,America/Indiana/Winamac,America/Indiana/Marengo,America/Indiana/Petersburg,America/Indiana/Vevay,America/Chicago,America/Indiana/Tell_City,America/Indiana/Knox,America/Menominee,America/North_Dakota/Center,America/North_Dakota/New_Salem,America/North_Dakota/Beulah,America/Denver,America/Boise,America/Phoenix,America/Los_Angeles,America/Anchorage,America/Juneau,America/Sitka,America/Metlakatla,America/Yakutat,America/Nome,America/Adak,Pacific/Honolulu,US/Eastern,US/Central,US/Mountain,US/Pacific,US/Alaska,US/Hawaii|UY:America/Montevideo|UZ:Asia/Samarkand,Asia/Tashkent|VA:Europe/Vatican|VC:America/St_Vincent|VE:America/Caracas|VG:America/Tortola|VI:America/St_Thomas|VN:Asia/Ho_Chi_Minh,Asia/Saigon|VU:Pacific/Efate|WF:Pacific/Wallis|WS:Pacific/Apia|YE:Asia/Aden|YT:Indian/Mayotte|ZA:Africa/Johannesburg|ZM:Africa/Lusaka|ZW:Africa/Harare'.split('|').forEach(function (g) { var i = g.indexOf(':'); g.slice(i + 1).split(',').forEach(function (z) { m[z] = g.slice(0, i) }) }); return m })();
  var INPAL = !TZ || /^Asia\/(Gaza|Hebron|Jerusalem|Tel_Aviv)$/.test(TZ), TZCC = TZC[TZ] || '';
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
  /* v49: إن فشل الإرسال (انقطاع الشبكة) يُحفظ الحدث على الجهاز ويُعاد إرساله لاحقاً بوقته الأصلي، فلا يضيع طلب */
  var K_Q = 'own-q-' + SID;
  function queue(rec) { var q = jget(K_Q, []); if (q.length < 60) { q.push(rec); ls.set(K_Q, JSON.stringify(q)) } }
  function flushQ() { if (!LIVE || EDIT || LOCAL || BOT || PREV) return; var q = jget(K_Q, []); if (!q.length) return; ls.set(K_Q, '[]'); q.forEach(function (rec) { try { var ar0 = Area && Area.get(); if (ar0 && !rec.area) rec.area = String(ar0).slice(0, 60) } catch (e) { } post(rec).then(function (r) { if (!r.ok && r.status !== 400 && r.status !== 409) queue(rec) }).catch(function () { queue(rec) }) }) }
  setTimeout(flushQ, 3000); addEventListener('online', flushQ);
  function send(rec) {
    if (PREV) return;
    if (LIVE) {
      if (EDIT || LOCAL || BOT) return; /* معاينة الاستوديو والملفات المحلية لا تُرسل لقاعدة البيانات الحقيقية */
      try {
        if (!rec.created_at) rec.created_at = new Date().toISOString();
        post(rec).then(function (r) { if (r.status === 400 && !OLD) return r.text().then(function (t) { if (/column|PGRST204|schema cache/i.test(t)) { OLD = true; ls.set(K_OLD, String(Date.now())); post(rec) } }); if (!r.ok && r.status !== 400 && r.status !== 409) queue(rec) }).catch(function () { queue(rec) });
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
    /* v48: المنطقة التي اختارها الزبون مع طلب سابق تُرسل مع كل أحداثه، فيُعرف موقع الجهاز في زياراته التالية أيضاً */
    { var ar = x.area || (Area && Area.get()); if (ar) rec.area = String(ar).slice(0, 60) }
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
    /* v50: البريد وروابط الحجز تُحسب تواصلاً بنوعها */
    if (/^mailto:/i.test(h)) return track('contact', null, null, { ref: 'mail' });
    if (/calendly\.com|cal\.com\/|zcal\.co|tidycal|acuityscheduling|youcanbook\.me|setmore|\/\/booking\./i.test(h)) return track('contact', null, null, { ref: 'book' });
    if (!m && !/^tel:/.test(h)) return;
    var hasText = /[?&]text=./.test(h), c = window.__ownCur || {};
    /* v50: زر واتساب العائم (ثابت على الشاشة) رسالته ترحيب عامة: يُحسب تواصلاً لا طلباً */
    if (hasText && O.tpl === 'html') { for (var el = a; el && el !== document.body; el = el.parentElement) { if (getComputedStyle(el).position === 'fixed') { hasText = false; break } } }
    if (window.__ownHooks) { if (!hasText || /^tel:/.test(h)) track('contact', null, null, { ref: /^tel:/.test(h) ? 'tel' : 'wa' }); return }
    if (hasText) { window.__ownLastOrd = Date.now(); track('order', c.id || null, c.name || null) }
    /* v50: زر يفتح واتساب ببرمجته بعد الضغط (رسالة طلب) يُحسب طلباً وحده، فلا نعدّ معه تواصلاً */
    else { var rf = /^tel:/.test(h) ? 'tel' : 'wa'; setTimeout(function () { if (Date.now() - (window.__ownLastOrd || 0) > 900) track('contact', null, null, { ref: rf }) }, 350) }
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
  /* v50: مواقع HTML (مثل موقع المحاماة getincanada): كل صفحة أو قسم يُفتح (بما فيها روابط #) يُحسب مشاهدة باسمه،
     وواتساب والبريد والاتصال والحجز تُحسب حتى إن فتحها الموقع ببرمجته (لا برابط)، ورسالة فيها نص (تقييم، استشارة) تُحسب طلباً */
  if (O.tpl === 'html' && !PREV && !window.__ownHooks) {
    var pth = function () { var p = location.pathname.replace(/\/index\.html?$/i, '/') || '/'; return p.slice(0, 60) };
    var key = function () { var h = (location.hash || '').replace(/^#\/?/, '').split(/[?&]/)[0].slice(0, 24); return 'page:' + pth() + (h ? '#' + h : '') };
    var heading = function () { var best = null; [].forEach.call(document.querySelectorAll('h1,h2,h3,[id$="Title"]'), function (h) { var r = h.getBoundingClientRect(), t = (h.textContent || '').trim(); if (!t || !r.height || !h.offsetParent || r.bottom < 0 || r.top > innerHeight) return; if (!best || r.top < best.r.top) best = { r: r, t: t } }); return best ? best.t.replace(/\s+/g, ' ').slice(0, 80) : '' };
    var pname = function () { var h = (location.hash || '').length > 1, t = (document.title || '').trim(); return ((h ? heading() || location.hash.slice(1) : t || heading() || pth())).slice(0, 160) };
    var cur = function () { return { id: key(), name: pname() } };
    var pgv = function () { var c = cur(); window.__ownCur = c; track('view', c.id, c.name) };
    var later = function () { setTimeout(pgv, 1200) };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later); else later();
    addEventListener('hashchange', later);
    var hit = function (u) { u = String(u || ''); var k0 = window.__ownCur, c = k0 && /^item:/.test(k0.id) ? k0 : cur(), txt = /[?&](text|body)=./i.test(u); if (txt) window.__ownLastOrd = Date.now();
      if (/^(?:https?:)?\/\/(?:wa\.me|api\.whatsapp\.com)/i.test(u)) return txt ? track('order', c.id, c.name, { ref: 'wa' }) : track('contact', null, null, { ref: 'wa' });
      if (/^mailto:/i.test(u)) return txt ? track('order', c.id, c.name, { ref: 'mail' }) : track('contact', null, null, { ref: 'mail' });
      if (/^tel:/i.test(u)) return track('contact', null, null, { ref: 'tel' });
      if (/calendly\.com|cal\.com\/|zcal\.co|tidycal|acuityscheduling|youcanbook\.me|setmore|\/\/booking\./i.test(u)) return track('contact', null, null, { ref: 'book' }) };
    try { var wo = window.open; window.open = function (u) { try { hit(u) } catch (e) { } return wo.apply(window, arguments) } } catch (e) { }
    try { if (window.navigation && navigation.addEventListener) navigation.addEventListener('navigate', function (e) { try { var u = e.destination && e.destination.url; if (/^(mailto|tel):/i.test(u)) hit(u) } catch (x) { } }) } catch (e) { }
    document.addEventListener('submit', function (e) { var f = e.target; if (!f || (f.closest && f.closest('#own-area,#own-ask'))) return; var c = cur(); track('order', 'form:' + pth(), (c.name + ' · ' + ((f.getAttribute('name') || f.id || '').trim() || 'نموذج')).slice(0, 160), { ref: 'form' }) }, true);
  }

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
    if (isNew()) { if (ON) pause(); var mine = VIS = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-5); ls.set(visK, VIS); setCk(visK, VIS, 2); ACC = 0; SENT = 0; keep();
      /* v49: فتح واحد = زيارة واحدة. إن بدأت نسختان من الصفحة معاً (يحدث على الآيفون) تُسجَّل زيارة واحدة فقط */
      setTimeout(function () { var cur = ls.get(visK) || ck(visK); if (cur && cur !== mine) { VIS = cur; return } hints.then(function () { if (VIS === mine) track('visit', null, null, { ref: src() }) }) }, 700) }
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
    var hasList = function () { return list().length > 0 };
    var abroad = function () { return !INPAL };
    var cname = function () { if (!TZCC) return ''; try { return new Intl.DisplayNames([en() ? 'en' : 'ar'], { type: 'region' }).of(TZCC) } catch (e) { return TZCC } };
    function get() { if (!hasList()) return ''; var v = ls.get(K) || ck('own_area') || ''; return list().some(function (x) { return x.ar === v }) ? v : '' }
    function label(v) { var x = list().filter(function (y) { return y.ar === v })[0]; return x ? nmA(x) : v }
    function css() { if (document.getElementById('own-area-css')) return; var C = O.colors || {}, st = document.createElement('style'); st.id = 'own-area-css';
      st.textContent = '#own-area{position:fixed;inset:0;z-index:2147483000;background:#0008;display:flex;align-items:flex-end;justify-content:center;font-family:inherit}#own-area .bx{width:min(440px,100%);max-height:86vh;overflow:auto;background:var(--oa-bg);color:var(--oa-ink);border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px #0005}@media(min-width:600px){#own-area{align-items:center}#own-area .bx{border-radius:22px}}#own-area h3{margin:0 0 2px;font-size:17px;font-weight:800}#own-area p{margin:0 0 12px;font-size:13px;opacity:.7}#own-area .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}#own-area .g button{border:1.5px solid var(--oa-line);background:none;color:inherit;border-radius:14px;padding:12px 8px;font:inherit;font-weight:700;font-size:14px;cursor:pointer}#own-area .g button.on{border-color:var(--oa-acc);background:var(--oa-acc);color:var(--oa-on)}#own-area .oa-x{display:block;margin:12px auto 0;background:none;border:0;color:inherit;opacity:.7;font:inherit;font-size:13px;cursor:pointer;text-decoration:underline}' +
        '#own-ask{position:fixed;left:12px;right:12px;max-width:440px;margin:0 auto;z-index:2147481000;background:var(--oa-bg);color:var(--oa-ink);border:1px solid var(--oa-line);border-radius:18px;padding:12px;box-shadow:0 10px 30px #0003;font-family:inherit;display:flex;flex-direction:column;gap:10px;opacity:0;transform:translateY(16px);transition:opacity .25s,transform .25s}#own-ask.in{opacity:1;transform:none}#own-ask .ah{display:flex;align-items:flex-start;gap:10px}#own-ask .at{flex:1;display:flex;flex-direction:column;gap:2px}#own-ask .at b{font-size:15px;line-height:1.5;font-weight:800}#own-ask .at span{font-size:12.5px;line-height:1.5;opacity:.7}#own-ask .ax{flex:none;width:30px;height:30px;border-radius:50%;border:1px solid var(--oa-line);background:none;color:inherit;font:inherit;font-size:12px;line-height:1;cursor:pointer}#own-ask .ac{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}#own-ask .ac::-webkit-scrollbar{display:none}#own-ask .ac button{flex:none;border:1.5px solid var(--oa-line);background:none;color:inherit;border-radius:20px;padding:6px 13px;font:inherit;font-size:13px;line-height:1.5;font-weight:700;cursor:pointer;white-space:nowrap}#own-ask .ac button:active{background:var(--oa-acc);border-color:var(--oa-acc);color:var(--oa-on)}#own-pill{position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147482000;background:var(--oa-bg);color:var(--oa-ink);border:1px solid var(--oa-line);border-radius:30px;padding:7px 8px 7px 14px;font-size:13px;box-shadow:0 6px 24px #0003;display:flex;gap:8px;align-items:center;white-space:nowrap;font-family:inherit}#own-pill button{border:0;background:var(--oa-acc);color:var(--oa-on);border-radius:20px;padding:4px 10px;font:inherit;font-weight:700;font-size:12px;cursor:pointer}';
      (document.head || document.documentElement).appendChild(st); void C }
    function theme(el) { var C = O.colors || {}, bg = '#fff', ink = '#1d2433';
      try { var b = getComputedStyle(document.body).backgroundColor, m = b.match(/\d+/g); if (m && m.length >= 3 && (m.length < 4 || +m[3] > 0)) { var L = (+m[0] * 299 + +m[1] * 587 + +m[2] * 114) / 1000; if (L < 110) { bg = '#1f1f24'; ink = '#f5f1e8' } } } catch (e) { }
      el.style.setProperty('--oa-bg', bg); el.style.setProperty('--oa-ink', ink); el.style.setProperty('--oa-line', bg === '#fff' ? '#e5ddcf' : '#ffffff33'); el.style.setProperty('--oa-acc', C.gold || '#c4a061'); el.style.setProperty('--oa-on', '#1d1d1d') }
    function pick(cb, cur) {
      css(); var o = document.getElementById('own-area'); if (o) o.remove(); o = document.createElement('div'); o.id = 'own-area'; theme(o); o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.dir = en() ? 'ltr' : 'rtl';
      o.innerHTML = '<div class="bx"><h3>' + (en() ? 'Where are you ordering from?' : 'من أي منطقة تطلب؟') + '</h3><p>' + (en() ? 'So the shop knows your area. We remember it on this device.' : 'حتى يعرف المحل منطقتك. نحفظها على جهازك فلا نسألك مرة أخرى.') + '</p><div class="g">' +
        list().map(function (x) { return '<button type="button" data-ar="' + String(x.ar).replace(/"/g, '&quot;') + '" class="' + (x.ar === cur ? 'on' : '') + '">' + String(nmA(x)).replace(/[<&]/g, '') + '</button>' }).join('') + '</div><button type="button" class="oa-x" data-x>' + (en() ? 'Cancel' : 'إلغاء') + '</button></div>';
      o.addEventListener('click', function (e) { var b = e.target.closest('[data-ar]'); if (b) { save(b.dataset.ar); o.remove(); if (cb) cb(b.dataset.ar); return } if (e.target === o || e.target.closest('[data-x]')) o.remove() });
      document.body.appendChild(o);
    }
    function pill(v) { css(); var p = document.getElementById('own-pill'); if (p) p.remove(); p = document.createElement('div'); p.id = 'own-pill'; theme(p); p.dir = en() ? 'ltr' : 'rtl';
      p.innerHTML = '<span>' + (v ? (en() ? 'Your area: ' : 'منطقتك: ') + '<b>' + String(label(v)).replace(/[<&]/g, '') + '</b>' : (en() ? 'Ordering from: ' : 'طلبك من: ') + '<b>' + String(cname()).replace(/[<&]/g, '') + '</b>') + '</span><button type="button">' + (en() ? 'Change' : 'تغيير') + '</button>';
      p.querySelector('button').onclick = function () { p.remove(); pick(function (nv) { toastA(nv) }, v) }; document.body.appendChild(p); clearTimeout(pill.t); pill.t = setTimeout(function () { p.remove() }, 6000) }
    function toastA(v) { pill(v) }
    /* قبل إرسال الطلب: إن لم يختر الزبون منطقته نسأله، ثم نكمل الضغطة نفسها */
    function gate(again) { if (!on()) return false; var v = get(); if (v) { pill(v); return false }
      /* v50: زائر من خارج فلسطين لا يُسأل عن مناطق غزة: تُسجَّل دولته، ويمكنه اختيار منطقة بزر «تغيير» (مثلاً يطلب لأهله في غزة) */
      if (abroad()) { if (cname()) pill(''); return false } pick(function () { try { again() } catch (e) { } }); return true }
    function line() { var v = get(); return v ? (en() ? 'Area: ' : 'المنطقة: ') + label(v) : abroad() && cname() ? (en() ? 'Country: ' : 'الدولة: ') + cname() : '' }
    /* حفظ المنطقة على الجهاز، وإضافتها لسطر الزيارة الحالية في اللوحة (دون زيارة أو مشاهدة جديدة) */
    function save(v) {
      ls.set(K, v); setCk('own_area', v, 400); var st = document.getElementById('own-ask'); if (st) st.remove();
      if (!VIS || PREV) return;
      if (!LIVE) { var a = jget(K_EV, []); for (var i = a.length - 1; i >= 0; i--) if (a[i].kind === 'visit' && a[i].vis === VIS) { a[i].area = v; ls.set(K_EV, JSON.stringify(a)); break } return }
      if (EDIT || LOCAL || BOT || OLD) return;
      try { fetch(URL0 + '/rest/v1/rpc/site_visit_area', { method: 'POST', keepalive: true, headers: H0, body: JSON.stringify({ p_site: SID, p_vis: VIS, p_area: String(v).slice(0, 60) }) }).catch(function () { }) } catch (e) { }
    }
    /* v49: سؤال صغير أسفل الشاشة في أول زيارة: «من أي منطقة تتصفح؟». يُجاب بضغطة أو يُغلق، ولا يتكرر بعد أي منهما */
    var KA = 'own-ask-' + SID;
    function asked() { return !!(ls.get(KA) || ck('own_ask')) }
    function bottomGap() { /* لا يغطي زر واتساب ولا شريط التنقل السفلي */
      var H = innerHeight, gap = 0;
      [].forEach.call(document.querySelectorAll('body *'), function (el) {
        if (el.id === 'own-ask' || el.id === 'toast' || el.closest('#own-ask,#own-area,#own-pill')) return;
        var cs = getComputedStyle(el); if (cs.position !== 'fixed' && cs.position !== 'sticky') return; if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return;
        var r = el.getBoundingClientRect(); if (!r.width || !r.height || r.bottom < H - 160 || r.top < H * .5 || r.height > H * .4) return;
        gap = Math.max(gap, H - r.top);
      });
      return Math.min(gap, H * .4);
    }
    function busy() { var b = document.body; return !b || b.classList.contains('lock') || getComputedStyle(b).overflow === 'hidden' || document.getElementById('own-area') || document.visibilityState === 'hidden' }
    function ask() {
      if (!hasList() || A.ask === false || abroad() || get() || asked() || PREV || document.getElementById('own-ask')) return;
      if (busy()) return setTimeout(ask, 4000);
      css(); var d = document.createElement('div'); d.id = 'own-ask'; theme(d); d.dir = en() ? 'ltr' : 'rtl'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', en() ? 'Your area' : 'منطقتك');
      d.innerHTML = '<div class="ah"><div class="at"><b>' + (en() ? 'Where are you browsing from?' : 'من أي منطقة تتصفح؟') + '</b><span>' + (en() ? 'One tap, and we won’t ask again.' : 'ضغطة واحدة، ولن نسألك مرة أخرى.') + '</span></div><button type="button" class="ax" data-ax aria-label="' + (en() ? 'Close' : 'إغلاق') + '">✕</button></div><div class="ac">' +
        list().map(function (x) { return '<button type="button" data-aa="' + String(x.ar).replace(/"/g, '&quot;') + '">' + String(nmA(x)).replace(/[<&]/g, '') + '</button>' }).join('') + '</div>';
      d.addEventListener('click', function (e) { var b = e.target.closest('[data-aa]'); if (b) { done(); save(b.dataset.aa); bye(); return } if (e.target.closest('[data-ax]')) { done(); bye() } });
      var done = function () { ls.set(KA, '1'); setCk('own_ask', '1', 400) };
      var bye = function () { d.classList.remove('in'); setTimeout(function () { d.remove() }, 250) };
      d.style.bottom = 'calc(' + Math.round(bottomGap() + 12) + 'px + env(safe-area-inset-bottom))';
      document.body.appendChild(d); requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('in') }) });
      /* لا يعيق الزائر: لا خلفية ولا قفل للصفحة، ويختفي مؤقتاً فوق أي نافذة مفتوحة (منتج، سلة…) ثم يعود */
      var tk = setInterval(function () { if (!document.body.contains(d)) return clearInterval(tk); var hb = document.body.classList.contains('lock') || getComputedStyle(document.body).overflow === 'hidden' || !!document.getElementById('own-area'); d.style.visibility = hb ? 'hidden' : '' }, 400);
    }
    if (hasList() && A.ask !== false && !abroad() && !get() && !asked() && !PREV) setTimeout(ask, 5000);
    return { on: on, get: get, gate: gate, line: line, label: label, pick: pick, save: save, ask: ask, abroad: abroad, country: cname };
  })();
  window.__ownArea = Area;
})();
