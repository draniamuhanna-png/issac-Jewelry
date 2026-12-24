const GIFT_IC = {"gcard":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3.5 6.5 12 12.5l8.5-6\"/><path d=\"M12 16.6s-2.6-1.4-2.6-3a1.3 1.3 0 0 1 2.6-.4 1.3 1.3 0 0 1 2.6.4c0 1.6-2.6 3-2.6 3z\"/>","gbox":"<path d=\"M3 8l9-4 9 4-9 4z\"/><path d=\"M3 8v9l9 4 9-4V8\"/><path d=\"M12 12v9M7.5 6l9 4\"/>","gclear":"<rect x=\"4\" y=\"8\" width=\"16\" height=\"12\" rx=\"1.5\" stroke-dasharray=\"2.6 2\"/><path d=\"M3 8h18M8.5 4h7l1.5 4h-10z\"/><path d=\"M8 12l3 3M13 12l2 2\"/>","gvelvet":"<path d=\"M4 13h16v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z\"/><path d=\"M5 13V7.5A1.5 1.5 0 0 1 6.5 6h11A1.5 1.5 0 0 1 19 7.5V13\"/><circle cx=\"12\" cy=\"15\" r=\"2.2\"/><path d=\"M10.8 12.9l1.2-1.7 1.2 1.7\"/>","gleather":"<rect x=\"3\" y=\"7\" width=\"18\" height=\"12\" rx=\"2.5\"/><path d=\"M3 11.5h18\"/><rect x=\"10\" y=\"10\" width=\"4\" height=\"3\" rx=\".6\"/><path d=\"M5.5 9.2h.01M18.5 9.2h.01M5.5 16.8h.01M18.5 16.8h.01\"/>","gwood":"<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"1.5\"/><path d=\"M3 11h18M6 14.5c2-1 4 1 6 0s4 1 6 0M6 17.5c2-1 4 1 6 0\"/>","gled":"<path d=\"M5 14h14v6H5z\"/><path d=\"M6 14V9h12v5\"/><circle cx=\"12\" cy=\"11.6\" r=\"1.5\"/><path d=\"M12 2.5V5M5.5 4.8l1.6 1.6M18.5 4.8l-1.6 1.6M3 9h1.6M19.4 9H21\"/>","gheart":"<path d=\"M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 8 2.2C20 15.4 12 20 12 20z\"/><path d=\"M5.2 10.6c4.2 1.6 9.4 1.6 13.6 0\"/>","grose":"<path d=\"M5 13h14l-1.5 8h-11z\"/><path d=\"M12 13V9.5\"/><path d=\"M12 9.5c-2.5 0-3.6-1.8-3-4 1.2.3 2.2 1 3 2 .8-1 1.8-1.7 3-2 .6 2.2-.5 4-3 4z\"/><path d=\"M12 11.5l2.4-1.4\"/>","gmen":"<circle cx=\"12\" cy=\"12\" r=\"5.5\"/><path d=\"M12 9.5V12l1.8 1.2M9 7.2 9.8 3h4.4l.8 4.2M9 16.8l.8 4.2h4.4l.8-4.2\"/>","gbouq":"<path d=\"M8 13l4 9 4-9\"/><circle cx=\"12\" cy=\"8\" r=\"2.6\"/><circle cx=\"7.5\" cy=\"10\" r=\"2.3\"/><circle cx=\"16.5\" cy=\"10\" r=\"2.3\"/><circle cx=\"9.5\" cy=\"5\" r=\"1.8\"/><circle cx=\"14.5\" cy=\"5\" r=\"1.8\"/>","gphoto":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"m21 16-5-5-9 9\"/>","gpouch":"<path d=\"M7 8h10l2 10a2 2 0 0 1-2 2.4H7A2 2 0 0 1 5 18z\"/><path d=\"M7 8c1-1.5 2-2.5 5-2.5S16 6.5 17 8\"/><path d=\"M8.5 5.6l-1-2M15.5 5.6l1-2\"/>"}, DEF_GT = [{"key":"gold","ar":"هدايا ذهب","en":"Gold gifts","icon":"gem","gold":true},{"key":"silver","ar":"هدايا فضة","en":"Silver gifts","icon":"gem","silver":true},{"key":"card","ar":"بطاقات مصممة","en":"Designed cards","icon":"gcard","kind":"card"},{"key":"bouquet","ar":"بوكيه وبكجات للعروس","en":"Bride bouquets & boxes","icon":"gbouq","kind":"pkg"},{"key":"men","ar":"بكجات هدايا الرجل","en":"Men’s gift packages","icon":"gmen","kind":"pkg"},{"key":"kraft","ar":"علبة كرتون","en":"Cardboard box","icon":"gbox","group":"box"},{"key":"clear","ar":"علبة بلاستيك شفاف","en":"Clear plastic box","icon":"gclear","group":"box"},{"key":"velvet","ar":"علبة مخمل","en":"Velvet box","icon":"gvelvet","group":"box"},{"key":"leather","ar":"علبة جلد","en":"Leather box","icon":"gleather","group":"box"},{"key":"wood","ar":"علبة خشب","en":"Wooden box","icon":"gwood","group":"box"},{"key":"led","ar":"علبة بإضاءة LED","en":"LED light box","icon":"gled","group":"box"},{"key":"heart","ar":"علبة على شكل قلب","en":"Heart-shaped box","icon":"gheart","group":"box"},{"key":"rose","ar":"علبة ورد محفوظ","en":"Preserved rose box","icon":"grose","group":"box"},{"key":"pouch","ar":"كيس مخمل","en":"Velvet pouch","icon":"gpouch","group":"box"}], DEF_GG = [{"key":"box","ar":"هدايا علب","en":"Gift boxes","icon":"gbox"}];
/* مجوهرات يونس — منطق الموقع. الإعدادات كلها في config.js */
(() => {
'use strict';
const S = window.SITE;
/* خيارات الوزن التلقائية لكل قطعة ليس لها أوزان محددة في config */
(() => { const o = S.weightOptions || {}, st = o.steps || [], r = o.round || 50;
  S.items.forEach(it => {
    if (!it.weights && st.length && it.weight) it.weights = st.map(d => { const w = Math.round((it.weight + d) * 10) / 10; return { w, price: d ? Math.round(it.price * w / it.weight / r) * r : it.price } });
    if (it.weights) it.weights.sort((a, b) => a.w - b.w);
  }) })();
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const LS = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } };

/* ===== النصوص (عربي / إنجليزي) ===== */
const T = {
 ar: { search:'بحث', heroT:'تفاصيل الجمال', heroS:'اكتشف تشكيلتنا من المجوهرات الذهبية', heroB:'اكتشف الموديلات', wd:'أيام العمل', wh:'ساعات العمل',
  cats:'أقسام المجوهرات الفاخرة', clear:'مسح', gi:'مؤشر الذهب اليوم', g7:'آخر 7 أيام', today:'اليوم', hi:'أعلى', lo:'أدنى', upd:'آخر تحديث:', det:'تفاصيل الأسعار', mahrT:'جهّزي مهرك', mahrS:'اختاري حسب ميزانيتك',
  start:'ابدئي الآن', wed:'أحدث أمهر العرسان', welT:'جهّزي مهرك على مهلك', welS:'اختاري قطعك حسب ميزانيتك وأرسليها لنا', later:'لاحقاً',
  order:'اطلب الآن عبر الواتساب', share:'مشاركة', reset:'إعادة ضبط', filterT:'فلتر المجوهرات', pieceT:'تفاصيل القطعة', karatGold:'ذهب عيار', priceS:'السعر₪',
  overT:'تجاوز الميزانية', overS:'لم نُغيّر اختياراتك. يمكنك مراجعة بديل أخف أو تعديل الميزانية.', overSwap:'اختاري قطعة أخف بدلاً منها', overSwapSet:'اختاري طقماً أخف', yourChoice:'اختيارك', shWa:'واتساب', copyLink:'نسخ الرابط', copyText:'نسخ النص', waWho:'لمن تريدين الإرسال؟', waShop:'أرسلي للمحل (طلب أو استفسار)', waFriend:'شاركي مع صديقة', waNote:'تصل الرسالة مع رابط يفتح الموقع عليها مباشرة.', shNoteIg:'للمشاركة على إنستجرام وإرفاق الصورة نفسها افتحي الموقع من الجوال بعد رفعه.', shNoteLocal:'أنتِ تفتحين الموقع من ملف على الجهاز، فلا يوجد رابط للمشاركة بعد. بعد رفع الموقع تصل الصورة مع رابطها.', editChoice:'تعديل الخيار', setPrice:'سعر الطقم', apartShort:'الطقم بسعر منفصل عن الميزانية', setOnly:'اكتفي بالطقم وحده', setOnlyS:'نزيل القطع المفرقة · الإجمالي', setFit:'الطقم مع قطع ضمن الميزانية', setFitS:'نبقي الطقم ونقترح قطعاً بالمتبقي:', setApart:'الطقم والقطع معاً بسعر منفصل', setApartS:'الميزانية للقطع فقط · الإجمالي', overEditSet:'عدّلي الميزانية ليكون الطقم ضمن سعر القطع', overEditSetS:'ميزانية واحدة تشمل الاثنين:', setIs:'الطقم', piecesAre:'القطع المختارة', howCount:'كيف نحسبهما؟', apartNote:'الطقم بسعر منفصل عن الميزانية:', grand:'الإجمالي الكلي', apartDone:'الطقم والقطع معاً · الإجمالي الكلي', setOnlyDone:'اخترتِ الطقم وحده', fitDone:'أبقينا الطقم، والقطع المفرقة:', overEdit:'عدّلي الميزانية', cancel:'إلغاء',
  results:'نتائج البحث', noRes:'لا توجد قطع مطابقة. جرّبي تعديل البحث أو الفلتر.', karat:'عيار', weight:'الوزن', price:'السعر(₪)', show:'عرض النتائج', prod:'منتج',
  fCat:'تصنيف المجوهرات', fPrice:'نطاق السعر (₪)', fKarat:'عيار الذهب', fWeight:'وزن القطعة (G)', fColor:'لون الذهب', fSort:'ترتيب النتائج',
  sortNew:'الأحدث', sortLow:'السعر: من الأقل', sortHigh:'السعر: من الأعلى', sortW:'الوزن: من الأخف', yellow:'أصفر', white:'أبيض', rose:'وردي', kr:'قيراط',
  budgetQ:'ما ميزانيتك؟', budgetS:'حدّدي نطاقاً لتجدي قطعاً تناسب مهرك.', upTo:'حتى', other:'مبلغ آخر', addVal:'اضف القيمة', pickCat:'اختاري الصنف',
  options:'خيارات تناسبك', totalP:'إجمالي القطع', remain:'المتبقي', overBy:'تجاوزتِ المبلغ', readyT:'أطقم جاهزة', readyS:'ابدئي بطقم وعدّلي كل قطعة على حدة.',
  noteT:'اقتراح قابل للتعديل', noteS:'اقترحنا قطعاً ضمن ميزانيتك، ويمكنك تبديل أي قطعة أو الاستغناء عنها.', next:'التالي', skip:'تخطي', choose:'اختاري', unchoose:'إلغاء الاختيار',
  pickW:'اختاري الوزن المناسب لميزانيتك', added:'أُضيفت القطعة', pickW2:'اختاري الوزن المناسب', overMsg:'اختياراتك تزيد عن ميزانيتك بـ', selT:'القطع المختارة', selS:'جهّزي طقمك المفضل بما يناسب ميزانيتك',
  selHint:'حدّدي صورة القطعة لمعاينتها قبل اعتمادها', editBudget:'تعديل الميزانية', chosen:'المختار', moreOpts:'عرض خيارات إضافية', lessOpts:'إخفاء الخيارات الإضافية',
  catPrice:'سعر القسم', goldTotal:'إجمالي الذهب المختار', setsT:'أطقم مميزة', setsS:'اختاري طقمك بما يناسب ميزانيتك', cardT:'بطاقة المهر',
  cardS:'راجعي اختياراتك قبل مشاركتها مع صاحب المحل', myPicks:'اختيارات مهري', budgetSel:'الميزانية المحددة', finalTotal:'الإجمالي النهائي',
  disc:'معاينة تجريبية · الأسعار والأوزان للتوضيح', shareWa:'أرسلي طلبك لصاحب المحل', saveImg:'حفظ البطاقة كصورة', cardNote:'احفظي بطاقة المهر كصورة، ثم أرفقيها في محادثة المحل.',
  empty:'لم تختاري قطعاً بعد', copied:'تم النسخ', saved:'تم حفظ صورة البطاقة', inq:'مرحباً، أرغب بالاستفسار عن:', wedMsg:'مرحباً، أرغب بالاستفسار عن هذا المهر (صورة رقم',
  soon:'سيتم إضافة موديلات هذا القسم قريباً', rev:'تقييم', mahrMsg:'مرحباً، هذه بطاقة مهري من موقع', noBudget:'اختاري الميزانية أولاً', back:'رجوع', home:'الرئيسية', none:'بدون', allPieces:'كل القطع', clearFilter:'مسح الفلتر', noFit:'لا يوجد بديل أخف من هذا الصنف ضمن ميزانيتك. عدّلي الميزانية أو أزيلي قطعة أخرى.' },
 en: { search:'Search', heroT:'Details of Beauty', heroS:'Discover our gold jewelry collection', heroB:'Explore models', wd:'Working Days', wh:'Working Hours',
  cats:'Luxury Jewelry Collections', clear:'Clear', gi:'Gold Price Today', g7:'Last 7 days', today:'Today', hi:'High', lo:'Low', upd:'Last update:', det:'Price details', mahrT:'Build Your Mahr', mahrS:'Choose within your budget',
  start:'Start now', wed:'Latest Brides’ Mahr', welT:'Build your mahr at your pace', welS:'Pick your pieces within your budget and send them to us', later:'Later',
  order:'Order now on WhatsApp', share:'Share', reset:'Reset', filterT:'Jewelry Filter', pieceT:'Piece details', karatGold:'Gold karat', priceS:'Price ₪',
  overT:'Over budget', overS:'Your choices were not changed. You can review a lighter option or adjust the budget.', overSwap:'Pick a lighter piece instead', overSwapSet:'Pick a lighter set', yourChoice:'Your choice', shWa:'WhatsApp', copyLink:'Copy link', copyText:'Copy text', waWho:'Who do you want to send it to?', waShop:'Send to the shop (order or question)', waFriend:'Share with a friend', waNote:'The message includes a link that opens the site right on it.', shNoteIg:'To share on Instagram with the photo itself, open the site on your phone after it is published.', shNoteLocal:'You are opening the site from a local file, so there is no link to share yet. Once published, the photo is sent with its link.', editChoice:'Edit choice', setPrice:'Set price', apartShort:'Set priced separately from the budget', setOnly:'Keep the set only', setOnlyS:'Remove separate pieces · total', setFit:'Set plus pieces within budget', setFitS:'Keep the set and suggest pieces with the rest:', setApart:'Set and pieces, set priced separately', setApartS:'Budget covers pieces only · total', overEditSet:'Adjust budget to include the set with the pieces', overEditSetS:'One budget for both:', setIs:'Set', piecesAre:'selected pieces', howCount:'How should we count them?', apartNote:'Set priced separately from the budget:', grand:'Grand total', apartDone:'Set and pieces together · grand total', setOnlyDone:'Set only selected', fitDone:'Set kept, separate pieces:', overEdit:'Adjust budget', cancel:'Cancel',
  results:'Search results', noRes:'No matching pieces. Try changing the search or filter.', karat:'Karat', weight:'Weight', price:'Price (₪)', show:'Show results', prod:'items',
  fCat:'Jewelry type', fPrice:'Price range (₪)', fKarat:'Gold karat', fWeight:'Piece weight (G)', fColor:'Gold color', fSort:'Sort results',
  sortNew:'Newest', sortLow:'Price: low to high', sortHigh:'Price: high to low', sortW:'Weight: lightest', yellow:'Yellow', white:'White', rose:'Rose', kr:'K',
  budgetQ:'What’s your budget?', budgetS:'Pick a range to find pieces for your mahr.', upTo:'Up to', other:'Other amount', addVal:'Enter amount', pickCat:'Choose types',
  options:'Options for you', totalP:'Pieces total', remain:'Remaining', overBy:'Over budget by', readyT:'Ready sets', readyS:'Start with a set and adjust each piece.',
  noteT:'Editable suggestion', noteS:'We suggested pieces within your budget; you can swap or remove any piece.', next:'Next', skip:'Skip', choose:'Choose', unchoose:'Remove selection',
  pickW:'Pick the weight that fits your budget', added:'Piece added', pickW2:'Pick your preferred weight', overMsg:'Your choices exceed your budget by ', selT:'Selected Pieces', selS:'Build your favorite set within your budget',
  selHint:'Tap a piece photo to preview it before confirming', editBudget:'Edit budget', chosen:'selected', moreOpts:'Show more options', lessOpts:'Hide extra options',
  catPrice:'Section price', goldTotal:'Total selected gold', setsT:'Featured Sets', setsS:'Choose your set within your budget', cardT:'Mahr Card',
  cardS:'Review your choices before sharing them with the shop', myPicks:'My Mahr Choices', budgetSel:'Selected budget', finalTotal:'Final total',
  disc:'Preview only · prices and weights are indicative', shareWa:'Send your request to the shop', saveImg:'Save card as image', cardNote:'Save the mahr card as an image, then attach it in the shop chat.',
  empty:'No pieces selected yet', copied:'Copied', saved:'Card image saved', inq:'Hello, I’d like to ask about:', wedMsg:'Hello, I’d like to ask about this mahr (photo no.',
  soon:'Models for this section are coming soon', rev:'reviews', mahrMsg:'Hello, this is my mahr card from', noBudget:'Choose a budget first', back:'Back', home:'Home', none:'None', allPieces:'All pieces', clearFilter:'Clear filter', noFit:'No lighter option in this type fits your budget. Adjust the budget or remove another piece.' }
};
Object.assign(T.ar, {"pkgT":"محتويات البكج","pkgS":"اختاري ما تريدينه، والسعر يتحدث فوراً","of":"من","itemsN":"عناصر مختارة","base":"العلبة والتغليف","must":"أساسي","total":"الإجمالي","orderPkg":"طلب بكج","without":"بدون","cardT":"اختاري تصميم البطاقة","cardS":"مرّري بين التصاميم واختاري واحداً أو أكثر للطباعة","pickD":"اختاري هذا التصميم للطباعة","pickedD":"مختار للطباعة","dsgN":"التصميم رقم","needD":"اختاري التصميم الذي تريدين طباعته أولاً","qty":"العدد","each":"للقطعة","cText":"النص على البطاقة","cTextPh":"الأسماء، التاريخ، العبارة…","cNote":"تعديل تطلبينه على التصميم (اختياري)","cNoteS":"التعديل المطلوب","cNotePh":"مثال: تغيير اللون للوردي، تكبير الخط…","orderCard":"طلب بطاقة","pkgCnt":"عناصر","photoT":"اختاري الصورة التي تُرسل","photoS":"لكل صورة رقم، ويمكنك اختيار أكثر من صورة؛ المختارة تصل مع طلبك أو مشاركتك","pickP":"اختاري هذه الصورة","pickedP":"مختارة","photoN":"الصورة رقم","gSum":"مجموع الجرامات","silver":"فضة","pickWp":"اختاري الوزن","pickedDs":"التصاميم المختارة","pickedPs":"الصور المختارة","baseImg":"أساسية في الهدية","baseP":"الأساسي","cPhoto":"إن كانت البطاقة بصور وتريدين وضع صورك أنتِ، أرسليها لنا على واتساب بعد تأكيد الاتفاق على الطلب.","cPhotoS":"بطاقة بصور: سأرسل صوري على واتساب بعد الاتفاق","saveGift":"حفظ بطاقة الهدية كصورة","giftCardNote":"بطاقة الهدية فيها اختياراتك فقط. على الجوال تُرسل كصورة مباشرة، ومن الكمبيوتر احفظيها ثم أرفقيها في واتساب.","chosenT":"اختياراتي","cardFoot":"للطلب تواصلي معنا على واتساب"}); Object.assign(T.en, {"pkgT":"Package contents","pkgS":"Choose what you want; the price updates instantly","of":"of","itemsN":"items chosen","base":"Box & wrapping","must":"Included","total":"Total","orderPkg":"Package order","without":"Without","cardT":"Choose the card design","cardS":"Swipe through the designs and choose one or more to print","pickD":"Choose this design to print","pickedD":"Chosen to print","dsgN":"Design no.","needD":"Choose the design to print first","qty":"Quantity","each":"each","cText":"Text on the card","cTextPh":"Names, date, wording…","cNote":"Changes to the design (optional)","cNoteS":"Requested changes","cNotePh":"e.g. make it pink, bigger font…","orderCard":"Card order","pkgCnt":"items","photoT":"Choose the photo to send","photoS":"Each photo is numbered; choose one or more to send with your order or share","pickP":"Choose this photo","pickedP":"Chosen","photoN":"Photo no.","gSum":"Total grams","silver":"Silver","pickWp":"Choose the weight","pickedDs":"Chosen designs","pickedPs":"Chosen photos","baseImg":"Included in the gift","baseP":"Base","cPhoto":"If the card has photos and you want your own, send them to us on WhatsApp after we confirm the order.","cPhotoS":"Photo card: I’ll send my photos on WhatsApp after we agree","saveGift":"Save the gift card as an image","giftCardNote":"The gift card shows only your choices. On a phone it is sent as an image; on a computer save it and attach it in WhatsApp.","chosenT":"My choices","cardFoot":"To order, message us on WhatsApp"});
Object.assign(T.ar, { gType: 'النوع', kr2: 'عيار', stones: 'أحجار', allT: 'الكل', giftNote: 'كل الهدايا يمكن طلبها وحدها، دون شراء ذهب' }); Object.assign(T.en, { gType: 'Type', kr2: 'Karat', stones: 'Stones', allT: 'All', giftNote: 'Every gift can be ordered on its own, without buying gold' });
Object.assign(T.ar, { more: 'المزيد', moreN: 'قطع أخرى', offer: 'عرض' }); Object.assign(T.en, { more: 'More', moreN: 'more pieces', offer: 'Offer' });
if (S.text) ['ar', 'en'].forEach(l => Object.assign(T[l], S.text[l] || {}));
let lang = LS.get('yj-lang') === 'en' ? 'en' : 'ar';
const t = k => T[lang][k] ?? T.ar[k] ?? k;
const nm = o => (o && (o[lang] || o.ar)) || '';
const fmt = n => Number(n).toLocaleString('en-US', { maximumFractionDigits: 1 });
const G = w => fmt(w) + 'G';

