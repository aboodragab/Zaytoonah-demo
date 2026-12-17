/* Zaytoonah Stickers: fictional, browser-local portfolio store.
   Classic script: works from file://; no imports, requests or storage services. */
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fixtures = [
  {
    "id": 1,
    "category": 1,
    "title": ".NET Sticker",
    "description": "Purple die-cut vinyl for your laptop. Waterproof, 7 cm.",
    "price": 150,
    "stock": 39,
    "image": "./assets/products/dotnet.svg"
  },
  {
    "id": 2,
    "category": 1,
    "title": "Architecture Sticker",
    "description": "Clean layers, clean code. Matte vinyl, 7 cm.",
    "price": 125,
    "stock": 42,
    "image": "./assets/products/architecture.svg"
  },
  {
    "id": 3,
    "category": 2,
    "title": "Cyber Sticker",
    "description": "Neon city nights for your setup. UV-resistant vinyl, 8 cm.",
    "price": 150,
    "stock": 45,
    "image": "./assets/products/cyber.svg"
  },
  {
    "id": 4,
    "category": 1,
    "title": "Coffee & Code",
    "description": "Your daily developer ritual. Matte waterproof vinyl, 7 cm.",
    "price": 125,
    "stock": 48,
    "image": "./assets/products/coffee.svg"
  },
  {
    "id": 5,
    "category": 1,
    "title": "Git Commit Club",
    "description": "A little progress, every day. Die-cut laptop sticker, 7 cm.",
    "price": 150,
    "stock": 51,
    "image": "./assets/products/git.svg"
  },
  {
    "id": 6,
    "category": 1,
    "title": "Python Pal",
    "description": "A friendly companion for late-night builds. Gloss vinyl, 6 cm.",
    "price": 125,
    "stock": 54,
    "image": "./assets/products/python.svg"
  },
  {
    "id": 7,
    "category": 1,
    "title": "Terminal Mode",
    "description": "For those who feel at home in the terminal. Matte vinyl, 8 cm.",
    "price": 150,
    "stock": 57,
    "image": "./assets/products/terminal.svg"
  },
  {
    "id": 8,
    "category": 2,
    "title": "Level Up",
    "description": "One more level, one more adventure. Holographic-look vinyl, 7 cm.",
    "price": 175,
    "stock": 60,
    "image": "./assets/products/level.svg"
  },
  {
    "id": 9,
    "category": 2,
    "title": "Player One",
    "description": "A retro controller for your console case. Waterproof vinyl, 8 cm.",
    "price": 150,
    "stock": 63,
    "image": "./assets/products/controller.svg"
  },
  {
    "id": 10,
    "category": 2,
    "title": "Pixel Heart",
    "description": "Keep your hearts full. Glossy die-cut vinyl, 6 cm.",
    "price": 100,
    "stock": 66,
    "image": "./assets/products/heart.svg"
  },
  {
    "id": 11,
    "category": 2,
    "title": "Next Quest",
    "description": "Adventure is calling. Mountain badge in matte vinyl, 8 cm.",
    "price": 150,
    "stock": 69,
    "image": "./assets/products/quest.svg"
  },
  {
    "id": 12,
    "category": 2,
    "title": "Game On Pack",
    "description": "Three arcade stickers. Bundle price 3.00 JOD, usually 3.75 JOD.",
    "price": 300,
    "stock": 72,
    "image": "./assets/products/arcade.svg"
  },
  {
    "id": 13,
    "category": 3,
    "title": "Moonlit Sakura",
    "description": "Cherry blossoms under a crescent moon. Satin vinyl, 8 cm.",
    "price": 175,
    "stock": 75,
    "image": "./assets/products/sakura.svg"
  },
  {
    "id": 14,
    "category": 3,
    "title": "Ramen Break",
    "description": "A warm bowl for your study break. Waterproof vinyl, 7 cm.",
    "price": 150,
    "stock": 78,
    "image": "./assets/products/ramen.svg"
  },
  {
    "id": 15,
    "category": 3,
    "title": "Kawaii Cloud",
    "description": "A little cloud with a sunny outlook. Gloss vinyl, 6 cm.",
    "price": 125,
    "stock": 81,
    "image": "./assets/products/cloud.svg"
  },
  {
    "id": 16,
    "category": 3,
    "title": "Neko Notes",
    "description": "A curious cat for your notebook cover. Matte vinyl, 7 cm.",
    "price": 150,
    "stock": 84,
    "image": "./assets/products/cat.svg"
  },
  {
    "id": 17,
    "category": 3,
    "title": "Matcha Moment",
    "description": "A small reminder to slow down. Satin vinyl, 7 cm.",
    "price": 150,
    "stock": 87,
    "image": "./assets/products/matcha.svg"
  },
  {
    "id": 18,
    "category": 3,
    "title": "Tokyo After Dark",
    "description": "A neon skyline for your travel journal. Gloss vinyl, 8 cm.",
    "price": 175,
    "stock": 90,
    "image": "./assets/products/tokyo.svg"
  },
  {
    "id": 19,
    "category": 4,
    "title": "Small Steps",
    "description": "Celebrate your daily progress. Matte vinyl, 7 cm.",
    "price": 125,
    "stock": 93,
    "image": "./assets/products/steps.svg"
  },
  {
    "id": 20,
    "category": 4,
    "title": "Stay Curious",
    "description": "Make room for your next big idea. Die-cut vinyl, 8 cm.",
    "price": 150,
    "stock": 96,
    "image": "./assets/products/curious.svg"
  },
  {
    "id": 21,
    "category": 4,
    "title": "Grow Your Way",
    "description": "A tiny plant, a fresh beginning. Waterproof vinyl, 7 cm.",
    "price": 125,
    "stock": 99,
    "image": "./assets/products/grow.svg"
  },
  {
    "id": 22,
    "category": 4,
    "title": "Made of Sunshine",
    "description": "Bring a little warmth to your water bottle. Gloss vinyl, 7 cm.",
    "price": 150,
    "stock": 102,
    "image": "./assets/products/sunshine.svg"
  },
  {
    "id": 23,
    "category": 4,
    "title": "Olive Branch",
    "description": "A little piece of home, inspired by Jordan. Matte vinyl, 8 cm.",
    "price": 175,
    "stock": 105,
    "image": "./assets/products/olive.svg"
  },
  {
    "id": 24,
    "category": 4,
    "title": "Good Days Duo",
    "description": "Two feel-good vinyl stickers. 2.00 JOD, usually 2.50 JOD.",
    "price": 200,
    "stock": 108,
    "image": "./assets/products/gooddays.svg"
  }
];
  const homeStrings = {
  "en": {
    "Name1": "this is my long string",
    "Bitmap1": "[base64 mime encoded serialized .NET Framework object]",
    "Icon1": "[base64 mime encoded string representing a byte array form of the .NET Framework object]",
    "ButtonText": "Let's Build It!",
    "RequiredError": "This field is required.",
    "Welcome": "Express your world with unique stickers!",
    "BadgeText": "🔥 Legendary quality waterproof & scratch-resistant",
    "SubTitle": "Legendary quality waterproof & scratch-resistant stickers. Upgrade your laptop setup.",
    "BrowseBtn": "Browse Exclusive Collections 🚀",
    "BestsellersBtn": "BestsellersBtn",
    "PremiumText": "PremiumText",
    "Feature1Title": "Waterproof & Scratch Resistant",
    "Feature1Desc": "Long-lasting vinyl protection layer.",
    "Feature2Title": "Fast & Flexible Delivery",
    "Feature2Desc": "We deliver to all governorates quickly.",
    "Feature3Title": "Ultra-Precise Laser Cut",
    "Feature3Desc": "Clean edges that blend with your devices.",
    "BrowseInterest": "Browse by Interest",
    "AllCollections": "All Collections 🚀",
    "Loading": "Loading collections...",
    "NoCategories": "No collections available",
    "NoCategoriesDesc": "We are working on adding new categories soon!",
    "Bestsellers": "Most Demanded Stickers",
    "LiveUpdate": "Live Update 🔥",
    "BestsellerBadge": "Bestseller 🔥",
    "Sticker1Title": "Sticker1Title",
    "Sticker1Desc": "Sticker1Desc",
    "Currency": "JOD",
    "AddToCart": "Add to Cart 🛒",
    "NewBadge": "New ✨",
    "Sticker2Title": "Sticker2Title",
    "Sticker2Desc": "Sticker2Desc",
    "Sticker3Title": "Sticker3Title",
    "Sticker3Desc": "Sticker3Desc",
    "Sticker4Title": "Sticker4Title",
    "Sticker4Desc": "Sticker4Desc",
    "Testimonials": "Success Partners & Reviews",
    "RealImages": "Real Images 📸",
    "Review1User": "أحمد",
    "Review1Text": "\"Amazing quality! Washed my laptop multiple times and colors didn't fade.\"",
    "Review2User": "Sarah A. (UI Designer)",
    "Review2Text": "\"Ultra-clean laser cuts and royal colors. Gives a premium office look.\"",
    "Review3User": "Omar K. (Gamer)",
    "Review3Text": "\"Fast shipping, sticks strongly on PC case and easy to remove with no residue.\"",
    "Cart_Title": "Shopping Cart",
    "Cart_Close": "Close cart",
    "Cart_Loading": "Loading cart",
    "Cart_Empty_Title": "Your cart is currently empty",
    "Cart_Empty_Subtitle": "You haven’t chosen your stickers yet... time to explore 👀",
    "Cart_Browse_Collections": "Browse collections",
    "Cart_Decrease_Quantity": "Decrease quantity",
    "Cart_Increase_Quantity": "Increase quantity",
    "Cart_Remove_Item": "Remove from cart",
    "Cart_Total": "Total",
    "Cart_Checkout": "Proceed to checkout and confirm delivery",
    "Currency_JOD": "JOD"
  },
  "ar": {
    "Name1": "this is my long string",
    "Bitmap1": "[base64 mime encoded serialized .NET Framework object]",
    "Icon1": "[base64 mime encoded string representing a byte array form of the .NET Framework object]",
    "ButtonText": "لنقم بالبناء!",
    "RequiredError": "هذا الحقل مطلوب ولا يمكن تركه فارغاً.",
    "Welcome": "عبّر عن عالمك بستيكرز فريد!",
    "BadgeText": "🔥 جودة أسطورية مقاومة للماء والخدش",
    "SubTitle": "ملصقات ملوكية بدقة طباعة متناهية مقاومة للماء والخدش. انقل لابتوبك إلى ليفل آخر.",
    "BrowseBtn": "تصفح المجموعات الحصرية 🚀",
    "BestsellersBtn": "الأكثر طلباً",
    "PremiumText": "Zaytoonah Premium",
    "Feature1Title": "مقاومة كاملة للماء والخدش",
    "Feature1Desc": "طبقة حماية فينيل (Vinyl) تدوم طويلاً.",
    "Feature2Title": "توصيل سريع ومرن",
    "Feature2Desc": "نوصل طلبيتك بأسرع وقت لجميع المحافظات.",
    "Feature3Title": "قص ليزر دقيق جداً",
    "Feature3Desc": "حواف نظيفة ومثالية تندمج مع أجهزتك.",
    "BrowseInterest": "تصفح حسب اهتمامك",
    "AllCollections": "كل المجموعات 🚀",
    "Loading": "جاري تحميل المجموعات...",
    "NoCategories": "لا توجد مجموعات حالياً",
    "NoCategoriesDesc": "نحن نعمل على إضافة تصنيفات جديدة قريباً!",
    "Bestsellers": "الستيكرز الأكثر طلباً وشهرة",
    "LiveUpdate": "تحديث فوري 🔥",
    "BestsellerBadge": "الأكثر مبيعاً 🔥",
    "Sticker1Title": "[UNTRANSLATED: Sticker1Title]",
    "Sticker1Desc": "[UNTRANSLATED: Sticker1Desc]",
    "Currency": "د.أ",
    "AddToCart": "إضافة للسلة 🛒",
    "NewBadge": "جديد ✨",
    "Sticker2Title": "[UNTRANSLATED: Sticker2Title]",
    "Sticker2Desc": "[UNTRANSLATED: Sticker2Desc]",
    "Sticker3Title": "[UNTRANSLATED: Sticker3Title]",
    "Sticker3Desc": "[UNTRANSLATED: Sticker3Desc]",
    "Sticker4Title": "[UNTRANSLATED: Sticker4Title]",
    "Sticker4Desc": "[UNTRANSLATED: Sticker4Desc]",
    "Testimonials": "شركاء النجاح وآراء زبائننا",
    "RealImages": "صور حقيقية 📸",
    "Review1User": "Ahmed",
    "Review1Text": "\"الستيكرز جودتها خرافية! صرت غاسل اللابتوب ومسحه مية مرة وما تغيرت الألوان.\"",
    "Review2User": "سارة (مصممة واجهات)",
    "Review2Text": "\"القص الليزري نظيف جداً وتفاصيل الألوان ملوكية، بتعطي اللابتوب منظر فخم.\"",
    "Review3User": "عمر خ. (جيمر)",
    "Review3Text": "\"التوصيل سريع والستيكرز بتلصق بقوة على الكيس وسهلة الإزالة بدون أثر صمغ.\"",
    "Cart_Title": "سلة المشتريات",
    "Cart_Close": "إغلاق السلة",
    "Cart_Loading": "جاري تحميل السلة",
    "Cart_Empty_Title": "سلتك فارغة حالياً",
    "Cart_Empty_Subtitle": "لسه ما اخترتي ستيكراتك.. وقت الاستكشاف 👀",
    "Cart_Browse_Collections": "تصفح المجموعات",
    "Cart_Decrease_Quantity": "إنقاص الكمية",
    "Cart_Increase_Quantity": "زيادة الكمية",
    "Cart_Remove_Item": "حذف من السلة",
    "Cart_Total": "المجموع",
    "Cart_Checkout": "إتمام الطلب وتأكيد التوصيل",
    "Currency_JOD": "د.أ"
  }
};
  const arabicProducts = [
    ['ستيكر دوت نت','فينيل بنفسجي مقصوص بدقة للابتوب. مقاوم للماء، ٧ سم.'],
    ['معمارية نظيفة','طبقات مرتبة وكود أنيق. فينيل مطفي، ٧ سم.'],
    ['مدينة سايبر','أضواء مدينة نيون لمكتبك. فينيل مقاوم للشمس، ٨ سم.'],
    ['قهوة وبرمجة','طقوس المبرمج اليومية. فينيل مطفي مقاوم للماء، ٧ سم.'],
    ['نادي Git Commit','قليل من التقدم كل يوم. ستيكر لابتوب مقصوص بدقة، ٧ سم.'],
    ['صديق بايثون','رفيق لطيف لجلسات البرمجة الليلية. فينيل لامع، ٦ سم.'],
    ['وضع التيرمنال','لمن يجد راحته بين الأوامر. فينيل مطفي، ٨ سم.'],
    ['المستوى التالي','مستوى جديد ومغامرة جديدة. فينيل بمظهر هولوغرافي، ٧ سم.'],
    ['اللاعب الأول','يد تحكم كلاسيكية لحقيبة جهازك. فينيل مقاوم للماء، ٨ سم.'],
    ['قلب بكسل','حافظ على قلوبك ممتلئة. فينيل لامع مقصوص بدقة، ٦ سم.'],
    ['المهمة القادمة','المغامرة تناديك. شارة جبلية من الفينيل المطفي، ٨ سم.'],
    ['باقة جيم أون','ثلاثة ستيكرز أركيد. سعر الباقة ٣٫٠٠ د.أ بدلاً من ٣٫٧٥ د.أ.'],
    ['ساكورا تحت القمر','أزهار الكرز تحت هلال مضيء. فينيل ساتان، ٨ سم.'],
    ['استراحة رامن','طبق دافئ لاستراحة الدراسة. فينيل مقاوم للماء، ٧ سم.'],
    ['غيمة لطيفة','غيمة صغيرة بروح مشرقة. فينيل لامع، ٦ سم.'],
    ['ملاحظات نيكو','قطة فضولية لغلاف دفترك. فينيل مطفي، ٧ سم.'],
    ['لحظة ماتشا','تذكير صغير بأن تتمهل. فينيل ساتان، ٧ سم.'],
    ['ليالي طوكيو','أفق نيون لدفتر رحلاتك. فينيل لامع، ٨ سم.'],
    ['خطوات صغيرة','احتفل بتقدمك اليومي. فينيل مطفي، ٧ سم.'],
    ['ابقَ فضولياً','افتح مساحة لفكرتك الكبيرة القادمة. فينيل مقصوص بدقة، ٨ سم.'],
    ['انمُ بطريقتك','نبتة صغيرة وبداية جديدة. فينيل مقاوم للماء، ٧ سم.'],
    ['من أشعة الشمس','دفء صغير لزجاجة الماء. فينيل لامع، ٧ سم.'],
    ['غصن زيتون','قطعة صغيرة من الوطن مستوحاة من الأردن. فينيل مطفي، ٨ سم.'],
    ['ثنائي الأيام الجميلة','ستيكران لرفع المعنويات. ٢٫٠٠ د.أ بدلاً من ٢٫٥٠ د.أ.']
  ];
  const categories = [
    { id:1, en:'Developer Life', ar:'عالم البرمجة', image:'./assets/images/cat-dev.jpeg' },
    { id:2, en:'Gaming Club', ar:'عالم الألعاب', image:'./assets/images/cat-gaming.jpeg' },
    { id:3, en:'Anime Studio', ar:'عالم الأنمي', image:'./assets/images/cat-anime.jpg' },
    { id:4, en:'Daily Inspiration', ar:'عبارات ملهمة', image:'./assets/images/cat-quotes.jpeg' }
  ];
  const main = $('#main'), cartDialog = $('#cart-dialog'), orderDialog = $('#order-dialog');
  let language = 'ar', dark = false, cart, orders, stock, nextOrder, detailQuantity = 1;
  let route = { path:'home', params:new URLSearchParams() }, filters = { query:'', category:0 };
  let toastTimer, customer;
  const t = (en, ar) => language === 'ar' ? ar : en;
  const homeText = key => homeStrings[language][key];
  const product = id => fixtures.find(p => p.id === Number(id));
  const name = p => t(p.title, arabicProducts[p.id - 1][0]);
  const description = p => t(p.description, arabicProducts[p.id - 1][1]);
  const categoryName = id => { const c = categories.find(c => c.id === id); return c ? t(c.en,c.ar) : ''; };
  const money = cents => (cents / 100).toFixed(2) + ' ' + t('JOD','د.أ');
  const total = items => items.reduce((sum,item) => sum + item.price * item.quantity, 0);
  const quantity = () => cart.reduce((sum,item) => sum + item.quantity, 0);
  const cartItems = () => cart.map(item => ({ ...product(item.id), quantity:item.quantity }));
  const packItems = items => items.map(item => ({ ...item }));
  const statusText = status => ({Processing:t('Processing','قيد التجهيز'),Shipped:t('Shipped','تم الشحن'),Delivered:t('Delivered','تم التوصيل')})[status];
  const icon = kind => `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${kind === 'back' ? 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.42-1.41L7.83 13H20z' : 'M9.5 3a6.5 6.5 0 1 0 4.02 11.61L19.9 21 21 19.9l-6.39-6.38A6.5 6.5 0 0 0 9.5 3m0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9'}"/></svg>`;
  const link = (label, href, classes = '') => `<a class="btn ${classes}" href="#${href}">${label}</a>`;
  const button = (label, action, classes = '', extra = '') => `<button type="button" class="btn ${classes}" data-action="${action}" ${extra}>${label}</button>`;
  const empty = () => `<div class="empty-state"><h2>${t('Your cart is empty','السلة فارغة')}</h2><p>${t('Add some stickers before checking out.','أضف بعض الستيكرز قبل إتمام الطلب.')}</p>${link(t('Browse Stickers','الذهاب للستيكرز'),'stickers')}</div>`;

  function seed() {
    cart = [{id:1,quantity:2},{id:4,quantity:1},{id:13,quantity:2}];
    stock = new Map(fixtures.map(p => [p.id,p.stock]));
    customer = { name:'Lina Haddad', phone:'0790000000', address:'University Street, Amman, Jordan' };
    const makeOrder = (id,date,status,items) => ({id,date,status,customer:{...customer},items:packItems(items),total:total(items)});
    orders = [makeOrder(1048,'2026-12-14','Shipped',cartItems()), makeOrder(1032,'2026-12-08','Delivered',[
      {...product(9),quantity:2},{...product(14),quantity:1},{...product(20),quantity:1},{...product(10),quantity:1}
    ])];
    nextOrder = 1052;
  }
  function toast(message) {
    clearTimeout(toastTimer); $('#toast').textContent = message; $('#toast').hidden = false;
    toastTimer = setTimeout(() => { $('#toast').hidden = true; }, 4200);
  }
  function updateBadge() {
    $('#cart-badge').textContent = quantity(); $('#cart-badge').hidden = quantity() === 0;
    $('#cart-button').setAttribute('aria-label', t('Open shopping cart','فتح سلة التسوق') + ` (${quantity()})`);
  }
  function header() {
    document.documentElement.lang = language; document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('dark',dark);
    document.querySelector('meta[name="theme-color"]').content = dark ? '#061f14' : '#f2faf5';
    $('#language-button').textContent = t('العربية','English');
    $('#theme-button').innerHTML = `<span aria-hidden="true">${dark?'☀️':'🌙'}</span><span>${dark?t('Light','فاتح'):t('Dark','داكن')}</span>`;
    $('#theme-button').setAttribute('aria-label',t('Toggle theme','تبديل المظهر'));
    $('#profile-link').textContent = t('Profile','الملف الشخصي'); updateBadge();
  }
  function productCard(p, featured = false) {
    const tag = featured ? 'h3' : 'h2';
    const badge = featured ? (p.id === 1 ? homeText('BestsellerBadge') : p.id === 2 ? homeText('NewBadge') : '') : categoryName(p.category);
    return `<article class="product-card" data-product-id="${p.id}"><a href="#sticker/${p.id}" class="product-image" aria-label="${escape(name(p))}"><img src="${p.image}" alt="${escape(name(p))}" width="480" height="480">${badge?`<span class="product-badge ${featured&&p.id===2?'new':''}">${escape(badge)}</span>`:''}</a>
      <div class="product-body"><${tag}><a href="#sticker/${p.id}">${escape(name(p))}</a></${tag}><p>${escape(description(p))}</p><div class="product-bottom"><strong class="product-price">${money(p.price)}</strong>${featured?button(homeText('AddToCart'),'add','small',`data-id="${p.id}"`):link(t('View','عرض'),`sticker/${p.id}`)}</div></div></article>`;
  }
  function collectionCard(c, full = false) {
    return `<article class="collection-card"><a href="#stickers?categoryId=${c.id}"><img class="collection-image" src="${c.image}" alt="${escape(t(c.en,c.ar))}" width="400" height="220"></a><div class="collection-label"><${full?'h2':'h3'}><a href="#stickers?categoryId=${c.id}">${escape(t(c.en,c.ar))}</a></${full?'h2':'h3'}>${full?`<p>${t('Explore products in this category and related collections.','استكشف منتجات هذا التصنيف والمجموعات المرتبطة به.')}</p>${link(t('View Category','عرض التصنيف'),`stickers?categoryId=${c.id}`,'wide')}`:''}</div></article>`;
  }
  function renderHome() {
    main.innerHTML = `<section class="hero"><div class="hero-grid"><div class="hero-copy"><span class="hero-chip">${escape(homeText('BadgeText'))}</span><h1>${escape(homeText('Welcome'))}</h1><p class="hero-subtitle">${escape(homeText('SubTitle'))}</p><div class="hero-buttons">${link(homeText('BrowseBtn'),'stickers')}${button('🔥 '+t('Bestsellers','الأكثر مبيعاً'),'bestsellers','outline')}</div></div>
      <div class="hero-art"><div class="hero-circle"><div class="hero-float dev"><img src="./assets/images/cat-dev.jpeg" alt="${t('Developer Sticker','ستيكر برمجة')}" width="80" height="80"></div><div class="hero-float gaming"><img src="./assets/images/cat-gaming.jpeg" alt="${t('Gaming Sticker','ستيكر ألعاب')}" width="80" height="80"></div><div class="hero-logo"><img src="./assets/images/logo-icon.jpeg" alt="Zaytoonah Stickers Logo" width="144" height="144"></div><p class="hero-premium">${t('Premium vinyl stickers','ستيكرز فينيل فاخرة')}</p></div></div></div></section>
      <section class="home-section feature-grid">${['💧','🚀','📐'].map((emoji,i)=>`<div class="feature"><div class="feature-icon">${emoji}</div><div><h3>${escape(homeText(`Feature${i+1}Title`))}</h3><p>${escape(homeText(`Feature${i+1}Desc`))}</p></div></div>`).join('')}</section>
      <section class="home-section"><div class="section-heading"><h2>${escape(homeText('BrowseInterest'))}</h2>${link(homeText('AllCollections'),'categories','subtle')}</div><div class="collection-grid">${categories.map(c=>collectionCard(c)).join('')}</div></section>
      <section class="home-section" id="bestsellers"><div class="section-heading"><h2>${escape(homeText('Bestsellers'))}</h2><span class="section-note">${escape(homeText('LiveUpdate'))}</span></div><div class="featured-grid">${fixtures.slice(0,4).map(p=>productCard(p,true)).join('')}</div></section>
      <section class="home-section"><div class="section-heading"><h2>${escape(homeText('Testimonials'))}</h2><span class="section-note">${escape(homeText('RealImages'))}</span></div><div class="reviews-grid">${[1,2,3].map((n)=>`<article class="review"><div class="review-top"><div class="review-user"><span class="review-avatar">${t(['A','S','O'][n-1],['أ','س','ع'][n-1])}</span><span>${escape(homeText(`Review${n}User`))}</span></div><span class="stars" aria-label="${t('5 out of 5 stars','٥ من ٥ نجوم')}">⭐⭐⭐⭐⭐</span></div><p>${escape(n===1?t('The colors are so vivid. My water bottle has been through dozens of washes and the sticker still looks new.','الألوان رائعة! غسلت زجاجة الماء عشرات المرات وما زال الستيكر يبدو جديداً.'):homeText(`Review${n}Text`))}</p></article>`).join('')}</div></section>`;
  }
  function renderCategories() {
    main.innerHTML = `<section class="page-section collections-full"><div class="page-heading heading-row"><div><h1>${t('All Categories','كل التصنيفات')}</h1><p class="muted">${t('Browse all available sticker collections and choose the category that fits you.','تصفح كل مجموعات الستيكرز المتوفرة واختر التصنيف المناسب لك.')}</p></div>${link(icon('back')+t('Back Home','الرجوع للرئيسية'),'home','outline')}</div><div class="collection-grid">${categories.map(c=>collectionCard(c,true)).join('')}</div></section>`;
  }
  function renderCatalog() {
    main.innerHTML = `<section class="page-section"><div class="page-heading"><h1>${t('All Stickers','كل الستيكرز')}</h1><p>${t('Browse all stickers, search, or filter by category.','تصفح كل الستيكرز، وابحث أو فلتر حسب التصنيف.')}</p></div><div class="filters"><div class="search-wrap">${icon('search')}<label class="sr-only" for="search">${t('Search stickers','البحث عن ستيكر')}</label><input id="search" class="filter-input" type="search" placeholder="${t('Search stickers...','ابحث عن ستيكر...')}" value="${escape(filters.query)}"></div><label class="sr-only" for="category">${t('Category','التصنيف')}</label><select id="category" class="filter-select"><option value="0">${t('All Categories','كل التصنيفات')}</option>${categories.map(c=>`<option value="${c.id}" ${filters.category===c.id?'selected':''}>${escape(t(c.en,c.ar))}</option>`).join('')}</select></div><p class="results-count" id="results-count" role="status"></p><div id="catalog-results"></div></section>`;
    updateResults();
  }
  function updateResults() {
    const query = filters.query.trim().toLocaleLowerCase();
    const matches = fixtures.filter(p=>(!filters.category||p.category===filters.category)&&`${p.title} ${p.description} ${arabicProducts[p.id-1].join(' ')} ${categoryName(p.category)}`.toLocaleLowerCase().includes(query));
    $('#results-count').textContent = t('Results count: ','عدد النتائج: ')+matches.length;
    $('#catalog-results').innerHTML = matches.length ? `<div class="catalog-grid">${matches.map(p=>productCard(p)).join('')}</div>` : `<div class="empty-state"><h2>${t('No results found','لا توجد نتائج')}</h2><p>${t('Try changing the search term or selected category.','جرّب تغيير كلمة البحث أو التصنيف.')}</p>${button(t('Clear filters','مسح الفلاتر'),'clear-filters','outline')}</div>`;
  }
  function renderProduct() {
    const p = product(route.path.split('/')[1]);
    if (!p) { main.innerHTML = `<section class="page-section"><div class="empty-state"><h1>${t('Sticker not found','الستيكر غير موجود')}</h1>${link(t('Back to Stickers','الرجوع للستيكرز'),'stickers')}</div></section>`; return; }
    detailQuantity = Math.max(1,Math.min(detailQuantity,stock.get(p.id)||1));
    const related = fixtures.filter(item=>item.id!==p.id&&item.category===p.category).slice(0,4);
    main.innerHTML = `<section class="detail-page"><div class="detail-back">${link(icon('back')+t('Back to Stickers','الرجوع للستيكرز'),'stickers','text')}</div><div class="sticker-hero-card ${language==='ar'?'rtl-mode':'ltr-mode'}"><div class="sticker-hero-image-side"><img class="sticker-hero-image" src="${p.image}" alt="${escape(name(p))}" width="480" height="480"></div><div class="sticker-hero-content-side"><div class="sticker-hero-top"><div><h1 class="sticker-title">${escape(name(p))}</h1><div class="sticker-price">${money(p.price)}</div></div><p class="sticker-description">${escape(description(p))}</p><div class="sticker-qty-box"><div class="sticker-qty-info"><div class="sticker-qty-label">${t('Quantity','الكمية')}</div><div class="sticker-stock in-stock">${stock.get(p.id)?t(`Available: ${stock.get(p.id)} pcs`,`المتوفر: ${stock.get(p.id)} قطعة`):t('Out of stock','غير متوفر حالياً')}</div></div><div class="sticker-counter"><button type="button" class="counter-btn" data-action="detail-minus" aria-label="${t('Decrease quantity','تقليل الكمية')}" ${detailQuantity<=1?'disabled':''}>−</button><span class="counter-value">${detailQuantity}</span><button type="button" class="counter-btn" data-action="detail-plus" aria-label="${t('Increase quantity','زيادة الكمية')}" ${detailQuantity>=stock.get(p.id)?'disabled':''}>+</button></div></div></div><div class="sticker-actions">${button(t('Add to Cart','إضافة إلى السلة'),'add-detail','sticker-action-btn filled-btn',`data-id="${p.id}" ${stock.get(p.id)?'':'disabled'}`)}${button(t('Buy Now','شراء مباشر'),'buy-now','outline sticker-action-btn outline-btn',`data-id="${p.id}" ${stock.get(p.id)?'':'disabled'}`)}</div></div></div>
      <section class="related-section"><div class="related-header"><span class="related-header-icon">✨</span><h2 class="related-header-title">${t('You may also like','ستيكرز مشابهة')}</h2></div><div class="category-grid">${related.map(r=>`<a class="category-card related-card" href="#sticker/${r.id}"><div class="category-card-image-wrap"><img class="category-card-image" src="${r.image}" alt="${escape(name(r))}" width="480" height="480"></div><div class="category-card-body"><h3 class="category-card-title related-card-title">${escape(name(r))}</h3><p class="related-card-price">${money(r.price)}</p></div></a>`).join('')}</div></section></section>`;
  }
  function renderCheckout() {
    main.innerHTML = `<section class="checkout-page"><div class="page-heading"><h1>${t('Checkout','إتمام الطلب')}</h1><p class="muted">${t('Complete your order details and confirm your purchase.','أكمل معلومات الطلب ثم أكد الشراء.')}</p></div>${cart.length?`<div class="checkout-layout"><div class="checkout-panel"><form id="checkout-form" class="checkout-form"><div><h2>${t('Customer Details','معلومات العميل')}</h2><p>${t('Enter the essential delivery information.','أدخل معلومات التوصيل الأساسية.')}</p></div>
      <div class="field"><label for="customer-name">${t('Full name','الاسم الكامل')}</label><input id="customer-name" name="name" value="${escape(customer.name)}" required minlength="2" maxlength="80" autocomplete="off"></div>
      <div class="field"><label for="customer-phone">${t('Phone number','رقم الهاتف')}</label><input id="customer-phone" name="phone" type="tel" value="${escape(customer.phone)}" required minlength="7" maxlength="25" autocomplete="off"></div>
      <div class="field"><label for="customer-address">${t('Shipping address','عنوان التوصيل')}</label><textarea id="customer-address" name="address" rows="4" required minlength="10" maxlength="300" autocomplete="off">${escape(customer.address)}</textarea></div><p id="form-error" class="form-error" role="alert" hidden></p><div><button type="submit" class="btn">${t('Place Order','تأكيد الطلب')}</button></div></form></div>
      <aside class="checkout-panel summary"><div><h2>${t('Order Summary','ملخص الطلب')}</h2><p>${t(`${quantity()} item(s) in your cart`,`${quantity()} منتج في السلة`)}</p></div><div class="summary-lines">${cartItems().map(item=>`<div class="summary-item"><img src="${item.image}" alt="${escape(name(item))}" width="64" height="64"><div class="summary-item-content"><h3>${escape(name(item))}</h3><p>${t('Qty: ','الكمية: ')}${item.quantity}</p></div><strong>${money(item.price*item.quantity)}</strong></div>`).join('')}</div><div class="summary-total"><span>${t('Subtotal','المجموع')}</span><span>${money(total(cartItems()))}</span></div><small>${t('Orders in this portfolio demo are simulated locally. No payment or real purchase is made.','الطلبات في هذا العرض التجريبي محاكاة محلية. لا يتم إجراء أي دفع أو شراء حقيقي.')}</small></aside></div>`:empty()}</section>`;
  }
  function renderProfile() {
    main.innerHTML = `<section class="profile-page"><div class="profile-header"><h1 class="profile-title">${t('My Account','حسابي')}</h1><p class="profile-subtitle">${t('Your personal info and order history','معلوماتك الشخصية وطلباتك السابقة')}</p></div><div class="profile-grid"><section class="profile-card profile-info-card"><h2 class="section-title">${t('Account Information','معلومات الحساب')}</h2><div class="info-list">${[[t('Name','الاسم'),t('Lina Haddad','لينا حداد')],[t('Email','البريد الإلكتروني'),'lina@example.com'],[t('Phone Number','رقم الهاتف'),'0790000000']].map(([label,value])=>`<div class="info-item"><span class="info-label">${label}</span><span class="info-value">${value}</span></div>`).join('')}</div><div class="profile-actions">${button(t('Reset demo','إعادة ضبط العرض'),'reset','logout-btn outline')}</div></section>
      <section class="profile-card profile-orders-card"><div class="orders-head"><h2 class="section-title">${t('My Orders','طلباتي')}</h2><span class="orders-count">${t(`${orders.length} Orders`,`${orders.length} طلب`)}</span></div><div class="orders-list">${orders.map(order=>`<article class="order-item"><div class="order-main"><div><h3 class="order-number">${t('Order','رقم الطلب')} #${order.id}</h3><p class="order-date">${order.date}</p></div><span class="order-status-chip">${statusText(order.status)}</span></div><div class="order-meta"><div><span class="meta-label">${t('Total','الإجمالي')}: </span><span class="meta-value">${money(order.total)}</span></div><div><span class="meta-label">${t('Phone','الهاتف')}: </span><span class="meta-value">${escape(order.customer.phone)}</span></div></div><div class="order-actions">${button(t('View Details','عرض التفاصيل'),'order-details','outline',`data-id="${order.id}"`)}</div></article>`).join('')}</div></section></div></section>`;
  }
  function renderCart() {
    const focused = document.activeElement?.dataset.focusKey;
    cartDialog.className = 'cart-drawer ' + (language==='ar'?'rtl-mode':'ltr-mode');
    cartDialog.innerHTML = `<div class="cart-drawer-header"><div><h2 class="cart-title" id="cart-title">${t('Shopping Cart','سلة التسوق')}</h2><p class="cart-subtitle">${t(`${quantity()} item(s)`,`${quantity()} منتج`)}</p></div><button type="button" class="icon-btn" data-action="close-cart" aria-label="${t('Close cart','إغلاق السلة')}">×</button></div><div class="cart-drawer-body"><div class="cart-items">${cart.length?cartItems().map(item=>`<div class="cart-item"><img class="cart-item-image" src="${item.image}" alt="${escape(name(item))}" width="72" height="72"><div class="cart-item-content"><div class="cart-item-top"><h3 class="cart-item-title">${escape(name(item))}</h3><button class="cart-remove-btn" type="button" data-action="cart-remove" data-id="${item.id}" aria-label="${t('Remove ','حذف ')+escape(name(item))}">×</button></div><div class="cart-item-price">${money(item.price)}</div><div class="cart-item-bottom"><div class="cart-qty-box"><button class="qty-btn" type="button" data-action="cart-minus" data-id="${item.id}" data-focus-key="minus-${item.id}" aria-label="${t('Decrease quantity','تقليل الكمية')}">−</button><span class="qty-value">${item.quantity}</span><button class="qty-btn" type="button" data-action="cart-plus" data-id="${item.id}" data-focus-key="plus-${item.id}" aria-label="${t('Increase quantity','زيادة الكمية')}" ${item.quantity>=stock.get(item.id)?'disabled':''}>+</button></div><strong class="cart-line-total">${money(item.price*item.quantity)}</strong></div></div></div>`).join(''):`<div class="cart-empty"><div class="cart-empty-icon">🛒</div><h3 class="cart-empty-title">${t('Your cart is empty','السلة فارغة')}</h3><p class="cart-empty-text">${t('Add some stickers to your cart.','أضف بعض الستيكرز إلى السلة.')}</p></div>`}</div></div><div class="cart-drawer-footer"><div class="cart-total-row"><span>${t('Subtotal','المجموع')}</span><strong>${money(total(cartItems()))}</strong></div><div class="cart-actions">${button(t('View Cart','عرض السلة'),'view-cart','outline wide')}${link(t('Checkout','إتمام الطلب'),'checkout','wide')}</div></div>`;
    if (focused && cartDialog.open) ($(`[data-focus-key="${focused}"]`,cartDialog)||$('[data-action="close-cart"]',cartDialog)).focus();
    updateBadge();
  }
  function openCart() { renderCart(); if (!cartDialog.open) cartDialog.showModal(); }
  function showOrder(id) {
    const order = orders.find(order=>order.id===id); if (!order) return;
    orderDialog.innerHTML = `<div class="dialog-heading"><h2 id="order-dialog-title">${t('Order Details','تفاصيل الطلب')}</h2><button type="button" class="icon-btn" data-action="close-order" aria-label="${t('Close','إغلاق')}">×</button></div><div class="dialog-body"><div class="details-top">${[[t('Order Number','رقم الطلب'),'#'+order.id],[t('Status','الحالة'),statusText(order.status)],[t('Name','الاسم'),order.customer.name],[t('Phone','الهاتف'),order.customer.phone],[t('Address','العنوان'),order.customer.address],[t('Total','الإجمالي'),money(order.total)]].map(([key,value])=>`<div class="details-row"><span class="details-label">${key}</span><span class="details-value">${escape(value)}</span></div>`).join('')}</div><h3 class="items-title">${t('Order Items','عناصر الطلب')}</h3><div class="items-list">${order.items.map(item=>`<div class="item-card"><img class="item-image" src="${item.image}" alt="${escape(name(item))}" width="68" height="68"><div class="item-body"><h4 class="item-title">${escape(name(item))}</h4><p class="item-sub">${t('Qty','الكمية')}: ${item.quantity}</p><p class="item-sub">${t('Unit Price','سعر الوحدة')}: ${money(item.price)}</p></div></div>`).join('')}</div></div><div class="dialog-actions">${button(t('Close','إغلاق'),'close-order','text')}</div>`;
    orderDialog.showModal();
  }
  function add(id,amount) {
    const p = product(id); if (!p || !Number.isInteger(amount) || amount<1 || !stock.get(p.id)) return false;
    const item = cart.find(item=>item.id===p.id), previous = item?.quantity||0;
    const next = Math.min(stock.get(p.id),previous+amount);
    if (item) item.quantity = next; else cart.push({id:p.id,quantity:next});
    updateBadge();
    toast(next<previous+amount?t('Available stock limit reached','تم الوصول للكمية المتوفرة'):t('Added to cart','تمت الإضافة إلى السلة'));
    return true;
  }
  function readRoute() {
    const hash = location.hash.slice(1).replace(/^\//,'') || 'home';
    const index = hash.indexOf('?');
    return { path:index<0?hash:hash.slice(0,index), params:new URLSearchParams(index<0?'':hash.slice(index+1)) };
  }
  function navigate(path) { if (location.hash === '#'+path) render(); else location.hash = path; }
  function render() {
    header();
    if (route.path === 'home') renderHome();
    else if (route.path === 'categories') renderCategories();
    else if (route.path === 'stickers' || route.path === 'cart') renderCatalog();
    else if (route.path.startsWith('sticker/')) renderProduct();
    else if (route.path === 'checkout') renderCheckout();
    else if (route.path === 'profile' || route.path === 'orders') renderProfile();
    else main.innerHTML = `<section class="page-section"><div class="empty-state"><h1>${t('Page not found','الصفحة غير موجودة')}</h1>${link(t('Back Home','الرجوع للرئيسية'),'home')}</div></section>`;
    const title = route.path==='home'?t('Home','الرئيسية'):route.path==='checkout'?t('Checkout','إتمام الطلب'):route.path==='categories'?t('Categories','التصنيفات'):route.path.startsWith('sticker/')?t('Sticker Details','تفاصيل الستيكر'):route.path==='profile'?t('My Account','حسابي'):t('Stickers','الستيكرز');
    document.title = title + ' - Zaytoonah Stickers';
  }
  function routeChanged() {
    cartDialog.close(); orderDialog.close();
    route = readRoute(); detailQuantity = 1;
    filters = { query:route.params.get('q')||'', category:categories.some(c=>c.id===Number(route.params.get('categoryId')))?Number(route.params.get('categoryId')):0 };
    render(); window.scrollTo(0,0); main.focus({preventScroll:true});
    if (route.path === 'cart') openCart();
  }
  function placeOrder(form) {
    if (!cart.length || !form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form));
    for (const key of ['name','phone','address']) values[key] = values[key].trim();
    if (values.name.length<2 || values.address.length<10 || !/^[+0-9() \-]{7,25}$/.test(values.phone)) {
      $('#form-error').textContent = t('Please enter a name, valid phone number and full shipping address.','يرجى إدخال الاسم ورقم هاتف صحيح وعنوان توصيل كامل.'); $('#form-error').hidden = false; return;
    }
    if (cart.some(item=>item.quantity>stock.get(item.id))) { toast(t('Please check the available stock.','يرجى التحقق من الكمية المتوفرة.')); return; }
    const items = packItems(cartItems());
    orders.unshift({id:nextOrder++,date:new Date().toISOString().slice(0,10),status:'Processing',customer:{...values},items,total:total(items)});
    items.forEach(item=>stock.set(item.id,stock.get(item.id)-item.quantity));
    customer = {...values}; cart = []; updateBadge(); navigate('home');
    toast(t('Order created successfully','تم إنشاء الطلب بنجاح'));
  }
  document.addEventListener('click',event=>{
    const target = event.target.closest('[data-action]'); if (!target || target.disabled) return;
    const id = Number(target.dataset.id), action = target.dataset.action;
    if (action==='bestsellers') $('#bestsellers').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    else if (action==='add') add(id,1);
    else if (action==='add-detail') add(id,detailQuantity);
    else if (action==='buy-now') { if(add(id,detailQuantity)) navigate('checkout'); }
    else if (action==='detail-plus' || action==='detail-minus') { detailQuantity += action==='detail-plus'?1:-1; renderProduct(); $('[data-action="'+action+'"]')?.focus({preventScroll:true}); }
    else if (action==='cart-plus' || action==='cart-minus' || action==='cart-remove') {
      const item = cart.find(item=>item.id===id); if (!item) return;
      if (action==='cart-remove') cart=cart.filter(item=>item.id!==id);
      else { item.quantity=Math.min(stock.get(id),item.quantity+(action==='cart-plus'?1:-1)); if(item.quantity<=0) cart=cart.filter(item=>item.id!==id); }
      renderCart(); if(route.path==='checkout') renderCheckout();
    }
    else if (action==='close-cart') cartDialog.close();
    else if (action==='view-cart') $('.cart-drawer-body',cartDialog).scrollTo(0,0);
    else if (action==='order-details') showOrder(id);
    else if (action==='close-order') orderDialog.close();
    else if (action==='clear-filters') navigate('stickers');
    else if (action==='reset') { seed(); navigate('home'); toast(t('Demo restored','تمت إعادة ضبط العرض')); }
  });
  document.addEventListener('input',event=>{
    if (event.target.id==='search') {
      filters.query=event.target.value; updateResults();
      const params=new URLSearchParams(); if(filters.category) params.set('categoryId',filters.category); if(filters.query) params.set('q',filters.query);
      try { history.replaceState(null,'','#stickers'+(params.size?'?'+params:'')); } catch { /* Navigation remains usable when history access is restricted. */ }
    }
    else if (event.target.closest('#checkout-form')) customer[event.target.name]=event.target.value;
  });
  $('#main').addEventListener('change',event=>{
    if(event.target.id==='category') { const params=new URLSearchParams(); if(Number(event.target.value)) params.set('categoryId',event.target.value); if(filters.query)params.set('q',filters.query); navigate('stickers'+(params.size?'?'+params:'')); }
  });
  document.addEventListener('submit',event=>{ if(event.target.id==='checkout-form'){event.preventDefault(); placeOrder(event.target);} });
  $('#language-button').addEventListener('click',()=>{ language=language==='ar'?'en':'ar'; render(); });
  $('#theme-button').addEventListener('click',()=>{ dark=!dark; header(); });
  $('#cart-button').addEventListener('click',openCart);
  for(const dialog of [cartDialog,orderDialog]) {
    dialog.addEventListener('click',event=>{ if(event.target===dialog){ const rect=dialog.getBoundingClientRect(); if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close(); } });
    dialog.addEventListener('close',()=>{ document.body.classList.toggle('modal-open',cartDialog.open||orderDialog.open); });
  }
  new MutationObserver(()=>document.body.classList.toggle('modal-open',cartDialog.open||orderDialog.open)).observe(cartDialog,{attributes:true,attributeFilter:['open']});
  new MutationObserver(()=>document.body.classList.toggle('modal-open',cartDialog.open||orderDialog.open)).observe(orderDialog,{attributes:true,attributeFilter:['open']});
  window.addEventListener('hashchange',routeChanged);
  seed(); routeChanged();
})();