/* ===== الأيقونات ===== */
const IC = {
 moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 filter:'<path d="M4 5h16l-6.2 7.4V19l-3.6-1.8v-4.8z"/>', search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3 1.8"/>', pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
 bar:'<path d="M3 17h7l-1.4-4.2H4.4z"/><path d="M14 17h7l-1.4-4.2h-4.2z"/><path d="M8.5 11.8h7l-1.4-4.2H9.9z"/>',
 wa:'<path d="M3.5 20.5l1.3-4.6A8.5 8.5 0 1 1 8 19.2z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2.2-1.1-.9.9c-1-.4-2-1.4-2.4-2.4l.9-.9L10.8 7.7z" fill="currentColor" stroke="none"/>',
 gems:'<path d="M5 8l3-4h7l3 4-6.5 8z M5 8h13M10 4L8.5 8l3 8 3-8L13 4"/><path d="M17 15l3 3-3 3-3-3z"/>',
 gem:'<path d="M6 3.5h12L21.5 9 12 21 2.5 9z M2.5 9h19M9 3.5 7.5 9 12 21l4.5-12L15 3.5"/>',
 set:'<path d="M5 4c0 6 3 9 7 9s7-3 7-9"/><path d="M12 13v2"/><path d="M10 15h4l-2 4z"/><circle cx="4" cy="15" r="1.6"/><circle cx="20" cy="15" r="1.6"/>',
 ear:'<circle cx="8" cy="5" r="1.8"/><circle cx="16" cy="5" r="1.8"/><path d="M8 7v3M16 7v3"/><path d="M8 10l-2.5 5a2.6 2.6 0 0 0 5 0z"/><path d="M16 10l-2.5 5a2.6 2.6 0 0 0 5 0z"/>',
 ring:'<circle cx="12" cy="14.5" r="6"/><path d="M9.5 6.5L12 3l2.5 3.5L12 8.5z"/>', chain:'<path d="M5 4l7 9 7-9"/><path d="M12 13v2.5"/><circle cx="12" cy="18.3" r="2.5"/>',
 bangle:'<ellipse cx="12" cy="12" rx="9" ry="5.5"/><ellipse cx="12" cy="12" rx="5.5" ry="2.8"/>',
 gift:'<rect x="3" y="8" width="18" height="4.5" rx="1"/><path d="M12 8v13M4.5 12.5V21h15v-8.5M12 8C9.5 8 7.5 6.8 7.5 5.3S9.8 3.5 12 8zm0 0c2.5 0 4.5-1.2 4.5-2.7S14.2 3.5 12 8z"/>',
 trend:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>', chev:'<path d="M15 5l-7 7 7 7"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
 share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.9l7.6-4.3M8.2 13.1l7.6 4.3"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>',
 bust:'<path d="M9 3h6l-1.5 4.5C16.5 8.5 19 11 19 14H5c0-3 2.5-5.5 5.5-6.5z"/><path d="M8.5 10.5c1.2 3 5.8 3 7 0"/><path d="M12 14v4M8 21h8M12 18v3"/>',
 swapv:'<path d="M8 20V5M8 5L4.5 8.5M8 5l3.5 3.5M16 4v15M16 19l-3.5-3.5M16 19l3.5-3.5"/>', swaph:'<path d="M4 8h15M19 8l-3.5-3.5M19 8l-3.5 3.5M20 16H5M5 16l3.5-3.5M5 16l3.5 3.5"/>',
 refresh:'<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/>', fb:'<path d="M14 8h2.5V4.5H14c-2.2 0-3.5 1.5-3.5 3.6V10H8v3.4h2.5V20H14v-6.6h2.4L17 10h-3V8.4c0-.3.2-.4.5-.4z"/>', tg:'<path d="M21 4L3 11l6 2 2 6 3-4 5 4 2-15zM9 13l9-6"/>', link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', edit:'<path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"/>', trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>', check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>', arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.4"/>', bars:'<path d="M4 20h16M6 16h4v4H6zM14 16h4v4h-4zM10 12h4v4h-4z"/>',
 scale:'<path d="M6 20h12l-2-11H8z"/><circle cx="12" cy="6" r="2.2"/>', palette:'<path d="M12 3a9 9 0 1 0 0 18c1.3 0 1.8-1 1.3-2-.6-1.2.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4C21 7 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
 sort:'<path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/>', down:'<path d="M6 9l6 6 6-6"/>',
 expand:'<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>'
};
IC.home = '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h4.5v-5.5h4V20h4.5V9.5"/>';
Object.assign(IC, {
 ig:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>',
 tt:'<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6"/>',
 yt:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
 li:'<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 7.6v.2M11.5 16v-5.5M11.5 13c0-1.6 1-2.5 2.3-2.5S16 11.4 16 13v3"/>',
 xx:'<path d="M4 4l16 16M20 4L4 20"/>', snap:'<path d="M12 3.5c3 0 4.8 2.2 4.8 5v2.2l1.9-.6c.5.6.2 1.2-1.4 1.8.4 1.4 1.7 2.9 3.2 3.4-.6.9-1.8 1-2.8 1.2-.3.7-.2 1.4-1.1 1.4-1 0-1.9-.6-3-.1-1 .5-1.5 1.2-3.1 1.2s-2.1-.7-3.1-1.2c-1.1-.5-2 .1-3 .1-.9 0-.8-.7-1.1-1.4-1-.2-2.2-.3-2.8-1.2 1.5-.5 2.8-2 3.2-3.4-1.6-.6-1.9-1.2-1.4-1.8l1.9.6V8.5c0-2.8 1.8-5 4.8-5z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/>', phone:'<path d="M5 3.5h3.5l1.5 4.5-2.2 1.4a11 11 0 0 0 4.8 4.8l1.4-2.2 4.5 1.5V17a3 3 0 0 1-3 3A15 15 0 0 1 2 6.5a3 3 0 0 1 3-3z"/>'
});
const ic = (k, c = '') => `<svg class="i ic-${k} ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || ''}</svg>`;
const paintIcons = (root = document) => root.querySelectorAll('i[data-ic]').forEach(e => { e.outerHTML = ic(e.dataset.ic, e.className) });

/* ===== بيانات مساعدة ===== */
const ITEMS = S.items, byId = id => ITEMS.find(i => i.id === id);
/* العرض: السعر الجديد يصبح سعر القطعة في كل مكان، والسابق يظهر مشطوباً */
ITEMS.forEach(i => { const o = i.offer; if (o && o.on && +o.price > 0 && +o.price < +i.price) { i.was = +i.price; i.price = +o.price } });
/* أنواع الهدايا: النوع غير الذهبي (بطاقة، علبة...) يُعرض بلا وزن ولا عيار */
Object.assign(IC, GIFT_IC);
const GT = S.giftTypes || DEF_GT, giftCat = () => S.giftCat || 'gift';
const gtKey = it => it.gtype || (GT.find(g => g.gold) || {}).key;
const gtOf = it => it && it.cat === giftCat() ? GT.find(g => g.key === gtKey(it)) || null : null;
const itIc = it => noGold(it) ? (gtOf(it).icon || 'gift') : CAT(it.cat).icon;
const noGold = it => { const g = gtOf(it); return !!(g && !g.gold) };
const specM = it => { const pr = `<div>${t('priceS')}<b>${fmt(it.price)}${it.was ? `<s class="was">${fmt(it.was)}</s>` : ''}</b></div>`;
  if (noGold(it)) return `<div class="m"><div>${t('gType')}<b>${esc(nm(gtOf(it)))}${isPkg(it) ? ` <small class="pkc">${it.parts.length} ${t('pkgCnt')}</small>` : ''}</b></div>${pr}</div>`;
  if (it.stone && nm(it.stone)) return `<div class="m m3"><div>${t('kr2')}<b>${it.karat || '—'}</b></div><div>${t('stones')}<b>${esc(nm(it.stone))}</b></div>${pr}</div>`;
  return `<div class="m"><div>${t('karatGold')}<b>${it.karat || '—'}</b></div>${pr}</div>` };
const isPkg = it => !!(it && it.parts && it.parts.length), isCardIt = it => { const g = it && gtOf(it); return !!(g && g.kind === 'card' && !g.gold) };
const partIt = p => p.item ? byId(p.item) : null;
const partOpts = p => { const x = partIt(p); if (x) return x.weights && x.weights.length ? x.weights : (+x.weight ? [{ w: +x.weight, price: +x.price || 0 }] : []); return +p.w ? [{ w: +p.w, price: +p.price || 0 }] : [] };
const partW0 = p => { const o = partOpts(p); if (!o.length) return 0; const x = partIt(p), d = x ? +x.weight : +p.w; return (o.find(q => q.w === d) || o[0]).w };
const partPrice = (p, w) => { const o = partOpts(p), q = o.find(q => q.w === w); if (q) return +q.price || 0; const x = partIt(p); return x ? +x.price || 0 : +p.price || 0 };
const partName = p => nm(p.ar || p.en ? p : partIt(p) || p);
ITEMS.forEach(it => { if (!it.parts) return; it.parts = it.parts.filter(p => p.on !== false || p.lock); if (!it.parts.length) { delete it.parts; return }
  it.base = +it.price || 0; const add = it.parts.reduce((s, p) => s + partPrice(p, partW0(p)), 0); it.price = it.base + add; if (it.was) it.was += add; it.weight = Math.round(it.parts.reduce((s, p) => s + partW0(p), 0) * 100) / 100 });
const isSilver = it => !!(noGold(it) && (gtOf(it) || {}).silver);
const hasW = it => !noGold(it) || isSilver(it) || (isPkg(it) && +it.weight > 0);
const GG = S.giftGroups || DEF_GG;
const gtMatch = (i, f) => !f || gtKey(i) === f || (f.slice(0, 2) === 'g:' && (gtOf(i) || {}).group === f.slice(2));
const looksCat = () => S.looksCat || (S.mahr && S.mahr.setsCat) || 'set';
const catList = k => { const hm = ITEMS.some(i => i.home); return ITEMS.filter(i => k === 'all' ? (!hm || i.home) : i.cat === k).sort((a, b) => (b.date || 0) - (a.date || 0)) };
/* صور من Google Drive: رابط المشاركة يتحول لرابط صورة مباشر */
const drv = s => { const m = String(s || '').match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([\w-]+)/); return m ? 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1600' : s };
const offB = it => it && it.was ? `<span class="offb"><b>${esc(it.offer.label ? nm(it.offer.label) || t('offer') : t('offer'))}</b><i>-${Math.round((1 - it.price / it.was) * 100)}%</i></span>` : '';
const moreCard = (k, rest, n) => `<button type="button" class="card more" data-more="${k}" aria-label="${t('more')}"><span class="mbg" style="grid-template-columns:repeat(${Math.min(2, rest.length)},1fr)">${rest.slice(0, rest.length === 3 ? 2 : 4).map(i => pic(firstImg(i), itIc(i))).join('')}</span><span class="mtx"><b>${t('more')}</b><small>+${n} ${t('moreN')}</small><i class="mar">${ic('arrow')}</i></span></button>`;
/* لون دائرة الصنف: لون للوضع الفاتح وآخر للداكن (فارغ = لون الموقع العام) */
const hexRgb = h => { h = String(h || '').replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return isNaN(n) || h.length !== 6 ? null : [n >> 16 & 255, n >> 8 & 255, n & 255] };
const shadeHex = (h, f) => { const c = hexRgb(h); if (!c) return h; return '#' + c.map(v => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f).toString(16).padStart(2, '0')).join('') };
const isLightHex = h => { const c = hexRgb(h); return !!c && (c[0] * 299 + c[1] * 587 + c[2] * 114) / 1000 > 150 };
const catSty = c => (c.bgL ? `--cbl1:${c.bgL};--cbl2:${shadeHex(c.bgL, isLightHex(c.bgL) ? -.1 : -.45)};--cil:${isLightHex(c.bgL) ? '#8a6428' : '#e2bf6e'};` : '') + (c.bgD ? `--cbd1:${c.bgD};--cbd2:${shadeHex(c.bgD, isLightHex(c.bgD) ? -.1 : -.45)};--cid:${isLightHex(c.bgD) ? '#8a6428' : '#e2bf6e'};` : '');
const CAT = k => S.categories.find(c => c.key === k) || { ar: k, en: k, icon: 'gem' };
const waNum = S.whatsapp[0];
const waLink = txt => `https://wa.me/${waNum}?text=${encodeURIComponent(txt)}`;
/* إرسال للمحل بضغطة واحدة: على الجوال تُفتح المشاركة بالرسالة مع بطاقة القطعة أو فاتورة المهر معاً، فيختار العميل واتساب ثم محادثة المحل.
   حيث لا يمكن مشاركة الصور (الكمبيوتر): تُحفظ البطاقة على الجهاز وتُفتح محادثة المحل بالرسالة لإرفاقها. رابط واتساب وحده لا يحمل صوراً. */
const canFiles = fl => { try { return !!(window.isSecureContext && location.protocol !== 'file:' && typeof navigator.share === 'function' && navigator.canShare && navigator.canShare({ files: fl })) } catch (e) { return false } };
const filesOK = () => canFiles([new File(['x'], 'card.png', { type: 'image/png' })]);
/* v47: منطقة الزبون مع الطلب (من إعدادات لوحة المالك). أول طلب يسأل، ثم تُحفظ على الجهاز */
const areaGate = again => { try { return !!(window.__ownArea && window.__ownArea.gate(again)) } catch (e) { return false } };
const areaLine = () => { try { return (window.__ownArea && window.__ownArea.line()) || '' } catch (e) { return '' } };
const withArea = txt => { const l = areaLine(); return l && !String(txt).includes(l) ? txt + '\n' + l : txt };
async function sendShop(text, files, pre) {
  text = withArea(text);
  { const c = window.__ownCur || {}; own('order', c.id || null, c.name || null, c.x); if (c.x) delete c.x }
  files = (files || []).filter(Boolean);
  if (files.length && !pre && canFiles(files)) {
    toast(t('pickShop')); try { await navigator.share({ files, text }); return 'share' } catch (e) { if (e && e.name === 'AbortError') return 'abort' } }
  files.forEach((f, k) => setTimeout(() => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000) }, k * 400));
  const u = waLink(text); let w = pre; if (w && !w.closed) { try { w.location.href = u } catch (e) { w = null } } else w = window.open(u, '_blank'); if (!w && !window.__RS_EDIT) location.href = u; if (files.length) toast(t('attachCard')); return 'save' }
const pageUrl = () => location.protocol.startsWith('http') ? location.origin + location.pathname : '';
const absImg = p => location.protocol.startsWith('http') ? new URL(p, location.href).href : '';
const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2200) };
/* صورة أو مكان فارغ بأيقونة القسم عندما لا تتوفر الصورة بعد */
const frameCss = src => { const f = (S.frames || {})[src]; return f ? `style="object-position:${f.pos || '50% 50%'};transform-origin:${f.pos || '50% 50%'};transform:scale(${f.zoom || 1})"` : '' };
const pic = (src, icon = 'gem', extra = '') => src ? `<img src="${drv(src)}" alt="" loading="lazy" decoding="async" draggable="false" ${extra}>` : `<span class="ph">${ic(icon)}</span>`;
const firstImg = it => (it.imgs && it.imgs[0]) || '';
/* الثريدي: يظهر المنتج مجسّماً يدور 360° إن كانت الميزة مفعّلة في اللوحة ولهذا المنتج ملف ثريدي */
const has3d = it => !!(it && S.d3 && S.d3.on && it.model && it.d3 !== false && !isPkg(it) && !isCardIt(it) && !(it.cat === giftCat() && (it.imgs || []).length > 1));
const d3B = it => has3d(it) ? '<span class="d3b">360°</span>' : '';
let d3L = 0;
function d3Lib() { if (d3L) return; d3L = 1; if (window.customElements && customElements.get('model-viewer')) return; const s = document.createElement('script'); s.type = 'module'; s.src = window.__RS_D3LIB || 'assets/3d/model-viewer.min.js'; document.head.appendChild(s);
  if (!window.__RS_EDIT && window.customElements) customElements.whenDefined('model-viewer').then(() => { try { customElements.get('model-viewer').dracoDecoderLocation = 'assets/3d/draco/' } catch (e) { } }) }
setTimeout(() => { if (!window.__RS_EDIT && S.d3 && S.d3.on && ITEMS.some(has3d)) d3Lib() }, 2500);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const yVid = v => { const s0 = String(v || ''); let m = s0.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/); if (m) return `<iframe src="https://drive.google.com/file/d/${m[1]}/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>`;
    m = s0.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{6,})/); if (m) return `<iframe src="https://www.youtube.com/embed/${m[1]}?playsinline=1&rel=0" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>`;
    return `<video src="${esc(s0)}" controls playsinline preload="metadata"></video>` };

/* ===== خطوط الهوية: خط للموقع كله وخط للعناوين (من Google Fonts أو ملف خط مرفوع) ===== */
(() => { const F = S.fonts || {}; let css = '';
  const fam = (v, n) => { if (!v) return ''; if (v.startsWith('gf:')) { const [nm2, w] = v.slice(3).split('|'), l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + nm2.trim().replace(/ /g, '+') + (w ? ':wght@' + w : '') + '&display=swap'; document.head.appendChild(l); return `"${nm2.trim()}"` }
    css += `@font-face{font-family:"${n}";font-display:swap;font-weight:100 900;src:url("${v.replace(/^file:/, '')}")}`; return `"${n}"` };
  const m = fam(F.main, 'RSMain'), h = fam(F.head, 'RSHead');
  if (m) css += `body,body *:not(svg):not(path){font-family:${m},Cairo,sans-serif!important}`;
  if (h) css += `h1,h2,h3,h4,#ltitle{font-family:${h},${m || 'Cairo'},sans-serif!important}`;
  if (css) { const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st) } })();

/* ===== الوضع الليلي ===== */
let dark = LS.get('yj-theme') === 'dark';
function applyTheme() {
  const c = S.colors[dark ? 'dark' : 'light'], r = document.documentElement.style;
  ['catbg1', 'catbg2', 'catink'].forEach(k => r.removeProperty('--' + k));
  Object.entries(c).forEach(([k, v]) => r.setProperty('--' + k, v));
  /* لون اسم المتجر وسطره اللاتيني: لون مستقل لكل وضع إن اختير، وإلا ألوان الهوية */
  { const x = ((S.brandClr || {}).all || {})[dark ? 'dark' : 'light']; ['--brandc', '--latinc'].forEach(v => x ? r.setProperty(v, x) : r.removeProperty(v)) }
  /* بطاقة جهّزي مهرك: خلفيتها لون ثابت يختار من الاستوديو، ونصها يُحسب ليبقى واضحاً عليها */
  { const pe = $('#promo'), pb = S.promoBg || '#f5e2c9'; if (pe && hexRgb(pb)) { const lt = isLightHex(pb), ink = lt ? (isLightHex(S.colors.light.ink) ? '#2b1d14' : S.colors.light.ink) : (isLightHex(S.colors.dark.ink) ? S.colors.dark.ink : '#f5ead9');
    const mx = (x, y, t) => '#' + hexRgb(x).map((v, i) => Math.round(v + (hexRgb(y)[i] - v) * t).toString(16).padStart(2, '0')).join('');
    pe.style.background = pb; pe.style.setProperty('--pink', ink); pe.style.setProperty('--pmut', mx(ink, pb, .32)) } }
  /* v33: طول وعرض إعلان جهّزي مهرك كما يُضبطان في الاستوديو */
  { const pe = $('#promo'); if (pe) { const h = +S.promoH || 0, w = +S.promoW || 0, wo = w > 0 && w < 100; pe.style.minHeight = pe.style.height = h > 0 ? Math.max(120, Math.min(560, h)) + 'px' : ''; pe.style.width = wo ? `calc((100% - 40px) * ${Math.max(40, w) / 100})` : ''; pe.style.marginLeft = pe.style.marginRight = wo ? 'auto' : '' } }
  $('meta[name=theme-color]').content = c.bg; document.documentElement.classList.toggle('dk', dark);
  $('#theme').innerHTML = ic(dark ? 'sun' : 'moon');
}
$('#theme').onclick = () => { dark = !dark; LS.set('yj-theme', dark ? 'dark' : 'light'); applyTheme() };

/* ===== النوافذ (فتح/إغلاق مع منع تمرير الخلفية) ===== */
const stack = [];
/* كل نافذة تُفتح تظهر فوق ما قبلها */
function openOv(id) { const e = document.getElementById(id); if (!e.classList.contains('show')) { e.classList.add('show'); stack.push(id) } e.style.zIndex = 100 + stack.length; document.body.classList.add('lock'); }
function closeOv(id) {
  const e = document.getElementById(id); if (!e) return; e.classList.remove('show');
  const i = stack.lastIndexOf(id); if (i > -1) stack.splice(i, 1);
  if (!stack.length) document.body.classList.remove('lock');
  if (id === 'pop') Pop.reset();
  if (id === 'store') Store.stop();
  if (id === 'welcome') LS.set('yj-wel', '1');
  if (id === 'mahr') $('#mfoot').classList.remove('show');
}
document.addEventListener('click', e => {
  const c = e.target.closest('[data-close]'); if (c) { closeOv(c.closest('.ov,.sheet').id); return }
  if (e.target.classList && e.target.classList.contains('ov')) closeOv(e.target.id);
});
addEventListener('keydown', e => { if (e.key === 'Escape' && stack.length) { const id = stack[stack.length - 1]; id === 'mahr' ? Mahr.back() : closeOv(id) } });

/* ===== أكثر من بنر في الواجهة: تتحرك وحدها كل 5 ثوانٍ ويُسحب بينها باليد ===== */
const heroMore = () => ((S.hero || {}).more || []).filter(x => x && (x.img || nm(x.title || {}) || nm(x.sub || {})));
function heroTx() { const M = heroMore(); $$('[data-hm]').forEach(e => { const [k, f] = e.dataset.hm.split('.'), x = M[+k]; e.textContent = x ? nm(x[f] || {}) : ''; e.hidden = !e.textContent }) }
/* v33: البنرات المتعددة: سحب بالإصبع أو بالفأرة، والضغط على النقطة يفتح بنرها، والمعاينة تبقى على البنر الذي يُعدَّل */
function slideAuto(sl, dots) { const n = sl.children.length; let hold = 0; const idx = () => Math.round(Math.abs(sl.scrollLeft) / (sl.clientWidth || 1)), sg = () => getComputedStyle(sl).direction === 'rtl' ? -1 : 1;
  const mark = k => dots.forEach((d, j) => d.classList.toggle('on', j === k));
  const go = (k, now) => { k = Math.max(0, Math.min(n - 1, k)); hold = Date.now(); sl.scrollTo({ left: sg() * k * sl.clientWidth, behavior: now ? 'auto' : 'smooth' }); mark(k) };
  sl.addEventListener('scroll', () => mark(idx()), { passive: true });
  ['pointerdown', 'touchstart', 'wheel'].forEach(ev => sl.addEventListener(ev, () => { hold = Date.now() }, { passive: true }));
  dots.forEach((d, j) => { d.setAttribute('role', 'button'); d.setAttribute('aria-label', String(j + 1)); d.onclick = e => { e.preventDefault(); e.stopPropagation(); go(j) } });
  let pid = null, x0 = 0, s0 = 0, k0 = 0, moved = false;
  sl.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; pid = e.pointerId; x0 = e.clientX; s0 = sl.scrollLeft; k0 = idx(); moved = false; sl.style.scrollSnapType = 'none'; sl.style.scrollBehavior = 'auto'; sl.classList.add('drag') });
  const mv = e => { if (pid === null || e.pointerId !== pid) return; const d = e.clientX - x0; if (Math.abs(d) > 4) moved = true; sl.scrollLeft = s0 - d };
  const up = e => { if (pid === null || e.pointerId !== pid) return; pid = null; sl.classList.remove('drag'); sl.style.scrollSnapType = ''; sl.style.scrollBehavior = ''; const d = e.clientX - x0;
    if (Math.abs(d) < 40) return go(k0); go(d * sg() < 0 ? k0 + 1 : k0 - 1) };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  sl.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }, true);
  sl.addEventListener('dragstart', e => e.preventDefault());
  let K = window.__RS_HERO; if (K === -1) K = n - 1; if (K != null && K > 0 && K < n) { const j = () => { sl.style.scrollBehavior = 'auto'; sl.scrollLeft = sg() * K * sl.clientWidth; sl.style.scrollBehavior = ''; mark(K) }; j(); requestAnimationFrame(j); setTimeout(j, 80); setTimeout(j, 300); hold = Date.now() + 60000 }
  clearInterval(sl._t); sl._t = setInterval(() => { if (!sl.isConnected) return clearInterval(sl._t); if (Date.now() - hold < 7000 || document.hidden) return; sl.scrollTo({ left: sg() * ((idx() + 1) % n) * sl.clientWidth, behavior: 'smooth' }) }, 5000) }
function heroSlides() { const h = $('#hero'), M = heroMore(); if (!h || !M.length || h.dataset.ms) return; h.dataset.ms = 1;
  const sl = document.createElement('div'), first = document.createElement('div'); sl.className = 'hsl'; first.className = 'hsd'; while (h.firstChild) first.appendChild(h.firstChild); sl.appendChild(first);
  M.forEach((x, k) => { const d = document.createElement('div'); d.className = 'hsd'; d.innerHTML = `${x.img ? `<img src="${esc(drv(x.img))}" alt="" loading="lazy">` : ''}<div class="htxt"><h2 data-hm="${k}.title"></h2><p data-hm="${k}.sub"></p><button class="gbtn sm" type="button" data-hb="1"><span data-i="heroB">${esc(t('heroB'))}</span>${ic('chev')}</button></div>`; sl.appendChild(d) });
  h.appendChild(sl); h.classList.add('multi'); h.insertAdjacentHTML('beforeend', `<div class="hdots">${[0, ...M].map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>`);
  h.addEventListener('click', e => { if (e.target.closest('[data-hb]')) $('#catsT').scrollIntoView({ behavior: 'smooth', block: 'start' }) });
  heroTx(); slideAuto(sl, [...h.querySelectorAll('.hdots i')]) }
/* ===== الصفحة الرئيسية ===== */
function renderStatic() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = `${S.brand.ar} | ${S.brand.en}`;
  $('#lang').textContent = lang === 'ar' ? 'EN' : 'ع';
  $$('[data-i]').forEach(e => { e.textContent = t(e.dataset.i) }); heroTx();
  $('#brand').textContent = nm(S.brand); $('#brandLatin').textContent = S.brand.latin;
  $('#foot').textContent = S.footName != null ? S.footName : S.brand.latin; $('#year').textContent = S.year;
  $('#d1').textContent = nm(S.hours.dayFrom); $('#d2').textContent = nm(S.hours.dayTo);
  $('#h1').textContent = S.hours.from; $('#h2').textContent = S.hours.to;
  $('#gp').textContent = S.gold.price; $('#gch').textContent = S.gold.change + (/^\s*-/.test(S.gold.change) ? ' ▼' : ' ▲'); $('#gk').textContent = t('karat') + ' ' + S.gold.karat; $('#gt').textContent = nm(S.gold.updated); renderGold();
  $('#addr').innerHTML = ic('pin') + '<span>' + esc(nm(S.address)) + '</span>';
  $('#q').placeholder = '';
  renderCats(); renderRail(); if ($('#filter').classList.contains('show')) Filter.render();
  if ($('#mahr').classList.contains('show')) Mahr.render();
  if ($('#results').classList.contains('show')) Results.render();
}
function setupOnce() {
  $('#logo').src = S.logo; $('#logo').alt = S.brand.ar; $$('[data-logo]').forEach(i => i.src = S.logo);
  $('#heroImg').src = S.hero.img; $('#promoImg').outerHTML = pic(S.mahrPromoImg, 'set', 'id="promoImg"'); $('#welImg').src = S.welcome.img; $('#storeImg').src = S.storeImg;
  $('#addr').href = S.mapUrl;
  /* فيديو المحل: ملف mp4 إن وُجد، وإلا ريلز إنستجرام. يُحمَّل عند فتح النافذة فقط */
  const igId = (S.storeInstagram || '').match(/\/(?:p|reel)\/([\w-]+)/);
  const dvId = (S.storeVideo || '').match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/);
  $('#storeMedia').dataset.src = dvId ? 'dv' : S.storeVideo ? 'v' : igId ? 'ig' : '';
  $('#storeMedia').dataset.ig = dvId ? dvId[1] : igId ? igId[1] : '';
  $('#qwa').innerHTML = S.whatsappShow.map((n, i) => `<a class="qpill ${i ? 'alt' : ''}" href="https://wa.me/${S.whatsapp[i]}" target="_blank" rel="noopener">${n}</a>`).join('');
  $('#wed').innerHTML = S.weddings.map((w, i) => { const n = wedMore(w).length; return `<button type="button" data-w="${i}" ${w ? '' : 'disabled'}>${pic(w, 'bust')}${n ? `<span class="wn">${wedMore(w).some(m => m.type === 'video') ? '<svg class="i" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>' : '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>'}<b>${n + 1}</b></span>` : ''}</button>` }).join('');
  $('#heroBtn').onclick = () => $('#catsT').scrollIntoView({ behavior: 'smooth', block: 'start' }); heroSlides();
  $('#promo').onclick = () => Mahr.open();
  $('#gdet').onclick = () => { if (S.gold.detailsUrl) open(S.gold.detailsUrl, '_blank'); else location.href = waLink(t('inq') + ' ' + t('gi')) };
  $('#lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; LS.set('yj-lang', lang); Quick.set(null); renderStatic() };
}

/* ===== الأقسام ===== */
let curCat = (S.bars && S.bars.on && S.bars.start !== false && S.categories.some(c => c.key === (S.bars.cat || 'bars'))) ? (S.bars.cat || 'bars') : looksCat();
function renderCats() {
  $('#cats').innerHTML = S.categories.map(c => `<button type="button" class="cat ${c.key === curCat ? 'on' : ''}" data-c="${c.key}" style="${catSty(c)}">${c.img ? `<img class="ci" src="${c.img}" alt="" draggable="false">` : ic(c.icon, 'ci')}<span>${esc(nm(c))}</span><i class="orn"></i></button>`).join('');
}
$('#cats').addEventListener('click', e => { const b = e.target.closest('.cat'); if (!b) return; curCat = b.dataset.c; renderCats(); renderRail(); });

/* ===== الشريط: إطلالات أو نتائج بحث ===== */
const rail = $('#rail');
const lookName = (l, cat = curCat) => `${nm(CAT(cat).prefix || CAT('all').prefix)} ${nm(l)}`;
const lookItems = l => l.items.map(h => byId(h.id)).filter(Boolean);
function lookTotals(l) { const it = lookItems(l), w = Math.round(it.reduce((a, b) => a + (+b.weight || 0), 0) * 100) / 100; return { karat: it[0] ? it[0].karat : 21, weight: +l.weight > 0 ? +l.weight : w, price: +l.price > 0 ? +l.price : it.reduce((a, b) => a + (+b.price || 0), 0) } }
function renderRail() {
  let html = '', n = 0;
  const res = null; /* نتائج البحث لها شاشة مستقلة */
  $('#res').hidden = !res;
  if (res) {
    $('#resT').textContent = `${t('results')} (${res.length})`;
    n = res.length;
    html = res.length ? res.map(it => `<button type="button" class="card" data-item="${it.id}">${pic(firstImg(it), itIc(it))}${d3B(it)}<span class="ct">${esc(nm(it))}</span>${noGold(it) ? '' : `<span class="cw">${G(it.weight)}</span>`}<span class="cp">₪${fmt(it.price)}</span></button>`).join('')
      : `<div class="empty">${t('noRes')}</div>`;
  } else {
    const LC = looksCat(), mode = CAT(curCat).show || (curCat === LC ? 'looks' : 'items'), lim = Math.max(1, +S.railMax || 3);
    const list = mode === 'items' ? [] : S.looks.filter(l => curCat === LC || (l.cats || []).includes(curCat));
    const picks = mode === 'items' ? [] : (S.looksPick || []).map(byId).filter(i => i && (curCat === 'all' || i.cat === curCat));
    const pool = mode === 'looks' ? [] : catList(curCat), more = pool.length > lim ? pool.length - lim : 0;
    const its = picks.concat(pool.slice(0, lim));
    n = list.length + its.length + (more ? 1 : 0);
    html = n ? list.map(l => `<button type="button" class="card" data-look="${l.id}">${pic(l.img, CAT(curCat).icon, `style="object-position:${l.pos || '50% 50%'}"`)}<span class="cs">${Array(l.stars).fill(ic('star')).join('')}</span><span class="ct">${esc(lookName(l))}</span><span class="cw">${G(lookTotals(l).weight)}</span></button>`).join('') + its.map(it => `<button type="button" class="card" data-item="${it.id}">${pic(firstImg(it), itIc(it))}${offB(it)}<span class="ct">${esc(nm(it))}</span>${hasW(it) ? `<span class="cw">${G(it.weight)}</span>` : ''}<span class="cp">₪${fmt(it.price)}${it.was ? `<s>₪${fmt(it.was)}</s>` : ''}</span></button>`).join('') + (more ? moreCard(curCat, pool.slice(lim), more) : '')
      : `<div class="empty">${t('soon')}</div>`;
  }
  rail.innerHTML = html;
  $('#dots').innerHTML = n > 1 ? Array(n).fill('<i></i>').join('') : '';
  rail.scrollLeft = 0; Prox.reset();
  /* البطاقة المحددة في الإعدادات تبدأ في المنتصف كما في التصميم */
  const st0 = !res && curCat === looksCat() ? (S.railStart || 0) : 0, c0 = rail.querySelectorAll('.card')[st0];
  if (st0 && c0) requestAnimationFrame(() => { const r = rail.getBoundingClientRect(), q = c0.getBoundingClientRect(); rail.scrollLeft += (q.left + q.width / 2) - (r.left + r.width / 2) });
  setDot(); barsRender();
}
function setDot() {
  const d = $$('#dots i'); if (!d.length) return;
  const max = rail.scrollWidth - rail.clientWidth, pr = max > 0 ? Math.min(1, Math.abs(rail.scrollLeft) / max) : 0, k = Math.round(pr * (d.length - 1));
  d.forEach((x, i) => x.classList.toggle('on', i === k));
}
rail.addEventListener('scroll', () => requestAnimationFrame(setDot), { passive: true });

/* ===== السبائك: جدول الأوزان والعيار والسعر، وإرسال الاختيار للمحل ببطاقة (يُفعَّل من الاستوديو) ===== */
Object.assign(T.ar, { barsT: 'اختاري سبيكتك', barsS: 'حدّدي العيار والوزن ليظهر السعر', barsW: 'الوزن', barsG: 'سعر الغرام', barsP: 'السعر', barsQ: 'العدد', barsAsk: 'السعر عند الطلب', barsSend: 'أرسلي اختيارك للمحل', barsOrder: 'طلب سبيكة ذهب', barsBar: 'سبيكة', barsAt: 'السعر بتاريخ', barsAtT: 'الساعة', barsNote: 'يُثبَّت السعر عند تأكيد المحل.', barsNoteAsk: 'يرسل لك المحل السعر عند الطلب.', barsLive: 'حسب سعر الذهب اليوم', barsMsg: 'السلام عليكم، أرغب بطلب سبيكة ذهب:', barsGram: 'غ', barsTot: 'الإجمالي', bars360: 'حرّكي السبيكة بإصبعك' });
Object.assign(T.ar, { barsItem: 'المنتج' }); Object.assign(T.en, { barsItem: 'Product' });
Object.assign(T.en, { barsT: 'Choose your gold bar', barsS: 'Pick the karat and weight to see the price', barsW: 'Weight', barsG: 'Gram price', barsP: 'Price', barsQ: 'Qty', barsAsk: 'Price on request', barsSend: 'Send your choice to the shop', barsOrder: 'Gold bar order', barsBar: 'Bar', barsAt: 'Price on', barsAtT: 'at', barsNote: 'The price is fixed when the shop confirms.', barsNoteAsk: 'The shop will send you the price.', barsLive: 'Based on today’s gold price', barsMsg: 'Hello, I would like to order a gold bar:', barsGram: 'g', barsTot: 'Total', bars360: 'Drag to rotate' });
var BST = null;
function barsCfg() { const B = S.bars; return B && B.on ? B : null }
function barsKey() { const B = barsCfg(); return B ? (B.cat || 'bars') : '' }
function barsRows() { const B = barsCfg(); return ((B && B.rows) || []).filter(r => r && +r.w > 0 && r.on !== false) }
function barsKarats() { const B = barsCfg(), k = ((B && B.karats) || [24]).map(Number).filter(x => x > 0); return k.length ? k : [24] }
function barsGram(k) { const B = barsCfg() || {}, own = +((B.gram || {})['k' + k]); let g = B.src === 'own' && own > 0 ? own : (+S.gold.price || 0) * k / (+S.gold.karat || 21); g += +B.fee || 0; return g }
function barsRound(v) { const r = +((barsCfg() || {}).round) || 1; return Math.round(v / r) * r }
function barsFixed(r) { return r && +r.price > 0 ? +r.price : 0 }
function barsPrice(k, w, n, r) { if (barsFixed(r)) return barsFixed(r) * (n || 1); return barsRound(barsGram(k) * w + (+((r || {}).add) || 0)) * (n || 1) }
function barsAllFixed() { const rs = barsRows(); return rs.length > 0 && rs.every(barsFixed) }
function barsWL(r) { const n = barsName(r); if (n) return n + ' · ' + fmtW(r.w) + ' ' + t('barsGram'); const l = nm(r.label || {}); return fmtW(r.w) + ' ' + t('barsGram') + (l ? ' · ' + l : '') }
function barsImg(r) { const B = barsCfg() || {}, im = ((r && r.imgs) || []).filter(Boolean); return im[0] || (r && r.img) || B.img || 'assets/img/bar.jpg' }
function barsWhen() { const d = new Date(), hh = d.getHours(), mm = String(d.getMinutes()).padStart(2, '0'); return { date: `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`, time: lang === 'ar' ? `${hh % 12 || 12}:${mm} ${hh < 12 ? 'ص' : 'م'}` : `${hh % 12 || 12}:${mm} ${hh < 12 ? 'AM' : 'PM'}` } }
function bars3d() { const B = barsCfg(); return !!(B && B.model && B.d3 !== false) }
/* v45: منتج لكل وزن (اسم، صور، 360°، مبلغ إضافي) + إحصائيات المالك */
window.__ownHooks = 1;
const own = (k, id, name, x) => { try { window.__own && window.__own(k, id, name, x) } catch (e) { } };
const fmtW = n => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 });
function barsName(r) { return r ? nm(r.name || {}) : '' }
function barsId(r) { return r ? String(r.id || r.w) : '' }
function barsKeyOf(r) { return 'bar:' + barsId(r) }
function barsImgs(r) { const a = ((r && r.imgs) || []).filter(Boolean); return a.length ? a : [barsImg(r)] }
function barsModel(r) { const B = barsCfg(); if (r && r.model && r.d3 !== false) return r.model; return bars3d() ? B.model : '' }
function barsCur(r) { const id = barsKeyOf(r), n = barsWL(r); window.__ownCur = { id, name: n }; return { id, n } }
function barsLink(r) { const pu = pageUrl(); return pu ? pu + '#b=' + encodeURIComponent(barsId(r)) : '' }
let BSL = 0;
function barsTop(md, img, pics, NS, md2) {
  const mvOf = (src, ph) => `<model-viewer src="${esc(src)}" poster="${esc(drv(img))}" alt="${esc(t('barsBar'))}" camera-controls touch-action="pan-y" auto-rotate auto-rotate-delay="800" rotation-per-second="24deg" interaction-prompt="none" shadow-intensity="1.1" shadow-softness="0.9" exposure="1.15" environment-image="neutral" camera-orbit="-25deg 72deg 125%" min-camera-orbit="auto 15deg 50%" max-camera-orbit="auto 165deg 200%" field-of-view="30deg" loading="eager" reveal="auto"></model-viewer><span class="d3h">360° · ${t('bars360')}</span>`, mv = md ? mvOf(md) : '';
  if (NS <= 1) return md ? mv : pic(img, 'bar');
  return `<div class="btrack">${md ? `<div class="bsl s3d">${mv}</div>` : ''}${md2 ? `<div class="bsl s3d">${mvOf(md2, 1)}</div>` : ''}${pics.map(s => `<div class="bsl">${pic(s, 'bar')}</div>`).join('')}</div><button type="button" class="arr prev" data-bsn="-1" aria-label="prev">${ic('chev')}</button><button type="button" class="arr next" data-bsn="1" aria-label="next">${ic('chev')}</button><div class="bgd">${Array(NS).fill(0).map((x, k) => `<i class="${k ? '' : 'on'}" data-bs="${k}"></i>`).join('')}</div>`;
}
function barsSlide(k) { const d = $('#bars .btop.deck'); if (!d) return; const n = +d.dataset.n || 1; BSL = (k % n + n) % n; const tr = d.querySelector('.btrack'); tr.style.transform = `translateX(${(getComputedStyle(tr).direction === 'rtl' ? 1 : -1) * BSL * 100}%)`; d.querySelectorAll('.bgd i').forEach((x, j) => x.classList.toggle('on', j === BSL)); d.classList.toggle('on3d', !!d.querySelector('.s3d') && BSL === 0) }
function barsRender() {
  const box = $('#bars'); if (!box) return; const B = barsCfg(), K = barsKey();
  if (!B || curCat !== K) { box.hidden = true; box.innerHTML = ''; box.dataset.sig = ''; rail.hidden = false; $('#dots').hidden = false; return }
  const rows = barsRows(), ks = barsKarats(), ask = !!B.ask;
  if (!BST) BST = { k: ks.includes(+B.karat) ? +B.karat : ks[0], i: -1, n: 1 };
  if (!ks.includes(BST.k)) BST.k = ks[0]; if (BST.i >= rows.length) BST.i = -1; if (BST.i < 0 && rows.length) BST.i = Math.min(rows.length - 1, Math.max(0, +B.def || 0));
  /* السبائك بلا منتجات: يظهر القسم وحده بلا شريط فارغ */
  const hasIt = catList(K).length || S.looks.some(l => (l.cats || []).includes(K));
  rail.hidden = !hasIt; $('#dots').hidden = !hasIt;
  const r = rows[BST.i], g = Math.round(barsGram(BST.k)), md = barsModel(r), m3 = !!md, img = barsImg(r), ims = barsImgs(r), pics = m3 ? ((r && r.imgs) || []).filter(Boolean) : ims, md2 = m3 && r && r.model2 && r.d3 !== false ? r.model2 : '', NS = (m3 ? 1 : 0) + (md2 ? 1 : 0) + pics.length;
  box.hidden = false;
  /* الجزء العلوي (السبيكة 360° أو صورتها، والعنوان) يُرسم مرة واحدة كي لا يُعاد تحميل المجسّم مع كل اختيار */
  const sig = [md, md2, pics.join(','), img, nm(B.title), nm(B.sub), lang].join('|');
  if (box.dataset.sig !== sig) {
    if (m3) d3Lib();
    box.dataset.sig = sig;
    box.innerHTML = `<div class="bw"><div class="btop ${m3 ? 'is3d' : ''} ${NS > 1 ? 'deck' : ''}" data-n="${NS}">${barsTop(md, img, pics, NS, md2)}</div>
      <div class="bhd"><b>${esc(nm(B.title) || t('barsT'))}</b><small>${esc(nm(B.sub) || t('barsS'))}</small></div><div class="bdyn"></div></div>`;
  }
  box.querySelectorAll('.btop model-viewer').forEach(mv => { if (mv.__gl) return; mv.__gl = 1; mv.addEventListener('pointerdown', () => { const r0 = barsRows()[BST.i]; if (r0) { const c = barsCur(r0); own('view', c.id, c.n) } }); mv.addEventListener('load', () => { try { mv.model.materials.forEach(m => { const p = m.pbrMetallicRoughness; if (!p.baseColorTexture.texture && !p.metallicRoughnessTexture.texture && p.roughnessFactor >= .99) { p.setRoughnessFactor(.32); p.setMetallicFactor(1) } }) } catch (e) {} }) })
  $('#bars .bdyn').innerHTML = `
    <div class="blab"><span>${t('karatGold')}</span>${ask || barsAllFixed() ? '' : `<em>${t('barsG')} <b>₪${fmt(g)}</b></em>`}</div>
    <div class="bks">${ks.map(k => `<button type="button" class="${k === BST.k ? 'on' : ''}" data-bk="${k}">${k}</button>`).join('')}</div>
    <div class="blab"><span>${t('barsW')}</span></div>
    <div class="bwts ${ask ? 'ask' : ''}">${rows.map((x, k) => `<button type="button" class="${k === BST.i ? 'on' : ''}" data-bi="${k}"><b>${fmtW(x.w)} ${t('barsGram')}</b>${nm(x.label || {}) ? `<i>${esc(nm(x.label))}</i>` : ''}${ask ? '' : `<small>₪${fmt(barsPrice(BST.k, x.w, 1, x))}</small>`}</button>`).join('')}</div>
    ${r ? `<div class="bsum"><div class="bsi"><b>${barsName(r) ? '' : t('barsBar') + ' '}${esc(barsWL(r))} · ${t('karatGold')} ${BST.k}</b><small>${ask ? t('barsNoteAsk') : (B.src !== 'own' && !barsFixed(r) ? t('barsLive') + ' · ' : '') + t('barsNote')}</small></div>
      <div class="bq"><button type="button" data-bq="1" aria-label="+">+</button><b>${BST.n}</b><button type="button" data-bq="-1" aria-label="-">−</button></div>
      <div class="bpr">${ask ? `<b class="ask">${t('barsAsk')}</b>` : `<small>${t('barsTot')}</small><b>₪${fmt(barsPrice(BST.k, r.w, BST.n, r))}</b>`}</div></div>
    <div class="bacts"><button type="button" class="bsend" id="bsend">${ic('wa')}<span>${t('barsSend')}</span></button>${B.share ? `<button type="button" class="bshare" id="bshare" aria-label="${t('share')}">${ic('share')}</button>` : ''}</div>` : ''}`;
  const dk = box.querySelector('.btop.deck'); if (dk && !dk.__s) { dk.__s = 1; BSL = 0; let x0 = null; dk.addEventListener('pointerdown', e => { if (e.target.closest('model-viewer,.arr,.bgd')) return; x0 = e.clientX }); dk.addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) barsSlide(BSL + ((dx < 0) !== (getComputedStyle(dk).direction === 'rtl') ? 1 : -1)) }) }
}
function barsText(r, when) { const B = barsCfg(), ask = !!B.ask, L = [t('barsMsg'), '', `• ${barsName(r) ? t('barsItem') : t('barsBar')}: ${barsWL(r)}`, `• ${t('karatGold')}: ${BST.k}`, `• ${t('barsQ')}: ${BST.n}`];
  if (!ask) L.push(...(barsFixed(r) ? [] : [`• ${t('barsG')}: ${fmt(Math.round(barsGram(BST.k)))} ₪`]), `• ${t('barsTot')}: ${fmt(barsPrice(BST.k, r.w, BST.n, r))} ₪`, '', `${t('barsAt')} ${when.date} ${t('barsAtT')} ${when.time}`); else L.push(`• ${t('barsAsk')}`);
  return L.join('\n') }
async function barsCard(r, when) {
  try { await document.fonts.ready } catch (e) {}
  const B = barsCfg(), ask = !!B.ask;
  const load = s => new Promise(z => { if (!s) return z(null); const i = new Image(); i.crossOrigin = /^https?:/.test(s) ? 'anonymous' : null; i.onload = () => z(i); i.onerror = () => z(null); setTimeout(() => z(null), 4000); i.src = s });
  const C = S.colors.light, rtl = lang === 'ar', W = 1080, P = 60, [ph, logo] = await Promise.all([load(drv(barsImg(r))), load(S.logo)]), phH = ph ? 640 : 0, H = 300 + phH + 190 + 210 + 120 + 150;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
  const rr = (X, Y, w2, h, q) => { x.beginPath(); x.moveTo(X + q, Y); x.arcTo(X + w2, Y, X + w2, Y + h, q); x.arcTo(X + w2, Y + h, X, Y + h, q); x.arcTo(X, Y + h, X, Y, q); x.arcTo(X, Y, X + w2, Y, q); x.closePath() };
  const gg = x.createLinearGradient(0, 0, W, 0); gg.addColorStop(0, C.gold); gg.addColorStop(1, C.gold2 || C.gold);
  x.fillStyle = C.bg; x.fillRect(0, 0, W, H); rr(30, 30, W - 60, H - 60, 56); x.fillStyle = C.card; x.fill(); x.strokeStyle = C.gold; x.lineWidth = 4; x.stroke();
  x.direction = rtl ? 'rtl' : 'ltr'; x.textAlign = 'center';
  if (logo) { x.save(); x.beginPath(); x.arc(W / 2, 130, 72, 0, 7); x.clip(); x.drawImage(logo, W / 2 - 72, 58, 144, 144); x.restore(); x.beginPath(); x.arc(W / 2, 130, 74, 0, 7); x.strokeStyle = C.gold; x.lineWidth = 3; x.stroke() }
  x.fillStyle = C.mut; x.font = '700 30px Cairo, sans-serif'; x.fillText(nm(S.brand), W / 2, 240);
  x.fillStyle = C.ink; x.font = '800 50px Cairo, sans-serif'; x.fillText(barsName(r) ? (lang === 'ar' ? 'طلب ' : 'Order: ') + barsName(r) : t('barsOrder'), W / 2, 298, W - 2 * P - 40);
  let y = 330;
  if (ph) { const X = P + 15, w2 = W - 2 * P - 30, h = phH - 30; x.save(); rr(X, y, w2, h, 34); x.clip(); x.fillStyle = C.bg; x.fillRect(X, y, w2, h); const sc = (barsName(r) ? Math.min : Math.max)(w2 / ph.width, h / ph.height); x.drawImage(ph, X + w2 / 2 - ph.width * sc / 2, y + h / 2 - ph.height * sc / 2, ph.width * sc, ph.height * sc); x.restore(); y += phH }
  const cells = [[t('barsW'), fmtW(r.w) + ' ' + t('barsGram')], [t('karatGold'), String(BST.k)], [t('barsQ'), String(BST.n)]];
  const cw = (W - 2 * P - 30) / cells.length, bh = 150; rr(P + 15, y, W - 2 * P - 30, bh, 30); x.strokeStyle = C.line; x.lineWidth = 3; x.stroke();
  cells.forEach(([a, b], k) => { const cx = rtl ? W - P - 15 - cw * (k + .5) : P + 15 + cw * (k + .5); x.fillStyle = C.mut; x.font = '700 28px Cairo, sans-serif'; x.fillText(a, cx, y + 52, cw - 20); x.fillStyle = C.ink; x.font = '800 44px Cairo, sans-serif'; x.fillText(b, cx, y + 112, cw - 20);
    if (k) { const lx = rtl ? W - P - 15 - cw * k : P + 15 + cw * k; x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath(); x.moveTo(lx, y + 25); x.lineTo(lx, y + bh - 25); x.stroke() } });
  y += bh + 30;
  rr(P + 15, y, W - 2 * P - 30, 150, 34); x.fillStyle = C.bg; x.fill();
  if (ask) { x.fillStyle = C.gold2 || C.gold; x.font = '800 56px Cairo, sans-serif'; x.fillText(t('barsAsk'), W / 2, y + 95) }
  else { x.fillStyle = C.mut; x.font = '700 28px Cairo, sans-serif'; x.fillText(t('barsTot'), W / 2, y + 48); x.fillStyle = C.gold2 || C.gold; x.font = '800 62px Cairo, sans-serif'; x.direction = 'ltr'; x.fillText('₪ ' + fmt(barsPrice(BST.k, r.w, BST.n, r)), W / 2, y + 120); x.direction = rtl ? 'rtl' : 'ltr' }
  y += 180;
  x.fillStyle = C.mut; x.font = '700 28px Cairo, sans-serif';
  x.fillText((areaLine() ? areaLine() + ' · ' : '') + (ask ? t('barsNoteAsk') : `${barsFixed(r) ? '' : t('barsG') + ' ' + BST.k + ': ' + fmt(Math.round(barsGram(BST.k))) + ' ₪ · '}${t('barsAt')} ${when.date} ${t('barsAtT')} ${when.time}`), W / 2, y + 20, W - 2 * P - 40);
  if (!ask) { x.font = '600 26px Cairo, sans-serif'; x.fillText(t('barsNote'), W / 2, y + 62, W - 2 * P - 40) }
  y += 100; rr(P + 15, y, W - 2 * P - 30, 100, 50); x.fillStyle = gg; x.fill(); x.fillStyle = '#2b2219'; x.font = '800 38px Cairo, sans-serif';
  const num = (S.whatsappShow && S.whatsappShow[0]) || ''; x.fillText(t('pcOrder') + (num ? '  ·  \u200E' + num : ''), W / 2, y + 64, W - 2 * P - 80);
  let blob = null; try { blob = await new Promise(z => cv.toBlob(z, 'image/png')) } catch (e) {}
  return blob ? new File([blob], 'gold-bar.png', { type: 'image/png' }) : null;
}
document.addEventListener('click', async e => {
  const box = e.target.closest('#bars'); if (!box || !BST) return; const B = barsCfg(); if (!B) return;
  const k = e.target.closest('[data-bk]'), i = e.target.closest('[data-bi]'), q = e.target.closest('[data-bq]'), s = e.target.closest('#bsend'), sh = e.target.closest('#bshare'), gd = e.target.closest('[data-bs],[data-bsn]');
  if (gd) { barsSlide(gd.dataset.bs != null ? +gd.dataset.bs : BSL + +gd.dataset.bsn); return }
  if (k) { BST.k = +k.dataset.bk; barsRender(); return }
  if (i) { BST.i = +i.dataset.bi; barsRender(); const r = barsRows()[BST.i]; if (r) { const c = barsCur(r); own('view', c.id, c.n) } return }
  if (q) { BST.n = Math.max(1, Math.min(99, BST.n + +q.dataset.bq)); barsRender(); const r = barsRows()[BST.i]; if (r) { const c = barsCur(r); own('view', c.id, c.n) } return }
  if (sh) { const r = barsRows()[BST.i]; if (!r) return; const c = barsCur(r); own('view', c.id, c.n); Share.share({ title: c.n, img: drv(barsImg(r)), link: barsLink(r), text: c.n + ' — ' + nm(S.brand) }); return }
  if (s) { if (areaGate(() => s.click())) return; const r = barsRows()[BST.i]; if (!r) return; const c = barsCur(r); own('view', c.id, c.n); window.__ownCur.x = { qty: BST.n, amount: B.ask ? 0 : barsPrice(BST.k, r.w, BST.n, r) }; const when = barsWhen(), pre = filesOK() ? null : window.open('', '_blank'); toast(t('prepCard')); let f = null; try { f = await barsCard(r, when) } catch (x) {} await sendShop(barsText(r, when), [f], pre) }
});
window.__yjBars = () => { try { barsRender() } catch (e) { } };
window.__barsCard = async () => { const r = barsRows()[BST ? BST.i : 0]; if (!r) return null; return barsCard(r, barsWhen()) };


/* ===== اللمس الهادئ للشريط =====
   السكون افتراضي. اقتراب الإصبع/المؤشر من بطاقة يبرزها. السحب الأفقي يحرّك الشريط، والسحب العمودي يمرّر الصفحة ويعيد السكون.
   رفع الإصبع أو لمس أي فراغ يعيد كل البطاقات للسكون. */
const Prox = (() => {
  let act = -1, touching = false, inside = false, sx = 0, sy = 0, mdown = false, moved = false, lastDrag = 0, fromX = 0, fromS = 0;
  const cards = () => [...rail.querySelectorAll('.card')];
  const A = i => { if (i !== act) { act = i; cards().forEach((c, k) => c.classList.toggle('act', k === i)) } };
  const inRail = (x, y) => { const k = cards()[0]; if (!k) return false; const r = rail.getBoundingClientRect(), q = k.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= q.top - 14 && y <= q.bottom + 14 };
  const target = (x, y) => { if (!inRail(x, y)) return -1; const cs = cards(); let b = -1, d = 1e9; cs.forEach((c, i) => { const r = c.getBoundingClientRect(), m = Math.abs(x - (r.left + r.width / 2)); if (m < d) { d = m; b = i } }); return b };
  const busy = () => stack.length > 0;
  document.addEventListener('touchstart', e => { if (busy()) return; const p = e.touches[0]; sx = p.clientX; sy = p.clientY; touching = true; const i = target(sx, sy); inside = i >= 0; A(i) }, { passive: true });
  document.addEventListener('touchmove', e => { if (!touching || !inside || busy()) return; const p = e.touches[0], dx = p.clientX - sx, dy = p.clientY - sy;
    if ((Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) || !inRail(p.clientX, p.clientY)) { inside = false; A(-1); return }
    A(target(p.clientX, p.clientY)) }, { passive: true });
  ['touchend', 'touchcancel'].forEach(ev => document.addEventListener(ev, () => { touching = false; inside = false; setTimeout(() => A(-1), 120) }, { passive: true }));
  document.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || busy()) return; if (rail.contains(e.target)) { mdown = true; moved = false; fromX = e.clientX; fromS = rail.scrollLeft } else A(-1) });
  document.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || busy()) return;
    if (mdown) { const dx = e.clientX - fromX; if (Math.abs(dx) > 6) moved = true; rail.scrollLeft = fromS - dx; return }
    A(target(e.clientX, e.clientY)) });
  ['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, e => { if (e.pointerType === 'mouse' && mdown) { mdown = false; if (moved) lastDrag = Date.now() } }));
  rail.addEventListener('mouseleave', () => { if (!mdown) A(-1) });
  rail.addEventListener('click', e => { if (Date.now() - lastDrag < 300) { e.stopImmediatePropagation(); e.preventDefault() } }, true);
  rail.addEventListener('click', e => { const c = e.target.closest('.card'); if (!c) return; A(-1);
    if (c.dataset.more) { Results.openCat(c.dataset.more); return }
    if (c.dataset.look) Pop.openLook(S.looks.find(l => l.id === c.dataset.look)); else Pop.openItem(byId(c.dataset.item)) });
  return { reset: () => { act = -1; cards().forEach(c => c.classList.remove('act')) } };
})();

/* ===== سحب شريط الأقسام بالفأرة (اللمس يمرّر طبيعياً) ===== */
{
  const el = $('#cats'); let down = false, moved = false, x0 = 0, s0 = 0, last = 0;
  el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) { moved = true; el.classList.add('drag') } el.scrollLeft = s0 - dx });
  addEventListener('pointerup', () => { if (down && moved) last = Date.now(); down = false; el.classList.remove('drag') });
  el.addEventListener('click', e => { if (Date.now() - last < 250) { e.stopImmediatePropagation(); e.preventDefault() } }, true);
  el.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.shiftKey) { el.scrollLeft -= e.deltaY; e.preventDefault() } }, { passive: false });
}

/* ===== سحب شريط تبويبات "القطع المختارة" بالفأرة (يُعاد رسمه، لذا الاستماع على الحاوية) ===== */
{
  let el = null, moved = false, x0 = 0, s0 = 0, last = 0;
  document.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; el = e.target.closest('#mstep .tabs, .gtc, .cds'); if (el) { moved = false; x0 = e.clientX; s0 = el.scrollLeft } });
  addEventListener('pointermove', e => { if (!el) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) moved = true; el.scrollLeft = s0 - dx });
  addEventListener('pointerup', () => { if (el && moved) last = Date.now(); el = null });
  document.addEventListener('click', e => { if (Date.now() - last < 250 && e.target.closest('#mstep .tabs, .gtc, .cds')) { e.stopImmediatePropagation(); e.preventDefault() } }, true);
}

/* ===== أيقونات التواصل =====
   الضغط يفعّل الأيقونة: تنتقل للوسط وتكبر وتظهر فقاعتها. الضغط ثانية أو على أي فراغ يعيدها للسكون.
   أيقونة الموقع تفتح صورة المحل مع العنوان. */
(() => { const q = $('#quick'), hide = S.quickHide || [];
  hide.forEach(k => { const b = q.querySelector('.qb[data-q="' + k + '"]'); if (b) b.remove() });
  const PL = [['instagram.com', 'ig', 'Instagram'], ['tiktok.com', 'tt', 'TikTok'], ['youtu', 'yt', 'YouTube'], ['facebook.com', 'fb', 'Facebook'], ['fb.com', 'fb', 'Facebook'], ['snapchat.com', 'snap', 'Snapchat'], ['t.me', 'tg', 'Telegram'], ['telegram', 'tg', 'Telegram'], ['linkedin.com', 'li', 'LinkedIn'], ['x.com', 'xx', 'X'], ['twitter.com', 'xx', 'X'], ['wa.me', 'wa', 'WhatsApp'], ['mailto:', 'mail', 'Email'], ['tel:', 'phone', 'Phone']];
  const first = q.querySelector('.qp');
  (S.socials || []).filter(s => s && s.url).forEach(s => { const u = s.url.toLowerCase(), p = PL.find(x => u.includes(x[0])) || ['', 'link', '']; const a = document.createElement('a'); a.className = 'qb qs'; a.href = s.url; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', s.label || p[2] || 'link'); a.innerHTML = ic(p[1]); q.insertBefore(a, first) });
  if (q.querySelectorAll('.qb').length > 3) q.classList.add('many');
  if (!q.querySelector('.qb')) q.hidden = true;
})();
const Quick = (() => {
  const q = $('#quick'), btns = [...q.querySelectorAll('.qb[data-q]')], pops = {};
  q.querySelectorAll('.qp').forEach(p => pops[p.dataset.for] = p);
  let open = null;
  const set = k => {
    open = k; if (!btns.length) return;
    const ctr0 = b => b.offsetLeft + b.offsetWidth / 2, allq = [...q.querySelectorAll('.qb')], mid = allq.reduce((m, b) => Math.abs(ctr0(b) - q.offsetWidth / 2) < Math.abs(ctr0(m) - q.offsetWidth / 2) ? b : m), a = btns.find(b => b.dataset.q === k), ctr = b => b.offsetLeft + b.offsetWidth / 2, dx = a && a !== mid ? ctr(mid) - ctr(a) : 0;
    if (a) a.style.setProperty('--tx', dx + 'px'); mid.style.setProperty('--tx', -dx + 'px');
    mid.classList.toggle('sw', !!a && a !== mid); if (!a) btns.forEach(b => b.style.setProperty('--tx', '0px'));
    btns.forEach(b => { const on = b.dataset.q === k; b.classList.toggle('on', on); b.setAttribute('aria-expanded', on) });
    Object.keys(pops).forEach(n => pops[n].classList.toggle('show', n === k));
  };
  btns.forEach(b => b.addEventListener('click', () => {
    if (b.dataset.q === 'loc') { set(null); Store.open(); return }
    set(open === b.dataset.q ? null : b.dataset.q);
  }));
  /* اقتراب الإصبع أثناء السحب فوق الأيقونات يبرزها قليلاً دون فتحها */
  q.addEventListener('touchmove', e => { const p = e.touches[0], el = document.elementFromPoint(p.clientX, p.clientY), b = el && el.closest && el.closest('.qb'); btns.forEach(x => x.classList.toggle('near', x === b && !x.classList.contains('on'))) }, { passive: true });
  ['touchend', 'touchcancel'].forEach(ev => q.addEventListener(ev, () => btns.forEach(x => x.classList.remove('near')), { passive: true }));
  document.addEventListener('pointerdown', e => { if (open && !e.target.closest('.qb,.qp')) set(null) });
  addEventListener('resize', () => { if (open) set(open) });
  return { set };
})();

/* ===== نافذة العنوان (فيديو المحل) ===== */
/* ===== مزامنة سعر الذهب تلقائياً (إن فعّلتها في الاستوديو) =====
   سعر الأونصة العالمي بالدولار × سعر الشيكل ÷ 31.1035 غرام × (العيار ÷ 24) + هامش المحل للغرام.
   إن لم يتوفر الإنترنت أو تعذّر المصدر يبقى آخر سعر محفوظ ظاهراً كما هو. */
async function goldSpot() {
  const j = async u => { const c = new AbortController(), tm = setTimeout(() => c.abort(), 9000); try { const r = await fetch(u, { cache: 'no-store', signal: c.signal }); if (!r.ok) throw 0; return await r.json() } finally { clearTimeout(tm) } };
  try { const [a, b] = await Promise.all([j('https://api.gold-api.com/price/XAU'), j('https://open.er-api.com/v6/latest/USD')]); const v = +a.price * +b.rates.ILS; if (v > 0) return { oz: v, src: 'gold-api.com' } } catch (e) {}
  try { const d = await j('https://data-asg.goldprice.org/dbXRates/ILS'), v = +(d.items && d.items[0] && d.items[0].xauPrice); if (v > 0) return { oz: v, src: 'goldprice.org' } } catch (e) {}
  return null;
}
const goldGram = (oz, g) => Math.round(oz / 31.1034768 * (+g.karat || 21) / 24 + (+g.margin || 0));
async function goldLive() {
  const g = S.gold; if (!g || !g.sync || !navigator.onLine) return; const r = await goldSpot(); if (!r) return;
  const p = goldGram(r.oz, g), H = g.history || (g.history = []), prev = H.length > 1 ? H[H.length - 2] : +g.price;
  if (H.length) H[H.length - 1] = p; else H.push(p);
  const ch = prev ? (p - prev) / prev * 100 : 0, d = new Date(), hh = d.getHours(), mm = String(d.getMinutes()).padStart(2, '0');
  g.price = p; g.change = (ch >= 0 ? '+' : '') + ch.toFixed(1) + '%'; g.updated = { ar: `${hh % 12 || 12}:${mm} ${hh < 12 ? 'ص' : 'م'}`, en: `${hh % 12 || 12}:${mm} ${hh < 12 ? 'AM' : 'PM'}` };
  $('#gp').textContent = g.price; $('#gch').textContent = g.change + (ch < 0 ? ' ▼' : ' ▲'); $('#gt').textContent = nm(g.updated); renderGold();
}
/* مؤشر الذهب: يُرسم من S.gold.history داخل نصف البطاقة مع هوامش ثابتة */
function renderGold() {
  const H = S.gold.history || [], n = H.length; if (n < 2) { $('.gchart').hidden = true; return }
  $$('.gchart [data-i]').forEach(e => e.textContent = t(e.dataset.i));
  const mx = Math.max(...H), mn = Math.min(...H), pad = (mx - mn) * .18 || 1, top = mx + pad, bot = mn - pad;
  const X = i => i / (n - 1) * 100, Y = v => (top - v) / (top - bot) * 100;
  const pts = H.map((v, i) => `${X(i).toFixed(2)},${Y(v).toFixed(2)}`).join(' L');
  $('#gplot').innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4a964" stop-opacity=".42"/><stop offset="1" stop-color="#e8cfa8" stop-opacity="0"/></linearGradient></defs>
    ${[25, 50, 75].map(y => `<line x1="0" x2="100" y1="${y}" y2="${y}" class="gl"/>`).join('')}
    <path d="M${pts} V100 H0Z" fill="url(#gg)"/><path d="M${pts}" class="gline"/></svg>
    <span class="gdot" style="left:${X(n - 1)}%;top:${Y(H[n - 1])}%"></span><span class="gtag" style="top:${Y(H[n - 1])}%">${H[n - 1]}</span>`;
  $('#ghl').innerHTML = `${t('hi')} <b>${mx}</b> · ${t('lo')} <b>${mn}</b>`;
  /* محور الأيام: أول يوم ومنتصف المدة و"اليوم" */
  const d0 = new Date(), lab = i => { if (i === n - 1) return t('today'); const d = new Date(d0); d.setDate(d0.getDate() - (n - 1 - i)); return d.getDate() + '/' + (d.getMonth() + 1) };
  const mid = Math.round((n - 1) / 2); $('#gx').innerHTML = [0, mid, n - 1].map(i => `<span style="left:${X(i)}%">${lab(i)}</span>`).join('');
}

const Store = (() => {
  const m = $('#storeMedia');
  let ready = false;
  function prep() {
    if (ready) return; const k = m.dataset.src; if (!k) return; ready = true; m.classList.add('loading', 'k-' + k);
    if (k === 'v') m.innerHTML = `<video src="${S.storeVideo}" muted loop playsinline preload="auto"></video>`;
    else if (k === 'dv') m.innerHTML = `<iframe src="https://drive.google.com/file/d/${m.dataset.ig}/preview" title="video" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    else if (k === 'ig') m.innerHTML = `<iframe src="https://www.instagram.com/p/${m.dataset.ig}/embed/" title="Instagram" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    const f = m.firstElementChild, done = () => m.classList.remove('loading'); if (f) f.addEventListener(k === 'v' ? 'loadeddata' : 'load', done, { once: true }); setTimeout(done, 7000);
  }
  function open() { prep(); openOv('store'); const v = m.querySelector('video'); if (v) { try { v.currentTime = 0 } catch (e) { } v.play().catch(() => { }) } }
  /* يبدأ التجهيز عند اقتراب الإصبع أو المؤشر من زر الموقع، أو بعد ثوانٍ من فتح الصفحة */
  ['pointerenter', 'pointerdown', 'touchstart', 'focusin'].forEach(ev => { const b = document.querySelector('.qb[data-q="loc"]'); if (b) b.addEventListener(ev, prep, { passive: true, once: true }) });
  addEventListener('load', () => setTimeout(() => ('requestIdleCallback' in window ? requestIdleCallback(prep, { timeout: 3000 }) : prep()), 2500));
  return { open, prep, stop() { const v = m.querySelector('video'); if (v) v.pause() } };
})();

/* ===== نافذة الإطلالة / القطعة ===== */
const Pop = (() => {
  const box = $('#pbox'), focus = $('#focus'), slide = $('#islide');
  let look = null, item = null, timer = 0;
  const thumbs = () => {
    const list = look ? look.items.map(h => byId(h.id)).filter(Boolean) : [];
    $('#pthumbs').innerHTML = list.length > 1 || look ? list.map(it => `<button type="button" class="pth ${item && item.id === it.id ? 'on' : ''}" data-id="${it.id}" aria-label="${esc(nm(it))}">${ic(itIc(it))}</button>`).join('') : '';
  };
  function openLook(l) {
    look = l; item = null; box.classList.remove('showItem', 'focusing'); focus.classList.remove('on');
    const li = $('#lookImg'); box.style.setProperty('--r', l.ratio || .56);
    li.onload = () => { if (li.naturalWidth) box.style.setProperty('--r', (li.naturalWidth / li.naturalHeight).toFixed(4)) };
    li.src = l.img || ''; if (li.complete && li.naturalWidth) box.style.setProperty('--r', (li.naturalWidth / li.naturalHeight).toFixed(4)); $('#look').classList.toggle('noimg', !l.img); look.cat = curCat;
    const tt = lookTotals(l);
    $('#lstars').innerHTML = Array(5).fill(0).map((_, i) => `<span style="opacity:${i < l.stars ? 1 : .35}">${ic('star')}</span>`).join('') + `<small>(${l.reviews} ${t('rev')})</small>`;
    $('#ltitle').textContent = lookName(l);
    $('#lspec').innerHTML = `<div><span>${t('karat')}</span><b>${tt.karat}</b></div><div><span>${t('weight')}</span><b>${G(tt.weight)}</b></div><div><span>${t('price')}</span><b>${fmt(tt.price)}</b></div>`;
    $('#lhots').innerHTML = l.items.map(h => `<button type="button" class="hot" data-id="${h.id}" style="left:${(h.dot || [h.x + 10])[0]}%;top:${(h.dot || [0, h.y])[1]}%" aria-label="${esc(nm(byId(h.id)))}"></button>`).join('');
    thumbs(); openOv('pop');
    const tn = $('#pthumbs').children.length, tp = tn ? 58 + tn * 54 + 12 : 170; $('#ltitle').style.top = tp + 'px'; $('#ltitle').style.maxHeight = `calc(100% - ${tp + 30}px)`;
  }
  function openItem(it) { if (isPkg(it) || isCardIt(it) || isSilver(it)) return Mahr.det(it.id, 'browse'); look = null; box.style.setProperty('--r', .62); showItem(it); $('#pthumbs').innerHTML = ''; openOv('pop') }
  function focusOn(id) {
    const h = look && look.items.find(x => x.id === id); if (!h) return;
    clearTimeout(timer);
    box.classList.remove('showItem'); item = byId(id); thumbs();
    /* إطار التركيز فوق القطعة: يُحسب من مكانها على الصورة الظاهرة.
       نضبط نسبة النافذة من الصورة أولاً: إن كانت الصورة محمّلة مسبقاً (كما في معاينة الاستوديو) يُحسب الإطار قبل حدث التحميل فيخرج عن مكانه */
    { const im0 = $('#lookImg'); if (im0.naturalWidth) box.style.setProperty('--r', (im0.naturalWidth / im0.naturalHeight).toFixed(4)) }
    const img = $('#lookImg'), W = box.clientWidth, H = box.clientHeight, iw = img.naturalWidth || 3, ih = img.naturalHeight || 4;
    const sc = Math.max(W / iw, H / ih), dw = iw * sc, dh = ih * sc, ox = (W - dw) / 2, oy = (H - dh) / 2;
    const cx = ox + dw * h.x / 100, cy = oy + dh * h.y / 100, s = Math.max(70, W * (h.box || 30) / 100);
    /* الإطار فوق القطعة تماماً كما حُدّد في الاستوديو (يبقى داخل الصورة فقط)، وزرّا السهم والإغلاق يدخلان إلى داخله قرب الحواف */
    const L = Math.min(Math.max(cx - s / 2, 0), Math.max(0, W - s)), T = Math.min(Math.max(cy - s / 2, 0), Math.max(0, H - s)), e = 30;
    Object.assign(focus.style, { left: L + 'px', top: T + 'px', width: s + 'px', height: s + 'px' });
    /* الدائرتان خارج الإطار دائماً: إن لم يبقَ مكان في الزاوية تنتقل الدائرة إلى جانب الإطار أو أسفله، ولا تدخل إلا إن لم يبقَ أي مكان */
    const side = (top, bot, left, right) => top && left ? '' : left ? 'l' : top ? 't' : bot ? 'b' : right ? 'r' : 'in';
    const fo = side(T >= e, T + s <= H - e, L >= e, L + s <= W - e), fx = side(T + s <= H - e, T >= e, L + s <= W - e, L >= e);
    focus.className = focus.className.replace(/\s?f[ox]-\w+/g, '') + (fo ? ' fo-' + fo : '') + (fx ? ' fx-' + fx : '');
    box.classList.add('focusing'); focus.classList.add('on');
  }
  /* إغلاق التركيز فقط والعودة لصورة الإطلالة */
  function unfocus() { item = null; box.classList.remove('focusing'); focus.classList.remove('on'); thumbs() }
  /* فيديو المنتج: ملف مرفوع، أو رابط Drive (مشغّل Drive)، أو يوتيوب */
  function showItem(it) {
    item = it; clearTimeout(timer); window.__ownCur = { id: 'item:' + it.id, name: nm(it) }; own('view', 'item:' + it.id, nm(it));
    const imgs = it.imgs && it.imgs.length ? it.imgs : (look && look.img ? [look.img] : ['']);
    slide.innerHTML = imgs.map(s => `<div class="isl">${pic(s, itIc(it), frameCss(s))}</div>`).join('') + (it.video ? `<div class="isl vsl">${yVid(it.video)}</div>` : '');
    const sr = look || it; $('#istars').innerHTML = sr.stars ? $('#lstars').innerHTML && look ? $('#lstars').innerHTML : Array(5).fill(0).map((_, i) => `<span style="opacity:${i < sr.stars ? 1 : .35}">${ic('star')}</span>`).join('') + (sr.reviews ? `<small>(${sr.reviews} ${t('rev')})</small>` : '') : '';
    slide.scrollLeft = 0;
    $('#iname').textContent = nm(it);
    $('#ispec').innerHTML = `<div><span>${t('weight')}</span><b>${G(it.weight)}</b></div><div><span>${t('karatGold')}</span><b>${it.karat || '—'}</b></div><div><span>${t('price')}</span><b>${fmt(it.price)}${it.was ? `<s class="was">${fmt(it.was)}</s>` : ''}</b></div>`;
    if (noGold(it)) $('#ispec').innerHTML = `<div><span>${t('gType')}</span><b>${esc(nm(gtOf(it)))}</b></div><div><span>${t('price')}</span><b>${fmt(it.price)}${it.was ? `<s class="was">${fmt(it.was)}</s>` : ''}</b></div>`;
    $('#ispec').classList.toggle('two', noGold(it));
    slide.parentNode.querySelectorAll(':scope > .offb').forEach(x => x.parentNode.removeChild(x)); slide.insertAdjacentHTML('afterend', offB(it));
    $('#iwa').href = waLink(`${t('inq')} ${nm(it)} — ${noGold(it) ? nm(gtOf(it)) : G(it.weight) + ' — ' + t('karat') + ' ' + it.karat}\n${absImg(firstImg(it))}`.trim());
    { const nS = imgs.length + (it.video ? 1 : 0); $('#idots').innerHTML = nS > 1 ? Array(nS).fill('<i></i>').join('') : '' }
    box.classList.add('showItem'); box.classList.remove('focusing'); focus.classList.remove('on');
    thumbs(); sync();
  }
  const idx = () => Math.round(Math.abs(slide.scrollLeft) / (slide.clientWidth || 1));
  const sign = () => getComputedStyle(slide).direction === 'rtl' ? -1 : 1;
  const go = d => { const n = slide.children.length, i = Math.max(0, Math.min(n - 1, idx() + d)); slide.scrollTo({ left: sign() * i * slide.clientWidth, behavior: 'smooth' }) };
  function sync() { const i = idx(), n = slide.children.length; $$('#idots i').forEach((d, k) => d.classList.toggle('on', k === i)); $('#iprev').disabled = i <= 0; $('#inext').disabled = i >= n - 1; $('#iprev').hidden = $('#inext').hidden = n < 2 }
  slide.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  $('#iprev').onclick = () => go(-1); $('#inext').onclick = () => go(1);
  $('#pthumbs').addEventListener('click', e => { const b = e.target.closest('.pth'); if (!b) return;
    if (item && item.id === b.dataset.id) { box.classList.remove('showItem'); unfocus(); return }
    if (!look) return; focusOn(b.dataset.id) });
  $('#fOpen').onclick = () => { if (item) showItem(item) };
  $('#fClose').onclick = unfocus;
  $('#lhots').addEventListener('click', e => { const b = e.target.closest('.hot'); if (b) focusOn(b.dataset.id) });
  $('#ishare').onclick = () => { if (item) window.__ownCur = { id: 'item:' + item.id, name: nm(item) }; const it = item, im = firstImg(it) || (look && look.img); sharePc(it, { img: im }, (card, prev) => Share.share({ title: nm(it), img: prev, card, pc: 1, link: Share.linkFor('p', it.id) })) };
  $('#iwa').onclick = e => { e.preventDefault(); if (item) window.__ownCur = { id: 'item:' + item.id, name: nm(item) }; const it = item, im = firstImg(it) || (look && look.img); sharePc(it, { img: im }, (card, prev) => Share.wa({ title: nm(it), img: prev, card, pc: 1, link: Share.linkFor('p', it.id), shopText: `${t('inq')} ${nm(it)} — ${noGold(it) ? nm(gtOf(it)) : G(it.weight) + ' — ' + t('karat') + ' ' + it.karat} — ${fmt(it.price)} ₪` })) };
  function state() { const sh = $('#pop').classList.contains('show'); return sh ? { look: look && look.id, item: item && item.id, show: box.classList.contains('showItem'), focus: box.classList.contains('focusing'), j: idx() } : null }
  function restore(s, j) { if (!s) return; const l = s.look && S.looks.find(x => x.id === s.look), it = s.item && byId(s.item);
    if (l) { openLook(l); if (it && s.show) showItem(it); else if (it && s.focus) { const im = $('#lookImg'); const f = () => focusOn(it.id); im.complete ? f() : im.addEventListener('load', f, { once: true }) } }
    else if (it) openItem(it); else return;
    const jj = j != null ? j : s.j; if (jj) { slide.style.scrollBehavior = 'auto'; slide.scrollLeft = sign() * jj * slide.clientWidth; slide.style.scrollBehavior = ''; sync() } }
  return { state, restore, openLook, openItem, reset() { clearTimeout(timer); look = item = null; box.classList.remove('showItem', 'focusing'); focus.classList.remove('on') } };
})();

/* ===== المشاركة =====
   - على موقع مرفوع (https): قائمة مشاركة الجهاز (واتساب، إنستجرام، فيسبوك...) مع الصورة والنص ورابط يفتح الموقع على القطعة نفسها.
   - على ملف محلي أو متصفح لا يدعمها: نافذة بديلة (واتساب، فيسبوك، تيليجرام، نسخ الرابط) بدل نافذة الجهاز.
     ملاحظة: بعض المتصفحات على ويندوز تُسقط الصفحة إن طُلبت مشاركة الجهاز من ملف محلي، لذا لا نطلبها هناك أبداً. */
const Share = (() => {
  const nativeOK = () => window.isSecureContext && location.protocol !== 'file:' && typeof navigator.share === 'function';
  /* على الموقع المنشور: رابط القطعة يفتح صفحة صغيرة s/p-xxx.html فيها صورة بطاقتها، فيعرضها واتساب وفيسبوك تحت الرسالة، ثم تنقل الزائر للقطعة نفسها */
  const linkFor = (k, v) => { const pu = pageUrl(); if (!pu) return ''; if (S.ogPages && (k === 'p' || k === 'w')) return pu.replace(/[^/]*$/, '') + 's/' + k + '-' + String(v).replace(/[^A-Za-z0-9_-]/g, '_') + '.html'; return `${pu}#${k}=${encodeURIComponent(v)}` };
  const msg = (title, link) => `${title} — ${nm(S.brand)}${link ? '\n' + link : ''}`;
  async function copy(txt) {
    try { if (window.isSecureContext && navigator.clipboard) { await navigator.clipboard.writeText(txt); toast(t('copied')); return } } catch (e) {}
    const ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast(t('copied')) } catch (e) { toast(txt) } ta.remove();
  }
  function sheet(title, img, html, note) {
    $('#shT').textContent = title; const im = $('#shImg'); im.hidden = !img; if (img) im.src = img;
    $('#shBody').innerHTML = html; $('#shNote').textContent = note || ''; $('#shNote').hidden = !note; openOv('shs');
  }
  const opt = (href, icon, label, cls = '') => `<a class="shopt ${cls}" href="${href}" target="_blank" rel="noopener">${ic(icon)}<span>${label}</span></a>`;
  /* مشاركة عامة: صورة + نص + رابط */
  async function share({ title, img, link, text: tx, card, pc }) {
    { const c = window.__ownCur || {}; own('share', c.id || null, c.name || title || null) }
    const text = tx ? tx + (link ? '\n' + link : '') : msg(title, link);
    if (nativeOK()) {
      try {
        if ((card || img) && navigator.canShare) { const b = card || await (await fetch(img)).blob(), f = card || new File([b], 'younis-jewelry.jpg', { type: b.type || 'image/jpeg' });
          if (navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title, text }); return } }
      } catch (e) { if (e && e.name === 'AbortError') return }
      try { await navigator.share(link ? { title, text: tx || msg(title, ''), url: link } : { title, text }); return } catch (e) { if (e && e.name === 'AbortError') return }
    }
    const u = encodeURIComponent;
    sheet(t('share'), img,
      opt(`https://wa.me/?text=${u(text)}`, 'wa', t('shWa'), 'wa') +
      (link ? opt(`https://www.facebook.com/sharer/sharer.php?u=${u(link)}`, 'fb', 'Facebook') + opt(`https://t.me/share/url?url=${u(link)}&text=${u(msg(title, ''))}`, 'tg', 'Telegram') : '') +
      `<button type="button" class="shopt" id="shCopy">${ic('link')}<span>${t(link ? 'copyLink' : 'copyText')}</span></button>` + (card ? `<button type="button" class="shopt big" id="shSave">${ic('down')}<span>${t(pc ? 'savePc' : 'saveGift')}</span></button>` : ''),
      card ? t(pc ? 'pcNote' : 'giftCardNote') : link ? t('shNoteIg') : t('shNoteLocal'));
    $('#shCopy').onclick = () => copy(link || text); $('#shImg').classList.toggle('gcard', !!card); if (card) $('#shSave').onclick = () => saveFileX(card);
  }
  /* زر واتساب: إرسال للمحل (طلب/استفسار) أو مشاركة مع صديقة */
  function wa({ title, img, link, shopText, friendText, card, pc }) {
    const shopTx = `${shopText}${link ? '\n' + link : ''}`, shop = waLink(shopTx);
    sheet(t('waWho'), img, (card ? `<button type="button" class="shopt wa big" id="shShop">${ic('wa')}<span>${t('waShop')}</span></button>` : opt(shop, 'wa', t('waShop'), 'wa big')) + `<button type="button" class="shopt big" id="shFriend">${ic('share')}<span>${t('waFriend')}</span></button>` + (card ? `<button type="button" class="shopt big" id="shSave">${ic('down')}<span>${t(pc ? 'savePc' : 'saveGift')}</span></button>` : ''),
      card ? t(pc ? 'pcNote' : 'giftCardNote') : link ? t('waNote') : t('shNoteLocal')); $('#shImg').classList.toggle('gcard', !!card); if (card) $('#shSave').onclick = () => saveFileX(card);
    $('#shFriend').onclick = () => { closeOv('shs'); share({ title, img, link, text: friendText, card, pc }) };
    if (card) $('#shShop').onclick = () => { if (areaGate(() => $('#shShop') && $('#shShop').click())) return; closeOv('shs'); sendShop(shopTx, [card]) };
    else { const a = $('#shBody .shopt.wa'); if (a) a.addEventListener('click', e => { if (areaGate(() => a.click())) { e.preventDefault(); return } a.href = waLink(withArea(shopTx)); const c = window.__ownCur || {}; own('order', c.id || null, c.name || title || null) }) }
  }
  return { share, wa, linkFor };
})();
async function saveFileX(f) {
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return } } catch (e) { if (e && e.name === 'AbortError') return }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.parentNode.removeChild(a); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast(t('saved'));
}
async function shareIt(title, img, link) { return Share.share({ title, img, link }) }

/* ===== بطاقة المنتج عند مشاركته (مثل بطاقات الهدايا والميزانية): الشعار، الصورة، الاسم، العيار، الوزن، السعر ===== */
Object.assign(T.ar, { pickShop: 'اختاري واتساب ثم محادثة المحل، فتصله الرسالة مع البطاقة', attachCard: 'حُفظت البطاقة على جهازك، أرفقيها في محادثة المحل مع الرسالة', prepCard: 'جارٍ تجهيز البطاقة…' }); Object.assign(T.en, { pickShop: 'Choose WhatsApp, then the shop chat; the message goes with the card', attachCard: 'The card was saved to your device; attach it in the shop chat with the message', prepCard: 'Preparing the card…' });
Object.assign(T.ar, { savePc: T.ar.savePc || 'حفظ بطاقة القطعة كصورة', pcNote: T.ar.pcNote || 'تُرسل القطعة كبطاقة فيها صورتها ووزنها وسعرها. على الجوال تُرسل مباشرة، ومن الكمبيوتر احفظيها ثم أرفقيها في واتساب.', pcOrder: T.ar.pcOrder || 'اطلبيها عبر واتساب' });
Object.assign(T.en, { savePc: T.en.savePc || 'Save the piece card as an image', pcNote: T.en.pcNote || 'The piece is sent as a card with its photo, weight and price. On a phone it is sent directly; on a computer save it and attach it in WhatsApp.', pcOrder: T.en.pcOrder || 'Order on WhatsApp' });
async function prodCard(it, o = {}) {
  try { await document.fonts.ready } catch (e) {}
  const load = s => new Promise(z => { if (!s) return z(null); const i = new Image(); i.crossOrigin = /^https?:/.test(s) ? 'anonymous' : null; i.onload = () => z(i); i.onerror = () => z(null); setTimeout(() => z(null), 4000); i.src = s });
  const C = S.colors.light, rtl = lang === 'ar', W = 1080, P = 60, src = o.img || firstImg(it), [ph, logo] = await Promise.all([load(src ? drv(src) : ''), load(S.logo)]), phH = ph ? 860 : 0;
  const w = o.w != null ? o.w : it.weight, pr = o.price != null ? o.price : it.price, gold = !noGold(it), showW = hasW(it) && +w > 0;
  const H = 250 + phH + 150 + 170 + 190 + (it.was ? 28 : 0);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
  const rr = (X, Y, w2, h, q) => { x.beginPath(); x.moveTo(X + q, Y); x.arcTo(X + w2, Y, X + w2, Y + h, q); x.arcTo(X + w2, Y + h, X, Y + h, q); x.arcTo(X, Y + h, X, Y, q); x.arcTo(X, Y, X + w2, Y, q); x.closePath() };
  const gg = x.createLinearGradient(0, 0, W, 0); gg.addColorStop(0, C.gold); gg.addColorStop(1, C.gold2 || C.gold);
  x.fillStyle = C.bg; x.fillRect(0, 0, W, H); rr(30, 30, W - 60, H - 60, 56); x.fillStyle = C.card; x.fill(); x.strokeStyle = C.gold; x.lineWidth = 4; x.stroke();
  x.direction = rtl ? 'rtl' : 'ltr';
  if (logo) { x.save(); x.beginPath(); x.arc(W / 2, 130, 72, 0, 7); x.clip(); x.drawImage(logo, W / 2 - 72, 58, 144, 144); x.restore(); x.beginPath(); x.arc(W / 2, 130, 74, 0, 7); x.strokeStyle = C.gold; x.lineWidth = 3; x.stroke() }
  x.textAlign = 'center'; x.fillStyle = C.mut; x.font = '700 30px Cairo, sans-serif'; x.fillText(nm(S.brand), W / 2, 240);
  let y = 265;
  if (ph) { const X = P + 15, w2 = W - 2 * P - 30, h = phH - 30; x.save(); rr(X, y, w2, h, 34); x.clip(); x.fillStyle = C.bg; x.fillRect(X, y, w2, h);
    const sc = Math.max(w2 / ph.width, h / ph.height); x.drawImage(ph, X + w2 / 2 - ph.width * sc / 2, y + h / 2 - ph.height * sc / 2, ph.width * sc, ph.height * sc); x.restore();
    if (it.was) { const tx = (it.offer && it.offer.label && nm(it.offer.label)) || t('offer'), pc = '-' + Math.round((1 - it.price / it.was) * 100) + '%'; x.font = '800 30px Cairo, sans-serif'; const bw = x.measureText(tx + '  ' + pc).width + 56, bx = rtl ? X + w2 - bw - 24 : X + 24;
      rr(bx, y + 24, bw, 60, 30); x.fillStyle = '#b3261e'; x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(tx + '  ' + pc, bx + bw / 2, y + 65) }
    y += phH }
  x.textAlign = 'center'; x.fillStyle = C.ink; x.font = '800 58px Cairo, sans-serif'; x.fillText(nm(it), W / 2, y + 70, W - 2 * P - 40); y += 120;
  /* الخانات: العيار، الوزن، السعر */
  const cells = []; if (gold && it.karat) cells.push([t('karatGold'), String(it.karat)]); else if (noGold(it)) cells.push([t('gType'), nm(gtOf(it))]);
  if (showW) cells.push([t('weight'), G(w)]); cells.push([t('price'), fmt(pr)]);
  const cw = (W - 2 * P - 30) / cells.length, bh = it.was ? 178 : 150; rr(P + 15, y, W - 2 * P - 30, bh, 30); x.strokeStyle = C.line; x.lineWidth = 3; x.stroke();
  cells.forEach(([a, b], k) => { const cx = rtl ? W - P - 15 - cw * (k + .5) : P + 15 + cw * (k + .5); x.textAlign = 'center'; x.fillStyle = C.mut; x.font = '700 28px Cairo, sans-serif'; x.fillText(a, cx, y + 52, cw - 20);
    x.fillStyle = k === cells.length - 1 ? (C.gold2 || C.gold) : C.ink; x.font = '800 44px Cairo, sans-serif'; x.direction = 'ltr'; x.fillText(b, cx, y + 112, cw - 20); x.direction = rtl ? 'rtl' : 'ltr';
    if (k === cells.length - 1 && it.was) { x.font = '600 26px Cairo, sans-serif'; x.fillStyle = C.mut; const ws = fmt(it.was), ww = x.measureText(ws).width; x.direction = 'ltr'; x.fillText(ws, cx, y + 152); x.direction = rtl ? 'rtl' : 'ltr'; x.strokeStyle = C.mut; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - ww / 2, y + 143); x.lineTo(cx + ww / 2, y + 143); x.stroke() }
    if (k) { const lx = rtl ? W - P - 15 - cw * k : P + 15 + cw * k; x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath(); x.moveTo(lx, y + 25); x.lineTo(lx, y + bh - 25); x.stroke() } });
  y += bh + 40; rr(P + 15, y, W - 2 * P - 30, 100, 50); x.fillStyle = gg; x.fill(); x.fillStyle = '#2b2219'; x.font = '800 38px Cairo, sans-serif'; x.textAlign = 'center';
  const num = (S.whatsappShow && S.whatsappShow[0]) || ''; x.fillText(t('pcOrder') + (num ? '  ·  \u200E' + num : ''), W / 2, y + 64, W - 2 * P - 80);
  let blob = null; try { blob = await new Promise(r => cv.toBlob(r, 'image/png')) } catch (e) {}
  return blob ? new File([blob], 'piece-card.png', { type: 'image/png' }) : null;
}
/* مشاركة قطعة ككرت: تُرسم البطاقة ثم تُفتح المشاركة بها، وإن تعذّر الرسم تُشارك الصورة كما كانت */
async function sharePc(it, o, fn) { let card = null; try { card = await prodCard(it, o) } catch (e) {} const prev = card ? URL.createObjectURL(card) : (o.img || firstImg(it)); fn(card, prev) }
/* للاستوديو عند التصدير: صورة بطاقة القطعة (JPG خفيفة) تُحفظ مع الموقع لتظهر تحت الرابط في واتساب */
window.__ogCard = async id => { const it = byId(id); if (!it) return ''; const l0 = lang; lang = 'ar'; let f = null; try { f = await prodCard(it, {}) } finally { lang = l0 } if (!f) return ''; const bm = await createImageBitmap(f), W = 600, H = Math.round(bm.height * W / bm.width), cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.drawImage(bm, 0, 0, W, H); return cv.toDataURL('image/jpeg', .86) + '|' + W + 'x' + H };

/* ===== أمهر العرسان ===== */
/* كل مهر يمكن أن يكون معرضاً: صورته + صور من زوايا أخرى + فيديو (رفع أو رابط يوتيوب/درايف/mp4) */
const wedMore = src => ((S.wedMore || {})[src] || []).filter(m => m && m.src);
const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{6,})/); return m && m[1] };
const drvId = u => { const m = String(u || '').match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/); return m && m[1] };
function wedSlide(m) { const s = m.src || '';
  if (m.type !== 'video') return `<div class="wgi"><img src="${esc(drv(s))}" alt="" draggable="false"></div>`;
  const y = ytId(s), d = drvId(s);
  if (y) return `<div class="wgi"><iframe data-src="https://www.youtube.com/embed/${y}?playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
  if (d) return `<div class="wgi"><iframe data-src="https://drive.google.com/file/d/${d}/preview" allow="autoplay" allowfullscreen></iframe></div>`;
  if (/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(s) || !/^https?:/i.test(s)) return `<div class="wgi"><video src="${esc(s)}" ${m.cover ? `poster="${esc(m.cover)}"` : ''} controls playsinline preload="metadata"></video></div>`;
  return `<div class="wgi"><a href="${esc(s)}" target="_blank" rel="noopener">${m.cover ? `<img src="${esc(m.cover)}" alt="">` : ''}<span>▶</span></a></div>` }
function wedGal(src) {
  const old = $('#lbG'); if (old) { old.querySelectorAll('video').forEach(v => v.pause()); old.remove() }
  const more = wedMore(src); $('#lbImg').style.display = more.length ? 'none' : ''; if (!more.length) return;
  const L1 = [{ type: 'image', src }, ...more], g = document.createElement('div'); g.id = 'lbG';
  g.innerHTML = `<div class="wgs">${L1.map(wedSlide).join('')}</div><button type="button" class="wgar p" aria-label="prev">${ic('chev')}</button><button type="button" class="wgar n" aria-label="next">${ic('chev')}</button><div class="wgd">${L1.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>`;
  $('#lbImg').insertAdjacentElement('afterend', g);
  const sc = g.querySelector('.wgs'), dots = [...g.querySelectorAll('.wgd i')]; let cur = 0;
  const act = k => { cur = k; dots.forEach((d, j) => d.classList.toggle('on', j === k)); [...sc.children].forEach((s, j) => { const v = s.querySelector('video'); if (v && j !== k) v.pause(); const f = s.querySelector('iframe'); if (f) { if (j === k && !f.src) f.src = f.dataset.src; else if (j !== k && f.getAttribute('src')) f.removeAttribute('src') } }) };
  const to = k => { k = Math.max(0, Math.min(L1.length - 1, k)); sc.scrollTo({ left: k * sc.clientWidth, behavior: 'smooth' }); act(k) };
  sc.addEventListener('scroll', () => { clearTimeout(sc.t); sc.t = setTimeout(() => { const k = Math.round(sc.scrollLeft / sc.clientWidth); if (k !== cur) act(k) }, 90) }, { passive: true });
  g.querySelector('.wgar.n').onclick = () => to(cur + 1); g.querySelector('.wgar.p').onclick = () => to(cur - 1); act(0) }
function openWed(i) { const src = S.weddings[i]; if (!src) return; const link = Share.linkFor('w', i);
  $('#lbImg').src = src; wedGal(src); $('#lbWa').href = waLink(`${t('wedMsg')} ${i + 1})\n${link || absImg(src)}`.trim());
  $('#lbWa').onclick = e => { e.preventDefault(); window.__ownCur = { id: 'wed:' + i, name: `${t('wed')} ${i + 1}` }; Share.wa({ title: `${t('wed')} ${i + 1}`, img: src, link, shopText: `${t('wedMsg')} ${i + 1})` }) };
  $('#lbShare').onclick = () => (window.__ownCur = { id: 'wed:' + i, name: `${t('wed')} ${i + 1}` }) && shareIt(`${t('wed')} ${i + 1}`, src, link); openOv('lb') }
$('#wed').addEventListener('click', e => { const b = e.target.closest('button'); if (b) openWed(+b.dataset.w) });

/* ===== روابط مباشرة: #p=قطعة  #l=إطلالة  #w=صورة من أمهر العرسان ===== */
function route() {
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get('b') && barsCfg()) { const rows = barsRows(), j = rows.findIndex(x => barsId(x) === h.get('b')); if (j >= 0) { stack.slice().reverse().forEach(id => closeOv(id)); curCat = barsKey(); BST = BST || { k: barsKarats()[0], i: j, n: 1 }; BST.i = j; renderCats(); renderRail(); const c = barsCur(rows[j]); own('view', c.id, c.n, { ref: 'link' }); setTimeout(() => { const b = $('#bars'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, 250) } return }
  if (h.get('m') && S.mahr) { stack.slice().reverse().forEach(id => closeOv(id)); Mahr.open(); return }
  if (!h.get('p') && !h.get('l') && !h.has('w') && !h.get('c')) return;
  stack.slice().reverse().forEach(id => closeOv(id));
  if (h.get('p') && byId(h.get('p'))) Mahr.det(h.get('p'), 'browse', { k: h.get('k'), d: h.get('d'), w: h.get('w'), q: h.get('q') });
  else if (h.get('l')) { const l = S.looks.find(x => x.id === h.get('l')); if (l) Pop.openLook(l) }
  else if (h.has('w')) openWed(+h.get('w'));
  else if (h.get('c')) Results.openCat(h.get('c'));
}
addEventListener('hashchange', route); setTimeout(route, 300);

/* ===== البحث والفلتر ===== */
const Search = (() => {
  const inp = $('#q'), rin = $('#rq'); let q = '';
  const go = (v, keep) => { q = (v ?? inp.value).trim(); inp.blur(); rin.blur(); Results.open(keep) };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go() } });
  $('#sgo').addEventListener('click', () => go());
  rin.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(rin.value, 1) } });
  $('#rgo').addEventListener('click', () => go(rin.value, 1));
  function clear() { q = ''; inp.value = ''; rin.value = '' }
  const norm = s => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  function results() {
    const n = norm(q);
    return Filter.apply(ITEMS.filter(it => !n || norm(it.ar + ' ' + it.en + ' ' + nm(CAT(it.cat)) + ' ' + CAT(it.cat).en + (gtOf(it) ? ' ' + gtOf(it).ar + ' ' + gtOf(it).en : '')).includes(n)));
  }
  return { q: () => q, setQ: v => { q = v; inp.value = rin.value = v }, results, clear, norm };
})();

/* ===== شاشة نتائج البحث: بنفس تصميم شاشة الأطقم، مع شارة "نتائج البحث" وكلمة البحث والفلاتر المفعّلة ===== */
const Results = (() => {
  let cat = null, gtF = '';
  const hl = s => { const q = Search.q(); if (!q) return esc(s); const i = s.indexOf(q); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(q) + '</mark>' + esc(s.slice(i + q.length)) };
  function render() {
    const cl = cat ? new Set(catList(cat)) : null, all0 = cat ? Search.results().filter(i => cl.has(i)) : null, list = cat ? all0.filter(i => gtMatch(i, gtF)) : Search.results(), q = Search.q();
    $('#results').classList.toggle('catmode', !!cat);
    $('#rq').value = q;
    $('#rTitle').textContent = q ? `«${q}»` : t('allPieces');
    if (cat) $('#rTitle').textContent = nm(CAT(cat));
    $('#rSub').textContent = `${list.length} ${t('prod')}`;
    const ch = Filter.summary();
    $('#rChips').innerHTML = ch.length ? ch.map(c => `<span>${esc(c)}</span>`).join('') + `<button type="button" id="rClr">${t('clearFilter')}</button>` : '';
    $('#rGrid').innerHTML = list.length ? list.map(it => `<button type="button" class="pc2" data-item="${it.id}">${pic(firstImg(it), itIc(it))}${offB(it)}${d3B(it)}<h4><span>${hl(nm(it))}</span>${hasW(it) ? `<span class="wb">${G(it.weight)}</span>` : ''}</h4>${specM(it)}</button>`).join('')
      : `<div class="empty" style="grid-column:1/-1">${t('noRes')}</div>`;
    if (cat) { $('#rTitle').textContent = nm(CAT(cat)); $('#rGrid').insertAdjacentHTML('afterbegin', catHead(all0, list.length)) }
  }
  function catHead(all0, n) {
    let h = '';
    if (cat === giftCat() && GT.length) { const cnt = k => all0.filter(i => gtKey(i) === k).length, ts = GT.filter(g => cnt(g.key));
      const chip = (g, k, n, on) => `<button type="button" class="${on ? 'on' : ''}" data-gt="${k}">${g.all ? ic('gift') : g.img ? `<img src="${drv(g.img)}" alt="">` : ic(g.icon || 'gift')}<span>${g.all ? t('allT') : esc(nm(g))}</span><i>${n}</i></button>`;
      const top = [], seen = {}; ts.forEach(g => { if (g.group && GG.some(x => x.key === g.group)) { if (!seen[g.group]) { seen[g.group] = 1; top.push({ grp: GG.find(x => x.key === g.group) }) } } else top.push(g) });
      const curG = gtF.slice(0, 2) === 'g:' ? gtF.slice(2) : ((GT.find(g => g.key === gtF) || {}).group || '');
      if (top.length > 1 || curG) h += `<div class="gtc">${chip({ all: 1 }, '', all0.length, !gtF)}${top.map(x => x.grp ? chip(x.grp, 'g:' + x.grp.key, all0.filter(i => gtMatch(i, 'g:' + x.grp.key)).length, curG === x.grp.key) : chip(x, x.key, cnt(x.key), gtF === x.key)).join('')}</div>`;
      if (curG) { const ms = ts.filter(g => g.group === curG); if (ms.length > 1) h += `<div class="gtc sub">${chip({ ...(GG.find(x => x.key === curG) || {}), all: 0, ar: t('allT'), en: t('allT') }, 'g:' + curG, all0.filter(i => gtMatch(i, 'g:' + curG)).length, gtF === 'g:' + curG)}${ms.map(g => chip(g, g.key, cnt(g.key), gtF === g.key)).join('')}</div>` }
      h += `<p class="gnote">${ic('gift')}<span>${t('giftNote')}</span></p>` }
    return h + `<p class="rcount">${n} ${t('prod')}</p>`;
  }
  $('#rGrid').addEventListener('click', e => { const b = e.target.closest('[data-gt]'); if (!b) return; e.stopPropagation(); const s0 = ($('#rGrid .gtc') || {}).scrollLeft || 0; gtF = b.dataset.gt; render(); const g = $('#rGrid .gtc'); if (g) g.scrollLeft = s0 });
  function open(keep) { if (!keep) cat = null; render(); openOv('results'); $('#results').scrollTop = 0 }
  function openCat(k) { if (!S.categories.some(c => c.key === k)) return; cat = k; gtF = ''; Search.clear(); render(); openOv('results'); $('#results').scrollTop = 0 }
  $('#rGrid').addEventListener('click', e => { const b = e.target.closest('[data-item]'); if (b) Mahr.det(b.dataset.item, 'browse') });
  $('#rChips').addEventListener('click', e => { if (e.target.id === 'rClr') { Filter.reset(); render() } });
  $('#rFilter').onclick = () => $('#openFilter').click();
  return { open, openCat, render, get cat() { return cat } };
})();

const Filter = (() => {
  const P = ITEMS.map(i => +i.price || 0), W = ITEMS.filter(i => !noGold(i)).map(i => +i.weight || 0);
  const B = { pmin: Math.floor(Math.min(...P) / 100) * 100, pmax: Math.ceil(Math.max(...P) / 100) * 100, wmin: Math.floor(Math.min(...W)), wmax: Math.ceil(Math.max(...W)) };
  const fresh = () => ({ cats: new Set(), karats: new Set(), colors: new Set(), pmin: B.pmin, pmax: B.pmax, wmin: B.wmin, wmax: B.wmax, sort: 'new' });
  let F = fresh(), applied = null;
  const closed = new Set();
  const match = (f, it) => (!f.cats.size || f.cats.has(it.cat)) && (!f.karats.size || f.karats.has(+it.karat)) && (!f.colors.size || f.colors.has(it.color))
    && it.price >= f.pmin && it.price <= f.pmax && (noGold(it) ? !f.karats.size && !f.colors.size : it.weight >= f.wmin && it.weight <= f.wmax);
  const sortL = (f, l) => l.sort({ new: (a, b) => (b.date || 0) - (a.date || 0), low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, w: (a, b) => a.weight - b.weight }[f.sort]);
  const sec = (key, icon, title, body) => `<div class="fsec ${closed.has(key) ? 'closed' : ''}" data-s="${key}"><button type="button" class="fhd">${ic(icon)}<span>${title}</span>${ic('down', 'tg')}</button><div class="fct">${body}</div></div>`;
  const dual = (k, min, max, step, a, b, unit) => `<div class="range"><span class="rv" id="${k}a">${unit(a)}</span><div class="dual" data-k="${k}"><div class="tr"></div><div class="fl"></div><input type="range" min="${min}" max="${max}" step="${step}" value="${a}" data-e="min"><input type="range" min="${min}" max="${max}" step="${step}" value="${b}" data-e="max"></div><span class="rv" id="${k}b">${unit(b)}</span></div>`;
  function render() {
    const cats = S.categories.filter(c => c.key !== 'all');
    const karats = [...new Set(ITEMS.filter(i => !noGold(i)).map(i => +i.karat).filter(k => k > 0))].sort((a, b) => b - a), colors = [...new Set(ITEMS.map(i => i.color).filter(c => c && c !== 'undefined'))];
    const sw = { yellow: '#d9b45a', white: '#dcdcdc', rose: '#e8a19a' };
    $('#fbody').innerHTML =
      sec('cat', 'ring', t('fCat'), `<div class="chips">${cats.map(c => `<button type="button" class="chip ${F.cats.has(c.key) ? 'on' : ''}" data-cat="${c.key}">${F.cats.has(c.key) ? ic('check') : ic(c.icon)}${esc(nm(c))}</button>`).join('')}</div>`) +
      sec('price', 'tag', t('fPrice'), dual('p', B.pmin, B.pmax, 50, F.pmin, F.pmax, v => '₪ ' + fmt(v))) +
      sec('karat', 'bars', t('fKarat'), `<div class="chips">${karats.map(k => `<button type="button" class="chip ${F.karats.has(k) ? 'on' : ''}" data-k="${k}">${F.karats.has(k) ? ic('check') : ''}${k} ${t('kr')}</button>`).join('')}</div>`) +
      sec('weight', 'scale', t('fWeight'), dual('w', B.wmin, B.wmax, .5, F.wmin, F.wmax, v => fmt(v) + ' G')) +
      sec('color', 'palette', t('fColor'), `<div class="swatches">${colors.map(c => `<button type="button" class="swc ${F.colors.has(c) ? 'on' : ''}" data-col="${c}"><i style="background:${sw[c] || '#ccc'}"></i>${t(c)}</button>`).join('')}</div>`) +
      sec('sort', 'sort', t('fSort'), `<select class="sel" id="fsort">${['new', 'low', 'high', 'w'].map(s => `<option value="${s}" ${F.sort === s ? 'selected' : ''}>${t({ new: 'sortNew', low: 'sortLow', high: 'sortHigh', w: 'sortW' }[s])}</option>`).join('')}</select>`);
    $$('#fbody .dual').forEach(fill); count();
  }
  function fill(d) { const [a, b] = d.querySelectorAll('input'), mn = +a.min, mx = +a.max, l = (+a.value - mn) / (mx - mn) * 100, r = (+b.value - mn) / (mx - mn) * 100; const f = d.querySelector('.fl'); f.style.left = l + '%'; f.style.width = (r - l) + '%' }
  function count() { const n = ITEMS.filter(i => match(F, i)).length; $('#fGo').textContent = `${t('show')} (${n} ${t('prod')})`; $('#fGo').disabled = !n }
  $('#fbody').addEventListener('click', e => {
    const h = e.target.closest('.fhd'); if (h) { const s = h.parentNode; s.classList.toggle('closed'); closed[s.classList.contains('closed') ? 'add' : 'delete'](s.dataset.s); return }
    const c = e.target.closest('[data-cat]'), k = e.target.closest('[data-k].chip'), col = e.target.closest('[data-col]');
    const tog = (set, v) => set.has(v) ? set.delete(v) : set.add(v);
    if (c) tog(F.cats, c.dataset.cat); else if (k) tog(F.karats, +k.dataset.k); else if (col) tog(F.colors, col.dataset.col); else return;
    render();
  });
  $('#fbody').addEventListener('input', e => {
    const d = e.target.closest('.dual'); if (!d) return; const [a, b] = d.querySelectorAll('input'), k = d.dataset.k;
    if (+a.value > +b.value) { if (e.target === a) a.value = b.value; else b.value = a.value }
    F[k + 'min'] = +a.value; F[k + 'max'] = +b.value;
    const u = k === 'p' ? v => '₪ ' + fmt(v) : v => fmt(v) + ' G';
    $('#' + k + 'a').textContent = u(+a.value); $('#' + k + 'b').textContent = u(+b.value); fill(d); count();
  });
  $('#fbody').addEventListener('change', e => { if (e.target.id === 'fsort') F.sort = e.target.value });
  $('#fReset').onclick = () => { F = fresh(); render() };
  $('#openFilter').onclick = () => { F = applied ? { ...applied, cats: new Set(applied.cats), karats: new Set(applied.karats), colors: new Set(applied.colors) } : fresh(); render(); openOv('filter'); $('#filter').scrollTop = 0 };
  $('#fGo').onclick = () => { applied = F; closeOv('filter'); Results.open($('#results').classList.contains('show')) };
  const isDefault = f => !f.cats.size && !f.karats.size && !f.colors.size && f.pmin === B.pmin && f.pmax === B.pmax && f.wmin === B.wmin && f.wmax === B.wmax && f.sort === 'new';
  return {
    render, on: () => !!applied && !isDefault(applied), reset: () => { applied = null },
    /* وصف مختصر للفلاتر المفعّلة يظهر في شاشة النتائج */
    summary() { const f = applied; if (!f || isDefault(f)) return []; const o = [];
      f.cats.forEach(c => o.push(nm(CAT(c)))); f.karats.forEach(k => o.push(`${k} ${t('kr')}`)); f.colors.forEach(c => o.push(t(c)));
      if (f.pmin !== B.pmin || f.pmax !== B.pmax) o.push(`₪ ${fmt(f.pmin)} - ${fmt(f.pmax)}`);
      if (f.wmin !== B.wmin || f.wmax !== B.wmax) o.push(`${fmt(f.wmin)} - ${fmt(f.wmax)} G`);
      if (f.sort !== 'new') o.push(t({ low: 'sortLow', high: 'sortHigh', w: 'sortW' }[f.sort])); return o },
    apply: l => { const f = applied || fresh(); return sortL(f, l.filter(i => match(f, i))) }
  };
})();

/* ===== جهّزي مهرك (معالج من 4 خطوات) ===== */
const Mahr = (() => {
  const M = S.mahr, st = { step: 1, b: -1, amount: 0, setApart: false, cats: new Set(), sel: {}, tab: null, more: false };
  const priceOf = s => { const it = byId(s.id); if (s.w != null && it.weights) { const o = it.weights.find(x => x.w === s.w); if (o) return o.price } return it.price };
  const weightOf = s => s.w != null ? s.w : byId(s.id).weight;
  const total = (sel = st.sel) => Object.values(sel).reduce((a, s) => a + priceOf(s), 0);
  const budgetMax = () => st.b === 'o' ? st.amount : st.b >= 0 ? M.budgets[st.b][1] : 0;
  const budgetTxt = () => st.b === 'o' ? '₪ ' + fmt(st.amount) : st.b >= 0 ? rangeTxt(M.budgets[st.b]) : '—';
  const rangeTxt = r => r[0] ? `${fmt(r[0])} - ${fmt(r[1])} ₪` : `${t('upTo')} ${fmt(r[1])} ₪`;
  const activeCats = () => st.b === 'o' ? M.cats.filter(c => st.cats.has(c)) : M.cats;
  const catItems = c => ITEMS.filter(i => i.cat === c);
  /* المختارات مفهرسة برقم القطعة، فيمكن اختيار أكثر من قطعة من الصنف نفسه */
  const selIn = c => Object.values(st.sel).filter(s => byId(s.id).cat === c);

  /* اقتراح تلقائي ضمن الميزانية: الأرخص من كل صنف ثم ترقية تدريجية ما دام الإجمالي ضمن الحد */
  /* الطقم المختار يبقى كما هو، والقطع المفرقة تُقترح ضمن ما يتبقى من الميزانية بعده */
  const setSel = () => Object.fromEntries(Object.entries(st.sel).filter(([k, s]) => byId(s.id).cat === M.setsCat));
  /* المبلغ المحسوب على الميزانية: عند اختيار "الطقم بسعر منفصل" تُحسب القطع المفرقة فقط */
  const pieces = (sel = st.sel) => Object.fromEntries(Object.entries(sel).filter(([k, s]) => byId(s.id).cat !== M.setsCat));
  const counted = (sel = st.sel) => st.setApart ? total(pieces(sel)) : total(sel);
  function suggest() {
    const sets = setSel(), max = budgetMax() - (st.setApart ? 0 : total(sets)), cats = activeCats(), sel = {};
    if (budgetMax() <= 0 || max <= 0) { st.sel = sets; return }
    const lists = {}; cats.forEach(c => lists[c] = catItems(c).slice().sort((a, b) => a.price - b.price));
    /* الأرخص من كل صنف بالترتيب ما دام يتسع في المبلغ، فإن لم يتسع صنفٌ ننتقل للذي بعده */
    cats.forEach(c => { const x = lists[c][0]; if (x && total(sel) + x.price <= max) sel[c] = { id: x.id } });
    let up = true;
    while (up) { up = false; for (const c of Object.keys(sel)) { const l = lists[c], i = l.findIndex(x => x.id === sel[c].id); if (i < l.length - 1) { const tryS = { ...sel, [c]: { id: l[i + 1].id } }; if (total(tryS) <= max) { sel[c] = tryS[c]; up = true } } } }
    st.sel = { ...sets, ...Object.fromEntries(Object.values(sel).map(s => [s.id, s])) };
  }
  function open() { closeOv('welcome'); st.step = 1; render(); openOv('mahr'); $('#mfoot').classList.add('show'); $('#mahr').scrollTop = 0; window.__ownCur = { id: 'mahr', name: t('mahrT') }; own('view', 'mahr', t('mahrT')) }
  function go(n) { st.step = Math.max(1, Math.min(4, n)); st.more = false; render(); $('#mahr').scrollTop = 0 }
  function back() { if (st.step > 1) go(st.step - 1); else closeOv('mahr') }
  $('#mBack').onclick = back;
  /* v47: زر الرئيسية في كل شاشات «جهّزي مهرك» (وفي تفاصيل القطعة داخلها) */
  { const hs = $('#mahr .shhead > :last-child'); const hb = `<button class="x mhome" type="button" data-home aria-label="${t('home')}" title="${t('home')}">${ic('home')}</button>`;
    if (hs && !hs.matches('button')) hs.outerHTML = hb; const dh = $('#det .dhead .x'); if (dh) dh.insertAdjacentHTML('beforebegin', hb.replace('class="x mhome"', 'class="x mhome dhome"')) }
  document.addEventListener('click', e => { if (!e.target.closest('[data-home]')) return; stack.slice().reverse().forEach(id => closeOv(id)); try { history.replaceState(null, '', location.pathname + location.search) } catch (x) { } scrollTo({ top: 0, behavior: 'smooth' }) });

  const head = (a, b) => `<h2 class="mt">${t(a)}</h2><p class="ms">${t(b)}</p>`;
  const totBlock = () => { const max = budgetMax(), tot = counted(), rem = max - tot, bad = rem < 0;
    return `<div class="tot"><div><span>${t('totalP')}</span><b>${fmt(tot)} ₪</b></div><div class="${bad ? 'bad' : ''}" style="text-align:end"><span>${bad ? t('overBy') : t('remain')}</span><b>${fmt(Math.abs(rem))} ₪</b></div></div>
     <div class="bar ${bad ? 'bad' : ''}"><i style="width:${max ? Math.min(100, tot / max * 100) : 0}%"></i></div>` };
  const apartLine = () => st.setApart && Object.keys(setSel()).length ? `<div class="apart">${t('apartNote')} <b>${fmt(total(setSel()))} ₪</b> · ${t('grand')} <b>${fmt(total())} ₪</b></div>` : '';
  const rows = () => activeCats().map(c => { const C = CAT(c), list = catItems(c).slice(0, 3); selIn(c).filter(s => !list.some(i => i.id === s.id)).slice(0, 3).forEach((s, k) => list[2 - k] = byId(s.id));
    return `<div class="prow"><div class="pc"><span class="ic">${ic(C.icon)}</span>${esc(nm(C))}<small>${t('options')}</small></div><div class="thumbs3">${list.map(it => `<button type="button" class="tb ${st.sel[it.id] ? 'on' : ''}" data-open="${it.id}">${pic(firstImg(it), itIc(it))}<span class="ck">${ic('check')}</span><span class="pr">${fmt(it.price)}</span></button>`).join('')}</div></div>` }).join('');
  const ready = () => { const s = ITEMS.find(i => i.cat === M.setsCat); return s ? `<button type="button" class="readyset" data-go="3">${M.readyImg ? pic(M.readyImg, 'set') : `<span class="ph rsicon"><img src="${CAT(M.setsCat).img}" alt=""></span>`}<div><b>${t('readyT')}</b><small>${t('readyS')}</small></div>${ic('chev')}</button>` : '' };

  /* الطقم المختار يظهر في شاشة الميزانية لأنه داخل في الإجمالي */
  const setLine = () => Object.values(setSel()).map(s => { const it = byId(s.id); return `<button type="button" class="setline" data-open="${it.id}">${ic(CAT(M.setsCat).icon)}<span>${esc(nm(it))}</span><b>${fmt(priceOf(s))} ₪</b></button>` }).join('');
  /* الطقم المختار يبقى ظاهراً في شاشة الميزانية: صورته وسعره وإجمالي الذهب، مع تعديل الخيار أو إلغائه */
  const setBlock = () => { const ss = Object.values(setSel()); if (!ss.length) return ''; const sp = total(setSel()), all = total();
    return `<div class="prow setrow"><div class="pc"><span class="ic">${ic(CAT(M.setsCat).icon)}</span>${esc(nm(CAT(M.setsCat)))}<small>${t('yourChoice')}</small></div>
      <div class="thumbs1">${ss.map(s => { const it = byId(s.id); return `<button type="button" class="tb on" data-open="${it.id}">${pic(firstImg(it), 'set')}<span class="ck">${ic('check')}</span><span class="pr">${fmt(priceOf(s))}</span></button>` }).join('')}</div>
      <div class="setact"><button type="button" data-go="3">${ic('edit')}<span>${t('editChoice')}</span></button><button type="button" data-rmset>${ic('trash')}<span>${t('cancel')}</span></button></div></div>
      <div class="tot"><div><span>${t('setPrice')}</span><b>${fmt(sp)} ₪</b></div><div style="text-align:end"><span>${t('goldTotal')}</span><b>${fmt(all)} ₪</b></div></div>
      <div class="bar"><i style="width:${all ? sp / all * 100 : 0}%"></i></div>${st.setApart ? `<div class="apart">${t('apartShort')}</div>` : ''}` };
  function step1() {
    let h = head('budgetQ', 'budgetS');
    M.budgets.forEach((r, i) => { h += `<button type="button" class="opt ${st.b === i ? 'on' : ''}" data-b="${i}"><span class="rd"></span><span class="am">${rangeTxt(r)}</span></button>`; if (st.b === i) h += rows() + totBlock() });
    h += `<button type="button" class="opt ${st.b === 'o' ? 'on' : ''}" data-b="o"><span class="rd"></span><span>${t('other')}</span></button>`;
    if (st.b === 'o') {
      h += `<div class="amount"><label for="mam">${t('addVal')}</label><input id="mam" inputmode="numeric" placeholder="" aria-label="${t('addVal')}" value="${st.amount || ''}"></div>
       <div class="catpick"><span>${t('pickCat')}</span>${M.cats.map(c => `<button type="button" class="cp ${st.cats.has(c) ? 'on' : ''}" data-cp="${c}" aria-label="${esc(nm(CAT(c)))}"><span class="bx">${st.cats.has(c) ? ic('check') : ''}</span><span class="ic">${ic(CAT(c).icon)}</span></button>`).join('')}</div>`;
      /* خيارات كل صنف تظهر بمجرد اختياره، والإجمالي يظهر بعد كتابة المبلغ */
      if (st.cats.size) h += rows();
      if (st.amount) h += totBlock();
    }
    h += ready() + setBlock() + `<div class="note"><b>${t('noteT')}</b>${t('noteS')}</div>`;
    return h;
  }
  function step2() {
    const cats = activeCats().concat(selIn(M.setsCat).length ? [M.setsCat] : []);
    if (!st.tab || !cats.includes(st.tab)) st.tab = cats.find(c => selIn(c).length) || cats[0];
    const C = CAT(st.tab), chosen = selIn(st.tab), others = catItems(st.tab).filter(i => !st.sel[i.id]);
    let h = head('selT', 'selS') + `<div class="tabs">${cats.map(c => `<button type="button" class="tab ${c === st.tab ? 'on' : ''}" data-tab="${c}">${ic(CAT(c).icon)}${esc(nm(CAT(c)))}${selIn(c).length ? `<em>${selIn(c).length}</em>` : ''}</button>`).join('')}</div>
      <div class="hint2"><span>${t('selHint')}</span><button type="button" data-go="1">${t('editBudget')}</button></div>
      <h3 class="h3">${esc(nm(C))} ${t('chosen')}</h3><div class="grid2">${chosen.length ? chosen.map(s => card(byId(s.id), true, s)).join('') : `<div class="empty" style="grid-column:1/-1">${t('empty')}</div>`}${st.more ? others.map(i => card(i, false)).join('') : ''}</div>`;
    if (others.length) h += `<button type="button" class="obtn more" data-more>${st.more ? t('lessOpts') : t('moreOpts')}</button>`;
    return h;
  }
  const card = (it, on, s) => `<button type="button" class="pc2 ${on ? 'on' : ''}" data-open="${it.id}">${pic(firstImg(it), itIc(it))}<span class="ck">${ic('check')}</span><h4><span>${esc(nm(it))}</span><span class="wb">${G(s ? weightOf(s) : it.weight)}</span></h4><div class="m"><div>${t('karatGold')}<b>${it.karat || '—'}${it.stone ? ' · ' + nm(it.stone) : ''}</b></div><div>${t('priceS')}<b>${fmt(s ? priceOf(s) : it.price)}</b></div></div></button>`;
  function step3() { const sets = catItems(M.setsCat); return head('setsT', 'setsS') + `<div class="grid2">${sets.map(i => card(i, !!st.sel[i.id], st.sel[i.id] || null)).join('')}</div>` }
  function step4() {
    const list = Object.values(st.sel);
    return head('cardT', 'cardS') + `<div class="mcard" id="mcard"><div class="mch"><img src="${S.logo}" alt=""><div><h3>${t('myPicks')}</h3><small>${esc(nm(S.brand))}</small></div></div>
      ${list.length ? list.map(s => { const it = byId(s.id); return `<div class="mi">${pic(firstImg(it), itIc(it))}<div><b>${esc(nm(it))}</b> <span class="wb">${G(weightOf(s))}</span><small>${t('karatGold')} ${it.karat || '—'}</small></div><span class="p">${fmt(priceOf(s))} ₪</span></div>` }).join('') : `<div class="empty">${t('empty')}</div>`}
      <div class="msum"><span>${t('budgetSel')}</span><b>${budgetTxt()}</b><span>${t('finalTotal')}</span><b>${fmt(total())} ₪</b></div>${apartLine()}<div class="disc">${t('disc')}</div></div>
      <p class="cardnote">${t('cardNote')}</p>`;
  }
  function render() {
    $$('#steps i').forEach((d, i) => d.classList.toggle('on', i < st.step));
    $('#mstep').innerHTML = [0, step1, step2, step3, step4][st.step]();
    /* التبويب النشط يبقى ظاهراً كاملاً داخل الشريط بعد إعادة الرسم */
    const tb = $('#mstep .tabs'), on = tb && tb.querySelector('.tab.on');
    if (on) { const r = on.getBoundingClientRect(), b = tb.getBoundingClientRect(); if (r.left < b.left + 8) tb.scrollLeft -= b.left + 8 - r.left; else if (r.right > b.right - 8) tb.scrollLeft += r.right - (b.right - 8) }
    const f = $('#mfoot');
    if (st.step === 2 || st.step === 3) {
      const c = st.step === 3 ? M.setsCat : st.tab, cs = selIn(c).reduce((a, s) => a + priceOf(s), 0);
      f.innerHTML = `<div class="in"><div class="tot"><div><span>${t('catPrice')}</span><b>${fmt(cs)} ₪</b></div><div style="text-align:end"><span>${t('goldTotal')}</span><b>${fmt(total())} ₪</b></div></div><div class="bar ${budgetMax() && counted() > budgetMax() ? 'bad' : ''}"><i style="width:${budgetMax() ? Math.min(100, counted() / budgetMax() * 100) : 0}%"></i></div><button type="button" class="gbtn" data-next>${t('next')}</button></div>`;
    } else if (st.step === 4) {
      f.innerHTML = `<div class="in"><button type="button" class="gbtn" id="mwa">${ic('wa')}<span>${t('shareWa')}</span></button><button type="button" class="skip" id="msave">${t('saveImg')}</button></div>`;
      $('#mwa').onclick = async () => { if (areaGate(() => $('#mwa') && $('#mwa').click())) return;
        /* v49: كل قطعة في المهر تظهر باسمها في إحصائيات المنتجات، والطلب نفسه يُحسب مرة واحدة */
        Object.values(st.sel).forEach(s0 => { const it0 = byId(s0.id); if (it0) own('order', 'item:' + it0.id, nm(it0), { ref: 'mahr-part', qty: 1, amount: priceOf(s0) }) });
        window.__ownCur = { id: 'mahr', name: t('mahrT'), x: { amount: total() } }; const pre = filesOK() ? null : window.open('', '_blank'); toast(t('prepCard')); let f = null; try { f = await saveImage(1) } catch (e) { } await sendShop(cardText(), [f], pre) };
      $('#msave').onclick = saveImage;
    } else {
      f.innerHTML = `<div class="in"><button type="button" class="gbtn" data-next ${st.b === -1 ? 'disabled' : ''}>${t('next')}</button><button type="button" class="skip" data-next>${t('skip')}</button></div>`;
    }
  }
  function cardText() {
    const L = [`${t('mahrMsg')} ${nm(S.brand)}`, ''];
    Object.values(st.sel).forEach(s => { const it = byId(s.id); L.push(`• ${nm(it)} — ${G(weightOf(s))} — ${t('karat')} ${it.karat} — ${fmt(priceOf(s))} ₪`) });
    L.push('', `${t('budgetSel')}: ${budgetTxt()}`, `${t('finalTotal')}: ${fmt(total())} ₪`); if (st.setApart && Object.keys(setSel()).length) L.push(`${t('apartNote')} ${fmt(total(setSel()))} ₪`);
    return L.join('\n');
  }

  /* أحداث المعالج */
  $('#mahr').addEventListener('click', e => {
    const el = e.target.closest('[data-b],[data-open],[data-go],[data-tab],[data-more],[data-cp],[data-rmset]'); if (!el) return;
    if (el.dataset.b != null) { const v = el.dataset.b === 'o' ? 'o' : +el.dataset.b; if (st.b !== v) { st.b = v; suggest() } render(); return }
    if (el.dataset.open) { Det.open(el.dataset.open); return }
    if (el.dataset.go) { go(+el.dataset.go); return }
    if (el.dataset.rmset != null) { Object.keys(setSel()).forEach(k => delete st.sel[k]); st.setApart = false; render(); return }
    if (el.dataset.tab) { st.tab = el.dataset.tab; st.more = false; render(); return }
    if (el.dataset.more != null) { st.more = !st.more; render(); return }
    if (el.dataset.cp) { const c = el.dataset.cp; st.cats.has(c) ? st.cats.delete(c) : st.cats.add(c); if (!st.cats.has(c)) selIn(c).forEach(s => delete st.sel[s.id]); suggest(); render(); }
  });
  $('#mahr').addEventListener('input', e => { if (e.target.id !== 'mam') return; const v = +e.target.value.replace(/[^\d]/g, ''); e.target.value = v || ''; clearTimeout(st.tm);
    st.tm = setTimeout(() => { st.amount = v; suggest(); const pos = e.target.selectionStart; render(); const n = $('#mam'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos) } catch (x) {} } }, 500) });
  $('#mfoot').addEventListener('click', e => { if (e.target.closest('[data-next]')) { if (st.step === 1 && st.b === -1 && !e.target.closest('.skip')) { toast(t('noBudget')); return } go(st.step + 1) } });

  /* حفظ بطاقة المهر كصورة (رسم على Canvas) */
  async function saveImage(send) {
    try { await document.fonts.ready } catch (e) {}
    const apart = st.setApart && Object.keys(setSel()).length;
    const list = Object.values(st.sel), W = 1080, rowH = 150, H = 420 + list.length * (rowH + 20) + 260 + (apart ? 64 : 0), cv = document.createElement('canvas'), x = cv.getContext('2d');
    cv.width = W; cv.height = H; const C = S.colors.light, rtl = lang === 'ar';
    x.fillStyle = C.bg; x.fillRect(0, 0, W, H);
    const rr = (X, Y, w, h, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath() };
    rr(40, 40, W - 80, H - 80, 48); x.fillStyle = C.card; x.fill(); x.strokeStyle = C.line; x.lineWidth = 3; x.stroke();
    const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = s });
    x.direction = rtl ? 'rtl' : 'ltr'; const R = rtl ? W - 90 : 90, Lx = rtl ? 90 : W - 90;
    const logo = await load(S.logo); if (logo) { x.save(); x.beginPath(); x.arc(rtl ? 150 : W - 150, 150, 70, 0, 7); x.clip(); x.drawImage(logo, (rtl ? 150 : W - 150) - 70, 80, 140, 140); x.restore() }
    x.textAlign = rtl ? 'right' : 'left'; x.fillStyle = C.ink; x.font = '800 64px Cairo, sans-serif'; x.fillText(t('myPicks'), R, 150);
    x.font = '700 36px Cairo, sans-serif'; x.fillStyle = C.mut; x.fillText(nm(S.brand), R, 205);
    let y = 280;
    for (const s of list) {
      const it = byId(s.id); rr(80, y, W - 160, rowH, 26); x.strokeStyle = C.gold; x.lineWidth = 3; x.stroke();
      const im = firstImg(it) ? await load(firstImg(it)) : null; const ix = rtl ? W - 100 - 110 : 100; if (im) { x.save(); rr(ix, y + 20, 110, 110, 18); x.clip(); const sc = Math.max(110 / im.width, 110 / im.height); x.drawImage(im, ix + 55 - im.width * sc / 2, y + 75 - im.height * sc / 2, im.width * sc, im.height * sc); x.restore() }
      const tx = rtl ? ix - 24 : ix + 134; x.textAlign = rtl ? 'right' : 'left'; x.fillStyle = C.ink; x.font = '800 42px Cairo, sans-serif'; x.fillText(nm(it), tx, y + 70, W - 160 - 110 - 24 - 260);
      x.font = '700 30px Cairo, sans-serif'; x.fillStyle = C.mut; x.fillText(`${t('karatGold')} ${it.karat} · ${G(weightOf(s))}`, tx, y + 118);
      x.textAlign = rtl ? 'left' : 'right'; x.fillStyle = C.ink; x.font = '800 44px Cairo, sans-serif'; x.direction = 'ltr'; x.fillText(`${fmt(priceOf(s))} ₪`, Lx + (rtl ? 20 : -20), y + 92); x.direction = rtl ? 'rtl' : 'ltr';
      y += rowH + 20;
    }
    y += 40; x.font = '800 40px Cairo, sans-serif';
    [[t('budgetSel'), budgetTxt()], ...(apart ? [[t('setPrice') + ' · ' + t('apartShort').replace(t('setIs'), '').trim(), fmt(total(setSel())) + ' ₪']] : []), [t('finalTotal'), fmt(total()) + ' ₪']].forEach(([a, b]) => { x.fillStyle = C.ink; x.textAlign = rtl ? 'right' : 'left'; x.fillText(a, R, y); x.textAlign = rtl ? 'left' : 'right'; x.direction = 'ltr'; x.fillText(b, Lx, y); x.direction = rtl ? 'rtl' : 'ltr'; y += 64 });
    x.textAlign = 'center'; x.font = '600 28px Cairo, sans-serif'; x.fillStyle = C.mut; x.fillText(t('disc'), W / 2, y + 20);
    let blob = null; try { blob = await new Promise(r => cv.toBlob(r, 'image/png')) } catch (e) {}
    if (!blob) { toast('⚠️'); return }
    const f = new File([blob], 'mahr-card.png', { type: 'image/png' }); if (send) return f;
    /* آيفون/آيباد: نافذة المشاركة فيها "حفظ الصورة" إلى الصور. غيرها: تنزيل الملف مباشرة إلى الجهاز */
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios) try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: t('cardT') }); return } } catch (e) { if (e && e.name === 'AbortError') return }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'mahr-card.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast(t('saved'));
  }

  /* نافذة تفاصيل القطعة */
  const Det = (() => {
    let it = null, w = null, browse = false; const sl = $('#dslide');
    function open(id, mode, o) { it = byId(id); browse = mode === 'browse'; if (it) { window.__ownCur = { id: 'item:' + it.id, name: nm(it) }; own('view', 'item:' + it.id, nm(it)) } $('#det').dataset.id = id; $('#det').dataset.mode = mode || ''; const s = browse ? null : st.sel[id]; w = s ? (s.w ?? null) : null; $('#det').classList.toggle('browse', browse); paint(); const di = it.imgs.length ? it.imgs : ['']; const hv = !!(it.video && !isPkg(it) && !phM()), d3 = has3d(it); if (d3) d3Lib(); sl.innerHTML = (d3 ? `<div class="d3s"><model-viewer src="${esc(it.model)}" alt="${esc(nm(it))}" camera-controls touch-action="pan-y" auto-rotate auto-rotate-delay="1200" rotation-per-second="26deg" interaction-prompt="none" shadow-intensity="1.2" shadow-softness="0.9" exposure="1.1" environment-image="neutral" camera-orbit="25deg 72deg 118%" min-camera-orbit="auto 15deg 45%" max-camera-orbit="auto 165deg 220%" field-of-view="30deg" loading="eager" reveal="auto"></model-viewer><span class="d3h">360° · ${lang === 'ar' ? 'حرّك القطعة بإصبعك' : 'Drag to rotate'}</span></div>` : '') + di.map(x => pic(x, itIc(it))).join('') + (hv ? `<div class="vsl">${yVid(it.video)}</div>` : ''); sl.scrollLeft = 0; const nd = di.length + (hv ? 1 : 0) + (d3 ? 1 : 0); $('#ddots').innerHTML = nd > 1 ? Array(nd).fill('<i></i>').join('') : ''; $('#wopts').classList.remove('show'); xOpen(it, o || {}); xPaint(); openOv('det'); sync(); xSync() }
    const cur = () => ({ id: it.id, w });
    /* البكج والبطاقة والصور المرقّمة (اختيار أكثر من صورة) */
    let pk = null, pw = {}, cs = new Set(), qm = {}, gq = 1;
    const qtyG = x => !!x && noGold(x) && !isPkg(x) && !isCardIt(x);
    $('.dspec').insertAdjacentHTML('afterend', '<div id="dx"></div>');
    $('.dimg').insertAdjacentHTML('beforeend', '<button type="button" class="dpick" id="dpick"></button><span class="dnum" id="dnum"></span>');
    const curW = i => pw[i] != null ? pw[i] : partW0(it.parts[i]);
    const pkTotal = () => it.base + it.parts.reduce((s, p, i) => s + (pk.has(i) ? partPrice(p, curW(i)) : 0), 0);
    const pkGrams = () => Math.round(it.parts.reduce((s, p, i) => s + (pk.has(i) ? curW(i) : 0), 0) * 100) / 100;
    const phM = () => isCardIt(it) ? 'card' : it.cat === giftCat() && it.imgs.length > 1 ? 'photo' : '';
    const isBase = i => isCardIt(it) && (it.baseImgs || []).includes(it.imgs[i]);
    const isPh = i => (it.photoImgs || []).includes(it.imgs[i]);
    const selL = () => [...cs].sort((a, b) => a - b);
    const minQ = () => Math.max(1, +it.minQty || 1);
    const qOf = i => Math.max(1, Math.round(+qm[i] || minQ()));
    const cardQty = () => selL().reduce((s, i) => s + qOf(i), 0);
    const cardTotal = () => (+it.fixedPrice || 0) + it.price * cardQty();
    const nums = l => l.map(i => i + 1).join(lang === 'ar' ? '، ' : ', ');
    function xOpen(x, o) {
      pw = {}; qm = {}; cs = new Set(); gq = 1;
      pk = isPkg(x) ? new Set(o.k != null && o.k !== '' ? String(o.k).split('.').map(Number).filter(i => x.parts[i]) : x.parts.map((p, i) => i)) : null;
      if (pk) { x.parts.forEach((p, i) => { if (p.lock) pk.add(i) }); String(o.w || '').split(',').forEach(s => { const [i, v] = s.split(':'); if (x.parts[+i] && partOpts(x.parts[+i]).some(q => q.w === +v)) pw[+i] = +v }) }
      const card = isCardIt(x), n = x.imgs.length, m = phM(), free = x.imgs.map((s, i) => i).filter(i => !isBase(i));
      if (m) {
        if (o.d) String(o.d).split('.').forEach(v => { const i = +v - 1; if (i >= 0 && i < n && !isBase(i)) cs.add(i) });
        else if (!card || free.length === 1) { if (free.length) cs.add(free[0]) }
        String(o.q || '').split(',').forEach(s => { const [a, v] = s.split(':'), i = +a - 1; if (cs.has(i) && +v) qm[i] = +v });
      }
      $('#det').classList.toggle('pkg', !!pk); $('#det').classList.toggle('cardm', card && n > 0);
      let h = '';
      if (m && n > 1) h += `<div class="cdx"><div class="pkh"><b>${t(card ? 'cardT' : 'photoT')}</b><small>${t(card ? 'cardS' : 'photoS')}</small></div><div class="cds">${x.imgs.map((im, i) => `<button type="button" class="cd${isBase(i) ? ' base' : ''}" data-d="${i}" aria-label="${t('photoN')} ${i + 1}">${pic(im, itIc(x))}<span class="bx">${ic('check')}</span><i>${i + 1}</i>${isBase(i) ? `<b>${t('must')}</b>` : isPh(i) ? `<b class="ph2">${ic('gphoto')}</b>` : ''}</button>`).join('')}</div><p class="cdsel" id="cdsel"></p></div>`;
      else if (card && n) h += '<div class="cdx"><p class="cdsel" id="cdsel"></p></div>';
      if (card && n) h += `<div class="cdx cform"><div id="cqs"></div><p class="cphoto" id="cphoto" hidden>${ic('gphoto')}<span>${t('cPhoto')}</span></p>
        <label class="cf"><span>${t('cText')}</span><textarea id="ct" rows="2" placeholder="${t('cTextPh')}"></textarea></label>
        <label class="cf"><span>${t('cNote')}</span><textarea id="cn" rows="2" placeholder="${t('cNotePh')}"></textarea></label></div>`;
      if (qtyG(x) && browse) h += `<div class="cdx gqx"><label class="cf cfq"><span>${t('qty')}</span><span class="gqs"><button type="button" data-gq="-1" aria-label="-">−</button><input type="number" min="1" step="1" inputmode="numeric" id="gqn" value="1"><button type="button" data-gq="1" aria-label="+">+</button></span></label></div>`;
      if (pk) h += `<div class="pkx"><div class="pkh"><b>${t('pkgT')}</b><small>${t('pkgS')}</small></div><div class="pkl">${x.parts.map((p, i) => { const op = partOpts(p);
        return `<div class="pk${p.lock ? ' lock' : ''}" data-k="${i}" role="checkbox" tabindex="0"><span class="bx">${ic('check')}</span><span class="pn">${esc(partName(p))}${p.lock ? ` <small>${t('must')}</small>` : ''}</span>${op.length ? `<button type="button" class="pw" data-pw="${i}" ${op.length < 2 ? 'disabled' : ''}><b></b>${op.length > 1 ? ic('chev') : ''}</button>` : ''}<em></em></div>${op.length > 1 ? `<div class="pwo" data-pwo="${i}" hidden><p>${t('pickWp')}</p><div>${op.map(q => `<button type="button" data-wv="${q.w}" data-wi="${i}">${G(q.w)}<small>${fmt(q.price)} ₪</small></button>`).join('')}</div></div>` : ''}` }).join('')}</div><p class="pkf"><span id="pkn"></span>${x.base ? `<span>${t('base')}: ${fmt(x.base)} ₪</span>` : ''}</p></div>`;
      $('#dx').innerHTML = h; qRows();
      const first = selL()[0];
      if (o.d && first > 0) requestAnimationFrame(() => { sl.scrollLeft = sign() * first * sl.clientWidth; sync(); xSync() });
    }
    function qRows() {
      const box = $('#cqs'); if (!box) return; const L = selL();
      box.innerHTML = L.length ? L.map(i => `<label class="cf cfq"><span>${L.length > 1 || it.imgs.length > 1 ? t('dsgN') + ' ' + (i + 1) + ' · ' : ''}${t('qty')}</span><input type="number" min="${minQ()}" step="1" inputmode="numeric" data-q="${i}" value="${qOf(i)}"></label>`).join('') : '';
    }
    function xPaint() {
      { const sp = $('.dspec div:last-child span'); if (sp) sp.textContent = (pk && isPkg(it)) || isCardIt(it) ? t('total') + ' ₪' : t('priceS') }
      if (isSilver(it)) $('#dk').textContent = t('silver');
      if (pk && isPkg(it)) { const g = pkGrams(); $('#dp').innerHTML = fmt(pkTotal()) + (it.was ? `<s class="was">${fmt(it.was - it.price + pkTotal())}</s>` : ''); $('#dw').hidden = !g; $('#dwv').textContent = G(g);
        $$('#dx .pk').forEach(b => { const i = +b.dataset.k, on = pk.has(i), p = it.parts[i], pr = partPrice(p, curW(i)); b.classList.toggle('on', on); b.setAttribute('aria-checked', on); b.querySelector('em').textContent = pr ? '+' + fmt(pr) + ' ₪' : ''; const wb = b.querySelector('.pw b'); if (wb) wb.textContent = G(curW(i)) });
        $$('#dx [data-wv]').forEach(b => b.classList.toggle('on', +b.dataset.wv === curW(+b.dataset.wi)));
        const e = $('#pkn'); if (e) e.innerHTML = `${pk.size} ${t('of')} ${it.parts.length} ${t('itemsN')}${g ? ` · <b>${t('gSum')}: ${G(g)}</b>` : ''}` }
      else if (isCardIt(it) && $('#cqs')) { const q = cardQty(); $('#dp').innerHTML = fmt(cardTotal()) + (q ? `<small class="each">${+it.fixedPrice ? t('baseP') + ' ' + fmt(it.fixedPrice) + ' + ' : ''}${fmt(it.price)} ${t('each')} × ${q}</small>` : '');
        const ph = $('#cphoto'); if (ph) ph.hidden = !selL().some(isPh) }
      else if (qtyG(it) && $('#gqn')) { const pr = priceOf(cur()); $('#dp').innerHTML = fmt(pr * gq) + (it.was ? `<s class="was">${fmt(it.was * gq)}</s>` : '') + (gq > 1 ? `<small class="each">${fmt(pr)} ${t('each')} × ${gq}</small>` : ''); const sp = $('.dspec div:last-child span'); if (sp && gq > 1) sp.textContent = t('total') + ' ₪'; const qi = $('#gqn'); if (qi && document.activeElement !== qi) qi.value = gq }
      $$('#dx .cd').forEach(b => { const i = +b.dataset.d; b.classList.toggle('on', cs.has(i) || isBase(i)) });
      const s = $('#cdsel'); if (s) { const card = isCardIt(it), L = selL(), bs = it.imgs.map((x, i) => i).filter(isBase); s.classList.toggle('need', card && !L.length);
        s.innerHTML = (bs.length ? `<span class="cbase">${ic('check')} ${t('must')}: ${t('photoN')} ${nums(bs)}</span>` : '') + (L.length ? `<span>${ic('check')} ${t(card ? 'pickedDs' : 'pickedPs')}: ${nums(L)}</span>` : card ? `<span>${t('needD')}</span>` : '') }
    }
    function xSync() { const b = $('#dpick'), dn = $('#dnum'), m = phM(), n = it.imgs.length; if (!m || n < 2) { b.hidden = dn.hidden = true; return } const i = idx(), c = m === 'card'; b.hidden = dn.hidden = false; dn.textContent = (i + 1) + ' / ' + n;
      if (isBase(i)) { b.classList.add('on', 'base'); b.disabled = true; b.innerHTML = ic('check') + ' ' + t('baseImg'); return } b.classList.remove('base'); b.disabled = false;
      const on = cs.has(i); b.classList.toggle('on', on); b.innerHTML = on ? ic('check') + ' ' + t(c ? 'pickedD' : 'pickedP') + ' (' + (i + 1) + ')' : t(c ? 'pickD' : 'pickP') + ' (' + (i + 1) + ')' }
    const tog = i => { if (isBase(i)) { toast(t('baseImg')); return } cs.has(i) ? cs.delete(i) : cs.add(i); qRows(); xPaint(); xSync() };
    sl.addEventListener('scroll', () => requestAnimationFrame(xSync), { passive: true });
    $('#dpick').onclick = e => { e.stopPropagation(); tog(idx()) };
    const pkTog = el => { const i = +el.dataset.k; if (it.parts[i].lock) { toast(t('must')); return } pk.has(i) ? pk.delete(i) : pk.add(i); xPaint() };
    $('#dx').addEventListener('click', e => {
      const gb = e.target.closest('[data-gq]'); if (gb) { e.stopPropagation(); gq = Math.max(1, gq + +gb.dataset.gq); xPaint(); return }
      const pb = e.target.closest('[data-pw]'); if (pb) { e.stopPropagation(); const o = $(`#dx [data-pwo="${pb.dataset.pw}"]`); if (o) { const was = o.hidden; $$('#dx .pwo').forEach(x => x.hidden = true); o.hidden = !was } return }
      const wv = e.target.closest('[data-wv]'); if (wv) { const i = +wv.dataset.wi; pw[i] = +wv.dataset.wv; pk.add(i); wv.closest('.pwo').hidden = true; xPaint(); return }
      const k = e.target.closest('[data-k]'); if (k && pk) { pkTog(k); return }
      const d = e.target.closest('[data-d]'); if (d) { const i = +d.dataset.d; sl.scrollTo({ left: sign() * i * sl.clientWidth, behavior: 'smooth' }); tog(i); setTimeout(xSync, 400) }
    });
    $('#dx').addEventListener('keydown', e => { const k = e.target.closest('.pk'); if (k && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); pkTog(k) } });
    $('#dx').addEventListener('input', e => { if (e.target.id === 'gqn') { gq = Math.max(1, Math.round(+e.target.value) || 1); xPaint(); return } if (e.target.dataset.q != null) { qm[+e.target.dataset.q] = +e.target.value; xPaint() } });
    $('#dx').addEventListener('change', e => { if (e.target.dataset.q != null) { e.target.value = qOf(+e.target.dataset.q); xPaint() } });
    /* نص التفاصيل نفسه للمحل وللصديقة */
    function xMsg() {
      const base = Share.linkFor('p', it.id), m = phM(), n = it.imgs.length, L = selL(), bs = it.imgs.map((x, i) => i).filter(isBase), img = L.length ? it.imgs[L[0]] : firstImg(it);
      const dPart = m && n > 1 && L.length ? '&d=' + L.map(i => i + 1).join('.') : '';
      const phLine = m === 'photo' && n > 1 && L.length ? '\n' + t('pickedPs') + ': ' + nums(L) + ' ' + t('of') + ' ' + n : '';
      if (pk && isPkg(it)) { const g = pkGrams(), rows = it.parts.map((p, i) => pk.has(i) ? { n: partName(p), w: curW(i), p: partPrice(p, curW(i)) } : null).filter(Boolean), PL = rows.map(r => '✓ ' + r.n + (r.w ? ' — ' + G(r.w) : '') + (r.p ? ' (' + fmt(r.p) + ' ₪)' : ''));
        const ws = Object.keys(pw).map(i => i + ':' + pw[i]).join(',');
        const body = `${PL.join('\n')}${g ? '\n' + t('gSum') + ': ' + G(g) : ''}${phLine}\n${t('total')}: ${fmt(pkTotal())} ₪`;
        return { img, rows, grams: g, total: pkTotal(), pics: L.length ? L : [0], head: t('orderPkg') + ': ' + nm(it), body, link: base && base + '&k=' + [...pk].sort((a, b) => a - b).join('.') + (ws ? '&w=' + ws : '') + dPart } }
      if (isCardIt(it) && n) {
        if (!L.length) return null;
        const tx = ($('#ct').value || '').trim(), no = ($('#cn').value || '').trim();
        const DL = L.map(i => `• ${t('dsgN')} ${i + 1} — ${t('qty')}: ${qOf(i)}${isPh(i) ? ' — ' + t('cPhotoS') : ''}`).join('\n');
        return { img, rows: [...bs.map(i => ({ n: t('must') + ' · ' + t('photoN') + ' ' + (i + 1), p: +it.fixedPrice || 0 })), ...L.map(i => ({ n: t('dsgN') + ' ' + (i + 1) + ' × ' + qOf(i), sub: isPh(i) ? t('cPhotoS') : '', p: it.price * qOf(i) }))], extra: [($('#ct').value || '').trim() && t('cText') + ': ' + $('#ct').value.trim(), ($('#cn').value || '').trim() && t('cNoteS') + ': ' + $('#cn').value.trim()].filter(Boolean), total: cardTotal(), pics: [...bs, ...L], head: t('orderCard') + ': ' + nm(it), body: `${bs.length ? t('must') + ': ' + t('photoN') + ' ' + nums(bs) + (+it.fixedPrice ? ' (' + fmt(it.fixedPrice) + ' ₪)' : '') + '\n' : ''}${DL}${tx ? '\n' + t('cText') + ': ' + tx : ''}${no ? '\n' + t('cNoteS') + ': ' + no : ''}\n${t('total')}: ${fmt(cardTotal())} ₪`,
          link: base && base + dPart + '&q=' + L.map(i => (i + 1) + ':' + qOf(i)).join(',') } }
      const q = qtyG(it) && $('#gqn') ? gq : 1, qLine = q > 1 ? `${t('qty')}: ${q} × ${fmt(priceOf(cur()))} ₪\n` : '';
      if (m === 'photo' && n > 1) { const pr = priceOf(cur()) * q, wt = hasW(it) ? G(weightOf(cur())) + ' — ' : '';
        return { img, rows: [{ n: nm(it) + (q > 1 ? ' × ' + q : ''), w: hasW(it) ? weightOf(cur()) : 0, p: pr }], total: pr, pics: L, head: t('inq') + ' ' + nm(it), body: `${qLine}${wt}${fmt(pr)} ₪${phLine}`, link: base && base + dPart } }
      if (q > 1) { const pr = priceOf(cur()) * q; return { img, rows: [{ n: nm(it) + ' × ' + q, p: pr }], total: pr, pics: [0], head: t('inq') + ' ' + nm(it), body: `${qLine}${t('total')}: ${fmt(pr)} ₪`, link: base } }
      return false;
    }
    function xNeed() { toast(t('needD')); const s = $('#cdsel'); if (s) s.scrollIntoView({ block: 'center', behavior: 'smooth' }); return true }
    /* بطاقة الهدية المصممة: الصور المختارة + الاختيارات فقط + الإجمالي */
    async function xCard(r) {
      try { await document.fonts.ready } catch (e) {}
      const load = s => new Promise(z => { if (!s) return z(null); const i = new Image(); i.crossOrigin = /^https?:/.test(s) ? 'anonymous' : null; i.onload = () => z(i); i.onerror = () => z(null); i.src = s });
      const C = S.colors.light, rtl = lang === 'ar', W = 1080, P = 60, pics = (r.pics || []).slice(0, 4).map(i => ({ i, s: it.imgs[i] })).filter(x => x.s), imgs = await Promise.all(pics.map(x => load(drv(x.s)))), ok = imgs.map((m, k) => m && pics[k]).filter(Boolean), okI = imgs.filter(Boolean);
      const rows = r.rows || [], extra = r.extra || [], rowH = 92, phH = okI.length ? (okI.length === 1 ? 640 : 420) : 0;
      const H = 260 + phH + 150 + rows.length * rowH + extra.length * 54 + (r.grams ? 70 : 0) + 230;
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
      const rr = (X, Y, w, h, q) => { x.beginPath(); x.moveTo(X + q, Y); x.arcTo(X + w, Y, X + w, Y + h, q); x.arcTo(X + w, Y + h, X, Y + h, q); x.arcTo(X, Y + h, X, Y, q); x.arcTo(X, Y, X + w, Y, q); x.closePath() };
      const gold = x.createLinearGradient(0, 0, W, 0); gold.addColorStop(0, C.gold); gold.addColorStop(1, C.gold2 || C.gold);
      x.fillStyle = C.bg; x.fillRect(0, 0, W, H); rr(30, 30, W - 60, H - 60, 56); x.fillStyle = C.card; x.fill(); x.strokeStyle = C.gold; x.lineWidth = 4; x.stroke();
      x.direction = rtl ? 'rtl' : 'ltr'; const R = rtl ? W - P - 30 : P + 30, Lx = rtl ? P + 30 : W - P - 30, al = rtl ? 'right' : 'left', ar = rtl ? 'left' : 'right';
      const logo = await load(S.logo); if (logo) { x.save(); x.beginPath(); x.arc(W / 2, 130, 72, 0, 7); x.clip(); x.drawImage(logo, W / 2 - 72, 58, 144, 144); x.restore(); x.beginPath(); x.arc(W / 2, 130, 74, 0, 7); x.strokeStyle = C.gold; x.lineWidth = 3; x.stroke() }
      x.textAlign = 'center'; x.fillStyle = C.mut; x.font = '700 30px Cairo, sans-serif'; x.fillText(nm(S.brand), W / 2, 240);
      let y = 270;
      if (okI.length) { const gap = 18, n = okI.length, w = (W - 2 * P - 30 - gap * (n - 1)) / n;
        okI.forEach((m, k) => { const X = rtl ? W - P - 15 - (k + 1) * w - k * gap : P + 15 + k * (w + gap); x.save(); rr(X, y, w, phH - 20, 30); x.clip(); x.fillStyle = C.bg; x.fillRect(X, y, w, phH - 20); const sc = Math.max(w / m.width, (phH - 20) / m.height); x.drawImage(m, X + w / 2 - m.width * sc / 2, y + (phH - 20) / 2 - m.height * sc / 2, m.width * sc, m.height * sc); x.restore();
          if (n > 1 || (it.imgs.length > 1)) { rr(X + (rtl ? w - 76 : 16), y + 16, 60, 44, 22); x.fillStyle = '#2b2219cc'; x.fill(); x.fillStyle = '#fff'; x.font = '800 28px Cairo, sans-serif'; x.textAlign = 'center'; x.direction = 'ltr'; x.fillText(String(ok[k].i + 1), X + (rtl ? w - 46 : 46), y + 48); x.direction = rtl ? 'rtl' : 'ltr' } });
        y += phH; }
      x.textAlign = al; x.fillStyle = C.ink; x.font = '800 54px Cairo, sans-serif'; x.fillText(nm(it), R, y + 60, W - 2 * P - 60);
      x.font = '700 30px Cairo, sans-serif'; x.fillStyle = C.gold2 || C.gold; x.fillText(t('chosenT'), R, y + 110); y += 140;
      rows.forEach(o => { rr(P + 10, y, W - 2 * P - 20, rowH - 14, 22); x.strokeStyle = C.line; x.lineWidth = 2; x.stroke();
        const cx = rtl ? W - P - 50 : P + 50; rr(cx - 18, y + 21, 36, 36, 10); x.fillStyle = gold; x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 5; x.beginPath(); x.moveTo(cx - 9, y + 40); x.lineTo(cx - 2, y + 47); x.lineTo(cx + 10, y + 32); x.stroke();
        x.textAlign = al; x.fillStyle = C.ink; x.font = '700 34px Cairo, sans-serif'; const tx = rtl ? cx - 36 : cx + 36; x.fillText(o.n + (o.w ? '  ·  ' + G(o.w) : ''), tx, y + (o.sub ? 38 : 52), W - 2 * P - 330);
        if (o.sub) { x.font = '600 22px Cairo, sans-serif'; x.fillStyle = C.mut; x.fillText(o.sub, tx, y + 68, W - 2 * P - 330) }
        if (o.p) { x.textAlign = ar; x.fillStyle = C.gold2 || C.gold; x.font = '800 34px Cairo, sans-serif'; x.direction = 'ltr'; x.fillText(fmt(o.p) + ' ₪', Lx - 10 * (rtl ? -1 : 1), y + 52); x.direction = rtl ? 'rtl' : 'ltr' }
        y += rowH });
      extra.forEach(e => { x.textAlign = al; x.fillStyle = C.mut; x.font = '600 28px Cairo, sans-serif'; x.fillText(e, R, y + 34, W - 2 * P - 60); y += 54 });
      if (r.grams) { x.textAlign = al; x.fillStyle = C.ink; x.font = '700 32px Cairo, sans-serif'; x.fillText(t('gSum') + ': ' + G(r.grams), R, y + 46); y += 70 }
      y += 20; rr(P + 10, y, W - 2 * P - 20, 100, 50); x.fillStyle = gold; x.fill();
      x.fillStyle = '#2b2219'; x.font = '800 40px Cairo, sans-serif'; x.textAlign = al; x.fillText(t('total'), R, y + 64); x.textAlign = ar; x.direction = 'ltr'; x.fillText(fmt(r.total) + ' ₪', Lx, y + 64); x.direction = rtl ? 'rtl' : 'ltr';
      x.textAlign = 'center'; x.fillStyle = C.mut; x.font = '600 26px Cairo, sans-serif'; x.fillText(t('cardFoot') + (S.whatsappShow && S.whatsappShow[0] ? ' · ' + S.whatsappShow[0] : ''), W / 2, y + 160);
      let blob = null; try { blob = await new Promise(z => cv.toBlob(z, 'image/png')) } catch (e) {}
      return blob ? new File([blob], 'gift-' + it.id + '.png', { type: 'image/png' }) : null;
    }
    async function xGo(fn) { const r = xMsg(); if (r === false) return false; if (!r) return xNeed(); let card = null; try { card = await xCard(r) } catch (e) {} const prev = card ? URL.createObjectURL(card) : r.img; fn(r, card, prev); return true }
    function xWa() { if (it) window.__ownCur = { id: 'item:' + it.id, name: nm(it) }; const r0 = xMsg(); if (r0 === false) return false; if (!r0) return xNeed(); xGo((r, card, prev) => Share.wa({ title: nm(it), img: prev, card, link: r.link, shopText: r.head + '\n' + r.body, friendText: nm(it) + ' — ' + nm(S.brand) + '\n' + r.body })); return true }
    function xShare() { if (it) window.__ownCur = { id: 'item:' + it.id, name: nm(it) }; const r0 = xMsg(); if (r0 === false) return false; if (!r0) return xNeed(); xGo((r, card, prev) => Share.share({ title: nm(it), img: prev, card, link: r.link, text: nm(it) + ' — ' + nm(S.brand) + '\n' + r.body })); return true }

    function paint() {
      const s = browse ? null : st.sel[it.id], on = !!s;
      $('#dname').textContent = nm(it); $('#dwv').textContent = G(weightOf(cur()));
      $('#dwa').href = waLink(`${t('inq')} ${nm(it)} — ${noGold(it) ? nm(gtOf(it)) : G(weightOf(cur())) + ' — ' + t('karat') + ' ' + it.karat} — ${fmt(priceOf(cur()))} ₪\n${absImg(firstImg(it))}`.trim()); $('#dk').textContent = it.karat + (it.stone ? ' · ' + nm(it.stone) : ''); { const ng = noGold(it); $('#dw').hidden = !hasW(it); $('.dspec span').textContent = ng ? t('gType') : t('karatGold'); if (ng) $('#dk').textContent = nm(gtOf(it)) } $('#dp').innerHTML = fmt(priceOf(cur())) + (it.was && (w == null || w === it.weight) ? `<s class="was">${fmt(it.was)}</s>` : ''); { const dm = $('.dimg'); dm.querySelectorAll('.offb').forEach(x => x.parentNode.removeChild(x)); dm.insertAdjacentHTML('beforeend', offB(it)) }
      xPaint(); $('.dimg').classList.toggle('sel', on); $('#dgo').textContent = on ? t('unchoose') : t('choose');
      $('#dw').disabled = !it.weights;
      $('#wopts').innerHTML = it.weights ? `<p>${t(browse ? 'pickW2' : 'pickW')}</p><div>${it.weights.map(o => `<button type="button" data-w="${o.w}" class="${weightOf(cur()) === o.w ? 'on' : ''}">${G(o.w)}</button>`).join('')}</div>` : '';
    }
    $('#dw').onclick = () => { if (it.weights) $('#wopts').classList.toggle('show') };
    $('#wopts').addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (!b) return; w = +b.dataset.w; const s = browse ? null : st.sel[it.id]; if (s) { s.w = w; render() } paint(); setTimeout(() => $('#wopts').classList.remove('show'), 250) });
    const idx = () => Math.round(Math.abs(sl.scrollLeft) / (sl.clientWidth || 1)), sign = () => getComputedStyle(sl).direction === 'rtl' ? -1 : 1;
    const go = d => { const i = Math.max(0, Math.min(sl.children.length - 1, idx() + d)); sl.scrollTo({ left: sign() * i * sl.clientWidth, behavior: 'smooth' }) };
    function sync() { const i = idx(), n = sl.children.length; $$('#ddots i').forEach((d, k) => d.classList.toggle('on', k === i)); $('#dprev').hidden = $('#dnext').hidden = n < 2; $('#dprev').disabled = i <= 0; $('#dnext').disabled = i >= n - 1 }
    sl.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    $('#dprev').onclick = () => go(-1); $('#dnext').onclick = () => go(1);
    $('#dshare').onclick = () => { if (it) window.__ownCur = { id: 'item:' + it.id, name: nm(it) }; if (xShare()) return; const x0 = it, o = { w: hasW(x0) ? weightOf(cur()) : null, price: priceOf(cur()) }; sharePc(x0, o, (card, prev) => Share.share({ title: nm(x0), img: prev, card, pc: 1, link: Share.linkFor('p', x0.id) })) };
    $('#dwa').onclick = e => { e.preventDefault(); if (it) window.__ownCur = { id: 'item:' + it.id, name: nm(it) }; if (xWa()) return; const x0 = it, o = { w: hasW(x0) ? weightOf(cur()) : null, price: priceOf(cur()) }; sharePc(x0, o, (card, prev) => Share.wa({ title: nm(x0), img: prev, card, pc: 1, link: Share.linkFor('p', x0.id), shopText: `${t('inq')} ${nm(x0)} — ${noGold(x0) ? nm(gtOf(x0)) : G(o.w) + ' — ' + t('karat') + ' ' + x0.karat} — ${fmt(o.price)} ₪` })) };
    /* لمس فراغ خارج لوحة الأوزان يغلقها */
    $('#det').addEventListener('click', e => { if (!e.target.closest('#wopts,#dw')) $('#wopts').classList.remove('show') });
    $('#dgo').onclick = () => {
      if (st.sel[it.id]) { delete st.sel[it.id]; if (!Object.keys(setSel()).length) st.setApart = false; paint(); render(); closeOv('det'); return }
      const next = { ...st.sel, [it.id]: cur() }, max = budgetMax();
      if (max && counted(next) > max) { Over.open(it.cat, cur(), counted(next) - max); return }
      st.sel = next; paint(); render(); closeOv('det');
      const n = selIn(it.cat).length; toast(`${t('added')}${n > 1 ? ' · ' + nm(CAT(it.cat)) + ': ' + n : ''}${max ? ' · ' + t('remain') + ' ' + fmt(max - counted()) + ' ₪' : ''}`);
    };
    return { open };
  })();

  /* تجاوز الميزانية */
  const Over = (() => {
    let cat, pend;
    function open(c, p, by) { cat = c; pend = p; $('#owarn').textContent = `${t('overMsg')}${fmt(by)} ₪`;
      /* طقم يتجاوز مع القطع المفرقة: نعرض "الطقم وحده" أو "الطقم مع قطع ضمن المتبقي"، أما إن كان الطقم وحده أغلى من الميزانية فنعرض طقماً أخف */
      const isSet = c === M.setsCat, setP = total({ ...setSel(), [p.id]: p }), pcs = total(pieces()), sum = setP + pcs, max = budgetMax(), setFits = isSet && setP <= max;
      const two = (el, a, b) => { el.innerHTML = `<b>${a}</b><small>${b}</small>`; el.classList.add('two') };
      $('#oSetOnly').hidden = $('#oFit').hidden = !setFits; $('#oApart').hidden = !isSet; $('#oSwap').hidden = setFits;
      $('#oSwap').textContent = t(isSet ? 'overSwapSet' : 'overSwap');
      $('#overS').textContent = isSet ? `${t('setIs')} ${fmt(setP)} ₪ · ${t('piecesAre')} ${fmt(pcs)} ₪. ${t('howCount')}` : t('overS');
      if (isSet) {
        two($('#oSetOnly'), t('setOnly'), `${t('setOnlyS')} ${fmt(setP)} ₪`);
        two($('#oFit'), t('setFit'), `${t('setFitS')} ${fmt(Math.max(0, max - setP))} ₪`);
        two($('#oApart'), t('setApart'), `${t('setApartS')} <bdi dir="ltr" style="white-space:nowrap">${fmt(setP)} + ${fmt(pcs)} = ${fmt(sum)} ₪</bdi>`);
        two($('#oEdit'), t('overEditSet'), `${t('overEditSetS')} ${fmt(Math.ceil(sum / 100) * 100)} ₪`);
      } else { $('#oEdit').classList.remove('two'); $('#oEdit').textContent = t('overEdit') }
      openOv('over') }
    const done = msg => { closeOv('over'); closeOv('det'); render(); if (msg) toast(msg) };
    $('#oSetOnly').onclick = () => { st.setApart = false; st.sel = { ...setSel(), [pend.id]: pend }; done(t('setOnlyDone')) };
    $('#oFit').onclick = () => { st.setApart = false; st.sel = { ...setSel(), [pend.id]: pend }; suggest(); const n = Object.values(st.sel).filter(s => byId(s.id).cat !== M.setsCat).length; done(`${t('fitDone')} ${n} · ${t('remain')} ${fmt(budgetMax() - total())} ₪`) };
    $('#oApart').onclick = () => { st.setApart = true; st.sel[pend.id] = pend; done(`${t('apartDone')} ${fmt(total())} ₪`) };
    $('#oSwap').onclick = () => {
      /* أخف بديل من نفس الصنف يبقي الإجمالي ضمن الميزانية، وإلا الأرخص */
      /* أخف بديل من نفس الصنف (غير مختار مسبقاً) يبقي الإجمالي ضمن الميزانية */
      const max = budgetMax(), rest = counted();
      const opts = []; catItems(cat).filter(i => !st.sel[i.id]).forEach(i => { opts.push({ id: i.id, w: null, p: i.price }); (i.weights || []).forEach(o => opts.push({ id: i.id, w: o.w, p: o.price })) });
      opts.sort((a, b) => b.p - a.p); const fit = opts.find(o => rest + o.p <= max);
      if (!fit) { toast(t('noFit')); return }
      st.sel[fit.id] = { id: fit.id, w: fit.w }; closeOv('over'); closeOv('det'); render(); toast(nm(byId(fit.id)) + ' · ' + fmt(fit.p) + ' ₪');
    };
    $('#oEdit').onclick = () => { st.setApart = false; st.sel[pend.id] = pend; Object.values(st.sel).forEach(s => { const c = byId(s.id).cat; if (c !== M.setsCat) st.cats.add(c) }); st.b = 'o'; st.amount = Math.ceil(total() / 100) * 100; closeOv('over'); closeOv('det'); go(1) };
    return { open };
  })();

  return { open, back, render, det: Det.open, st, restore(s) { Object.assign(st, s, { cats: new Set(s.cats || []) }); for (const k in st.sel) if (!byId(k)) delete st.sel[k]; render(); openOv('mahr'); $('#mfoot').classList.add('show') } };
})();

/* ===== إعلان الدخول الأول ===== */
$('#welGo').onclick = () => { LS.set('yj-wel', '1'); Mahr.open() };

/* ===== التشغيل ===== */
paintIcons(); applyTheme(); setupOnce(); renderStatic();
if (S.welcome.enabled && !LS.get('yj-wel') && !/[?&]ownpv=1/.test(location.search) && !(() => { try { return window.parent !== window && window.parent.__OWN_ADMIN } catch (e) { return false } })()) setTimeout(() => openOv('welcome'), 600); /* v47: لا إعلان دخول في معاينة لوحة المالك */
if (S.gold && S.gold.sync && !window.__RS_EDIT) { setTimeout(goldLive, 800); setInterval(goldLive, 15 * 60e3); addEventListener('online', goldLive) }
addEventListener('pageshow', e => { if (e.persisted) stack.slice().forEach(closeOv) });

/* ===== للاستوديو: قراءة ما هو مفتوح وإرجاعه بعد إعادة تحميل المعاينة ===== */
window.__yj = {
  state() {
    const ov = {}; stack.forEach(id => { const e = document.getElementById(id); if (e) ov[id] = e.scrollTop });
    const d = $('#det'), ds = $('#dslide'), wi = $('#lbImg') && S.weddings.indexOf($('#lbImg').getAttribute('src'));
    return { y: scrollY, stack: stack.slice(), ov, pop: Pop.state(), det: d.classList.contains('show') ? { id: d.dataset.id, mode: d.dataset.mode, j: Math.round(Math.abs(ds.scrollLeft) / (ds.clientWidth || 1)) } : null,
      mahr: stack.includes('mahr') ? JSON.parse(JSON.stringify({ ...Mahr.st, cats: [...Mahr.st.cats] })) : null, wed: wi, rail: $('#rail') ? $('#rail').scrollLeft : 0, cat: curCat, rcat: Results.cat, bars: !!barsCfg(), bst: BST ? { ...BST } : null };
  },
  restore(s, hint) {
    const noAnim = document.createElement('style'); noAnim.textContent = '*,*::before,*::after{transition:none!important;animation-duration:0s!important}'; document.head.appendChild(noAnim);
    try {
      s = s || {}; hint = hint || {};
      if (s.bst) BST = s.bst;
      if (s.cat && s.cat !== curCat && CAT(s.cat) && S.categories.some(c => c.key === s.cat)) { curCat = s.cat; renderCats(); renderRail() }
      if (barsCfg() && s.bars === false && S.bars.start !== false && curCat !== barsKey() && S.categories.some(c => c.key === barsKey())) { curCat = barsKey(); renderCats(); renderRail() } else if (s.bst) barsRender();
      if (s.rail && $('#rail')) $('#rail').scrollLeft = s.rail;
      scrollTo(0, s.y || 0);
      const order = hint.home || hint.sel || hint.rcat || hint.cat ? [] : (s.stack || []);
      if (hint.item) Pop.restore({ item: hint.item }, hint.j);
      else if (hint.look) Pop.restore(hint.fitem ? { look: hint.look, item: hint.fitem, focus: true } : { look: hint.look });
      else order.forEach(id => {
        try {
          if (id === 'pop') Pop.restore(s.pop);
          else if (id === 'det' && s.det && byId(s.det.id)) { Mahr.det(s.det.id, s.det.mode); const ds = $('#dslide'); if (s.det.j) ds.scrollLeft = (getComputedStyle(ds).direction === 'rtl' ? -1 : 1) * s.det.j * ds.clientWidth }
          else if (id === 'mahr' && s.mahr) Mahr.restore(s.mahr);
          else if (id === 'lb' && s.wed > -1) openWed(s.wed);
          else if (id === 'results' && s.rcat) Results.openCat(s.rcat);
          else if (id === 'store' || id === 'results' || id === 'filter') { }
        } catch (e) { }
        const e = document.getElementById(id); if (e && s.ov && s.ov[id]) e.scrollTop = s.ov[id];
      });
      if (hint.cat) { curCat = hint.cat; renderCats(); renderRail(); const r = $('#rail'); if (r) r.scrollIntoView({ block: 'center' }) }
      if (hint.rcat) Results.openCat(hint.rcat);
      if (hint.home) { curCat = 'all'; renderCats(); renderRail(); const r = $('#rail'), c1 = r && r.querySelector('[data-item]'); if (r) r.scrollIntoView({ block: 'center' }); if (c1) c1.scrollIntoView({ inline: 'start', block: 'nearest' }) }
      if (hint.sel) { const e = document.querySelector(hint.sel); if (e) e.scrollIntoView({ block: 'center' }) }
    } finally { setTimeout(() => noAnim.remove(), 60) }
  }
};
})();

/* ===== إعلان (مثل الإغلاق يوم الجمعة): نافذة عند فتح الموقع، وشارة ثابتة أعلى الصفحة ===== */
(() => {
  const S = window.SITE || {}, n = S.notice || {}, L = () => document.documentElement.lang === 'en' ? 'en' : 'ar';
  const N = o => !o ? '' : typeof o === 'string' ? o : (o[L()] || o.ar || o.en || ''), esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const drv = s => { const m = String(s || '').match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=|thumbnail\?id=)([\w-]+)/); return m ? 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1200' : s };
  const on = () => n.on && (N(n.title) || N(n.text) || N(n.badge) || n.img);
  const icI = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>';
  function badge() { let b = document.getElementById('nbar'); if (!on() || n.badgeOn === false || !N(n.badge)) { if (b) b.remove(); return }
    if (!b) { b = document.createElement('button'); b.id = 'nbar'; b.type = 'button'; b.className = 'nbar'; const h = document.querySelector('.top'); if (!h) return; h.parentNode.insertBefore(b, h.nextSibling); b.onclick = open }
    b.innerHTML = icI + `<span>${esc(N(n.badge))}</span>` }
  function open() { if (!on()) return; let o = document.getElementById('nov'); if (!o) { o = document.createElement('div'); o.id = 'nov'; o.className = 'nov'; document.body.appendChild(o); o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-nclose]')) o.classList.remove('show') }) }
    o.innerHTML = `<div class="nbox" role="dialog" aria-modal="true">${n.img ? `<img src="${esc(drv(n.img))}" alt="">` : ''}<div class="ntx">${N(n.title) ? `<h3>${esc(N(n.title))}</h3>` : ''}${N(n.text) ? `<p>${esc(N(n.text)).replace(/\n/g, '<br>')}</p>` : ''}<button type="button" class="nok" data-nclose="1">${L() === 'en' ? 'OK' : 'حسناً'}</button></div></div>`; o.classList.add('show') }
  window.__notice = { open, badge };
  badge(); const lb = document.getElementById('lang'); if (lb) lb.addEventListener('click', () => setTimeout(badge, 30));
  if (on() && n.popup !== false && !window.__RS_EDIT) { const k = 'yj-nt-' + String(N(n.title) + N(n.text)).length; let seen = false; try { seen = n.once !== false && sessionStorage.getItem(k); sessionStorage.setItem(k, '1') } catch (e) {} if (!seen) { const go = () => { const w = document.getElementById('welcome'); if (w && (w.classList.contains('show') || w.classList.contains('open'))) return setTimeout(go, 400); open() }; setTimeout(go, 1000) } }
})();

/* v47 */

/* v49 */
