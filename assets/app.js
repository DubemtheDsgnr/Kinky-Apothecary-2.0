/* Kinky Apothecary 2.0 shared behaviour */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const naira = n => '₦' + n.toLocaleString('en-NG');
const byHandle = h => PRODUCTS.find(p => p.handle === h);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tint = p => `--sc:${RITUALS[p.ritual].color};--sink:${RITUALS[p.ritual].ink}`;
const FREE_SHIP = 50000;

const HOW_TO = {
  cleanse: 'Saturate hair with warm water. Work a small amount into the scalp with your fingertips, then let the suds run down the lengths. Rinse well and follow with a treatment.',
  treat: 'After cleansing, apply generously in sections from root to tip. Cover with a plastic cap and sit under gentle heat for 20 to 30 minutes. Rinse with cool water.',
  moisturise: 'On damp hair, work through in sections. Low porosity hair needs less than you think; high porosity hair can take more.',
  seal: 'Use a small amount over your leave in conditioner to lock in moisture. For scalp oils, part the hair and massage a few drops directly onto the scalp.',
  style: 'Apply to soaking wet or damp hair in small sections. Rake, shingle or twist, then leave to air dry or diffuse. Don\'t touch until fully dry.',
  body: 'Massage into clean, damp skin. Patch test first if you have sensitive skin.',
  oils: 'Always dilute in a carrier oil (a few drops per tablespoon). Patch test first, and do not use undiluted or during pregnancy without advice.',
  tools: 'Built to make washday gentler and faster.'
};

/* ---------- cart ---------- */
const Cart = {
  get(){ try { return JSON.parse(localStorage.getItem('ka-bag')) || []; } catch { return []; } },
  set(items){ try { localStorage.setItem('ka-bag', JSON.stringify(items)); } catch {} renderBag(); },
  add(handle, qty = 1, silent){
    const items = this.get(); const it = items.find(i => i.h === handle);
    it ? it.q += qty : items.push({ h: handle, q: qty });
    this.set(items);
    if (!silent) toast(`Added ${byHandle(handle).title} to your bag`);
  },
  qty(handle, d){
    let items = this.get(); const it = items.find(i => i.h === handle); if (!it) return;
    it.q += d; if (it.q < 1) items = items.filter(i => i.h !== handle); this.set(items);
  },
  remove(handle){ this.set(this.get().filter(i => i.h !== handle)); },
  count(){ return this.get().reduce((a, i) => a + i.q, 0); },
  total(){ return this.get().reduce((a, i) => a + (byHandle(i.h)?.price || 0) * i.q, 0); }
};

/* ---------- chrome ---------- */
const ICON = {
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 8h16M4 16h16"/></svg>',
  whatsapp: '<svg class="wa" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 6l12 12M18 6 6 18"/></svg>'
};

function chrome(){
  const page = document.body.dataset.page;
  const sect = document.body.dataset.section || page;
  const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const col = g => Object.entries(COLLECTIONS).filter(([, c]) => c.group === g).map(([k, c]) => `<li><a href="shop.html?c=${k}">${esc(c.name)}</a></li>`).join('');
  const shopMenu = `<div class="mega" id="menu-shop" role="region" aria-label="Shop menu"><div class="wrap mega-in">
      <div class="mega-col"><a class="mega-h" href="brands.html">Brands</a><ul>${MENU_BRANDS.map(b => `<li><a href="shop.html?b=${encodeURIComponent(b)}">${esc(b)}</a></li>`).join('')}<li><a href="brands.html">More brands</a></li></ul></div>
      <div class="mega-col"><a class="mega-h" href="shop.html">Function</a><ul>${col('Function')}</ul></div>
      <div class="mega-col"><span class="mega-h">Routine</span><ul>${col('Routine')}</ul></div>
      <div class="mega-col"><span class="mega-h">Concern</span><ul>${col('Concern')}</ul></div>
      <div class="mega-col"><span class="mega-h">More</span><ul>${col('More')}</ul></div>
      <a class="mega-promo" href="regimen.html"><img src="${IMG.yellow}" alt=""><span><b>Build your regimen</b>Four questions, a full washday.</span></a>
    </div></div>`;
  const aboutMenu = `<div class="mega" id="menu-about" role="region" aria-label="About menu"><div class="wrap mega-in mega-about">
      <div class="mega-col"><span class="mega-h">Lurk</span><ul><li><a href="about.html">Our story</a></li><li><a href="founder.html">Our founder</a></li><li><a href="our-brands.html">Our brands</a></li></ul></div>
      <div class="mega-col"><span class="mega-h">Interact</span><ul><li><a href="visit.html">Visit us</a></li><li><a href="faq.html">Ask us</a></li><li><a href="contact.html">Contact us</a></li></ul></div>
      <a class="mega-promo" href="about.html"><img src="${IMG.lime}" alt=""><span><b>Our story</b>Watch the film, one minute.</span></a>
      <a class="mega-promo" href="founder.html"><img src="https://cdn.shopify.com/s/files/1/0300/7433/9427/files/H__Meet_Nibi_400-2.png?v=1601972575" alt="" style="object-position:center 15%"><span><b>Meet Nibi</b>Our founder and Chief Hair Obsessive.</span></a>
      <a class="mega-promo" href="visit.html"><img src="${IMG.orange}" alt=""><span><b>Visit us</b>Store and salon in Lekki.</span></a>
    </div></div>`;
  const cur = k => k === sect ? 'aria-current="page"' : '';
  document.body.insertAdjacentHTML('afterbegin', `
  <div class="concept">A concept redesign of kinkyapothecary.com by Ifedubem Ezike. To buy, visit the <a href="https://www.kinkyapothecary.com/" target="_blank" rel="noopener">official store</a>.</div>
  <header class="hdr"><div class="wrap">
    <button class="icon-btn menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mnav">${ICON.menu}</button>
    <a class="logo" href="index.html" aria-label="Kinky Apothecary home" data-logo></a>
    <nav class="nav" aria-label="Main"><ul>
      <li><a href="index.html" ${cur('home')}>Home</a></li>
      <li class="has-menu"><a href="shop.html" ${cur('shop')}>Shop</a><button class="sub-btn" aria-expanded="false" aria-controls="menu-shop" aria-label="Show shop menu">${chev}</button>${shopMenu}</li>
      <li class="has-menu"><a href="about.html" ${cur('about')}>About</a><button class="sub-btn" aria-expanded="false" aria-controls="menu-about" aria-label="Show about menu">${chev}</button>${aboutMenu}</li>
      <li><a href="salon.html" ${cur('salon')}>Salon services</a></li>
      <li><a href="hair-advice.html" ${cur('advice')}>Hair advice</a></li>
      <li><a href="regimen.html" ${cur('regimen')}>Build your regimen</a></li>
    </ul></nav>
    <div class="hdr-actions">
      <a class="icon-btn" href="shop.html#search" aria-label="Search products">${ICON.search}</a>
      <button class="icon-btn" data-open-bag aria-label="Open bag">${ICON.bag}<span class="count" data-count></span></button>
    </div>
  </div></header>
  <div class="mnav" id="mnav" hidden><div class="mnav-in">
    <a href="index.html">Home</a>
    <details><summary>Shop</summary><div class="mnav-sub">
      <a href="shop.html">Shop all</a><a href="brands.html">Brands</a>
      ${['Function', 'Routine', 'Concern', 'More'].map(g => `<p>${g}</p>` + Object.entries(COLLECTIONS).filter(([, c]) => c.group === g && c.name !== 'Shop all').map(([k, c]) => `<a href="shop.html?c=${k}">${esc(c.name)}</a>`).join('')).join('')}
    </div></details>
    <details><summary>About</summary><div class="mnav-sub"><a href="about.html">Our story</a><a href="founder.html">Our founder</a><a href="our-brands.html">Our brands</a><a href="visit.html">Visit us</a><a href="faq.html">Ask us</a><a href="contact.html">Contact us</a></div></details>
    <a href="salon.html">Salon services</a><a href="hair-advice.html">Hair advice</a><a href="regimen.html">Build your regimen</a>
  </div></div>`);

  document.body.insertAdjacentHTML('beforeend', `
  <footer class="ftr"><div class="wrap">
    <div class="ftr-grid">
      <div><a class="logo" href="index.html" data-logo aria-label="Kinky Apothecary home"></a>
        <p style="max-width:32ch;margin-top:20px">Good, clean products for kinky, coily and curly hair. By us, for us, from Lekki.</p></div>
      <div><h4>Shop</h4><ul>${Object.entries(RITUALS).map(([k,r])=>`<li><a href="shop.html?r=${k}">${r.name}</a></li>`).join('')}</ul></div>
      <div><h4>Kinky Apothecary</h4><ul><li><a href="salon.html">Salon services</a></li><li><a href="regimen.html">Build your regimen</a></li><li><a href="about.html">Our story</a></li><li><a href="hair-advice.html">Hair advice</a></li><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact us</a></li><li><a href="https://www.instagram.com/kinkyapothecary/" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://twitter.com/KinkyApothecary" target="_blank" rel="noopener">Twitter</a></li></ul></div>
      <div><h4>Get washday notes</h4><p>One email a month: routines, restocks, salon slots.</p>
        <form class="news" data-news><label class="sr" for="em">Email address</label><input id="em" type="email" required placeholder="Your email"><button class="btn btn-pink">Sign up</button></form>
        <p style="margin-top:24px">Left Wing 3, First Floor, Plot 13, Block 12<br>Admiralty Way, Lekki Phase 1, Lagos<br><a href="https://wa.me/2348176945728">+234 817 694 5728</a> (call or WhatsApp)</p></div>
    </div>
    <div class="ftr-base"><span>Concept redesign by Ifedubem Ezike. Brand, logo, imagery and products belong to Kinky Apothecary.</span><span>Prices shown in naira as listed on the official store.</span></div>
  </div></footer>
  <div class="scrim" data-scrim></div>
  <aside class="drawer" aria-label="Your bag" aria-hidden="true" data-drawer>
    <div class="drawer-head"><h2>Your bag</h2><button class="icon-btn" data-close aria-label="Close bag">${ICON.x}</button></div>
    <div class="ship" data-ship></div>
    <div class="lines" data-lines></div>
    <div class="drawer-foot" data-foot></div>
  </aside>
  <div class="modal" data-modal role="dialog" aria-modal="true" aria-label="Product preview"></div>
  <div class="toast" role="status" data-toast></div>`);

  fetch('assets/logo.svg').then(r => r.text()).then(svg => $$('[data-logo]').forEach(el => el.innerHTML = svg));

  const mb = $('.menu-btn'), mn = $('#mnav');
  mb.onclick = () => { const open = mn.hidden; mn.style.paddingTop = $('.hdr').getBoundingClientRect().bottom + 20 + 'px'; mn.hidden = !open; mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); mb.innerHTML = open ? ICON.x : ICON.menu; mb.setAttribute('aria-expanded', open); document.body.classList.toggle('mnav-open', open); };
  const closeMenus = except => $$('.has-menu').forEach(li => { if (li !== except) { li.classList.remove('open'); $('.sub-btn', li).setAttribute('aria-expanded', 'false'); } });
  $$('.sub-btn').forEach(b => b.onclick = e => { const li = b.parentElement; const o = !li.classList.contains('open'); closeMenus(li); li.classList.toggle('open', o); b.setAttribute('aria-expanded', o); });
  document.addEventListener('click', e => { if (!e.target.closest('.has-menu')) closeMenus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenus(); if (!mn.hidden) mb.click(); } });

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-add],[data-open-bag],[data-close],[data-scrim],[data-quick],[data-qty],[data-rm],[data-checkout]');
    if (!t) return;
    if (t.dataset.add) { Cart.add(t.dataset.add, +(t.dataset.n || 1)); closeModal(); openBag(); }
    if (t.hasAttribute('data-open-bag')) openBag();
    if (t.hasAttribute('data-close') || t.hasAttribute('data-scrim')) { closeBag(); closeModal(); }
    if (t.dataset.quick) quickView(t.dataset.quick);
    if (t.dataset.qty) Cart.qty(t.dataset.qty, +t.dataset.d);
    if (t.dataset.rm) Cart.remove(t.dataset.rm);
    if (t.hasAttribute('data-checkout')) checkout();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeBag(); closeModal(); } });
  $('[data-news]').onsubmit = e => { e.preventDefault(); e.target.reset(); toast('You\'re on the list for washday notes'); };
  renderBag();
}

function openBag(){ $('[data-drawer]').classList.add('on'); $('[data-drawer]').setAttribute('aria-hidden','false'); $('[data-scrim]').classList.add('on'); $('[data-drawer] [data-close]').focus(); }
function closeBag(){ $('[data-drawer]')?.classList.remove('on'); $('[data-drawer]')?.setAttribute('aria-hidden','true'); if (!$('[data-modal].on')) $('[data-scrim]')?.classList.remove('on'); }
function closeModal(){ const m = $('[data-modal]'); if (!m) return; m.classList.remove('on'); if (!$('[data-drawer].on')) $('[data-scrim]').classList.remove('on'); }

function renderBag(){
  const items = Cart.get(), total = Cart.total(), c = Cart.count();
  $$('[data-count]').forEach(el => el.textContent = c || '');
  const lines = $('[data-lines]'); if (!lines) return;
  const left = FREE_SHIP - total;
  $('[data-ship]').innerHTML = total === 0 ? 'Free Lagos delivery on orders over ' + naira(FREE_SHIP) + '.'
    : left > 0 ? `You're <b>${naira(left)}</b> away from free Lagos delivery.<div class="ship-bar"><i style="width:${Math.min(100,total/FREE_SHIP*100)}%"></i></div>`
    : `You've unlocked free Lagos delivery.<div class="ship-bar"><i style="width:100%"></i></div>`;
  lines.innerHTML = items.length ? items.map(i => { const p = byHandle(i.h); if (!p) return ''; return `
    <div class="line" style="${tint(p)}">
      <div class="im"><img src="${p.img}" alt=""></div>
      <div><h4>${esc(p.title)}</h4><small>${esc(p.brand)} · ${RITUALS[p.ritual].name}</small>
        <div class="qty"><button data-qty="${p.handle}" data-d="-1" aria-label="Decrease quantity">−</button><span>${i.q}</span><button data-qty="${p.handle}" data-d="1" aria-label="Increase quantity">+</button></div>
        <button class="rm" data-rm="${p.handle}">Remove</button></div>
      <div class="price">${naira(p.price * i.q)}</div>
    </div>`; }).join('')
    : `<div class="empty"><h3 style="font-size:28px">Your bag is empty</h3><p>Start with the step your hair needs most.</p><a class="btn btn-ink" href="shop.html">Shop the ritual</a></div>`;
  $('[data-foot]').innerHTML = items.length ? `<div class="total"><span>Subtotal</span><span>${naira(total)}</span></div><button class="btn btn-pink" data-checkout>Check out</button>` : '';
}

function checkout(){
  const m = $('[data-modal]');
  m.innerHTML = `<div class="modal-card" style="grid-template-columns:1fr;max-width:520px"><div class="info">
    <button class="icon-btn x" data-close aria-label="Close">${ICON.x}</button>
    <h3 style="font-size:34px;margin-bottom:12px">This is a concept</h3>
    <p style="color:var(--muted)">Checkout isn't live on this redesign, and nothing has been charged. Your bag totals <b>${naira(Cart.total())}</b>. To place a real order, shop on the official Kinky Apothecary store.</p>
    <div style="display:flex;gap:10px;margin-top:24px;flex-wrap:wrap"><a class="btn btn-pink" href="https://www.kinkyapothecary.com/" target="_blank" rel="noopener">Go to the official store</a><button class="btn btn-ghost" data-close>Keep browsing</button></div>
  </div></div>`;
  closeBag(); m.classList.add('on'); $('[data-scrim]').classList.add('on');
}

let toastT;
function toast(msg){ const t = $('[data-toast]'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }

/* ---------- product UI ---------- */
function card(p){
  return `<article class="card" style="${tint(p)}">
    <div class="card-top"><a class="card-media" href="product.html?p=${p.handle}" aria-label="${esc(p.title)}">
      <img src="${p.img}" alt="" loading="lazy">
      ${p.inStock ? (BESTSELLERS.includes(p.handle) ? '<span class="tag">Bestseller</span>' : '') : '<span class="tag out">Sold out</span>'}
    </a>
    ${p.inStock ? `<button class="quick" data-quick="${p.handle}" aria-label="Quick add ${esc(p.title)}">+</button>` : ''}</div>
    <div class="card-body"><span class="card-brand">${esc(p.brand)}</span>
      <a class="card-title" href="product.html?p=${p.handle}">${esc(p.title)}</a>
      <span class="price">${naira(p.price)}</span></div>
  </article>`;
}

function quickView(h){
  const p = byHandle(h), r = RITUALS[p.ritual], m = $('[data-modal]');
  m.innerHTML = `<div class="modal-card" style="${tint(p)}">
    <div class="media"><img src="${p.img}" alt="${esc(p.title)}"></div>
    <div class="info"><button class="icon-btn x" data-close aria-label="Close">${ICON.x}</button>
      <span class="card-brand">${esc(p.brand)}</span>
      <h3 style="font-size:32px;margin:6px 0 10px">${esc(p.title)}</h3>
      <div class="price" style="font-size:20px">${naira(p.price)}</div>
      <p style="color:var(--muted)">${esc(p.desc)}</p>
      <p style="font-size:14px"><b>Ritual step:</b> ${r.step ? r.step + '. ' : ''}${r.name}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><button class="btn btn-pink" data-add="${p.handle}">Add to bag · ${naira(p.price)}</button><a class="btn btn-ghost" href="product.html?p=${p.handle}">See full details</a></div>
    </div></div>`;
  m.classList.add('on'); $('[data-scrim]').classList.add('on'); $('[data-modal] [data-close]').focus();
}

/* ---------- home ---------- */
function home(){
  heroFilm();
  heroMotion();
  howReveal();
  reveal('#why');
  const steps = Object.entries(RITUALS).filter(([,r]) => r.step);
  $('#ritual-track').innerHTML = steps.map(([k,r]) => {
    const ps = PRODUCTS.filter(p => p.ritual === k && p.inStock).slice(0,3);
    return `<a class="step" href="shop.html?r=${k}" style="--sc:${r.color};--sink:${r.ink}">
      <span class="n">${r.step}</span><h3>${r.name}</h3><p>${r.line}</p>
      <div class="thumbs">${ps.map(p=>`<img src="${p.img}" alt="">`).join('')}</div>
      <span class="go">Shop ${r.name.toLowerCase()} (${PRODUCTS.filter(p=>p.ritual===k).length})</span></a>`;
  }).join('');
  $('#best').innerHTML = BESTSELLERS.map(byHandle).map(card).join('');
  $('#why-grid').innerHTML = WHY_US.map(([ic, t, d], i) => `<li style="--i:${i}"><img src="${ICON_CDN + ic}" alt="" loading="lazy"><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('');
  const revCard = ([q, n, dt, c]) => `<figure class="rev" style="--sc:${c}"><blockquote>${esc(q)}</blockquote><figcaption><b>${esc(n)}</b><span>${dt}</span></figcaption></figure>`;
  $('#rev-track').innerHTML = `<div class="rev-row">${REVIEWS.map(revCard).join('')}</div><div class="rev-row" aria-hidden="true">${REVIEWS.map(revCard).join('')}</div>`;
  const brands = [...new Set(PRODUCTS.map(p => p.brand))];
  $('#brands').innerHTML = brands.map(b => `<a href="shop.html?b=${encodeURIComponent(b)}">${esc(b)}</a>`).join('');
  quiz();
}

function heroMotion(){
  const hero = $('.hero'); if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let raf;
  addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
    hero.style.setProperty('--py', Math.min(scrollY * .06, 40).toFixed(1));
  }); }, { passive: true });
}

/* Hero film: opens on the whole group, then the camera visits each hairstyle.
   Drawn on a canvas straight from the lossless source (sharpened once), so close-ups stay crisp. */
function heroFilm(){
  const stage = $('#stage'), canvas = $('#cam'); if (!stage) return;
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IW = 1518, IH = 913;
  const PREVIEW = 'https://www.kinkyapothecary.com/cdn/shop/files/header_image_2_600x.png?v=1614331121';
  const FULL = 'https://cdn.shopify.com/s/files/1/0300/7433/9427/files/header_image_2.png?format=webp';
  const shots = [{ wide: true }, ...HERO_LOOKS];
  let W, H, dpr, base, src = null, srcScale = 1;
  let cur = 0, playing = !reduce, from, to, t0 = 0, dur = 0, hold = 0, raf, state, opened = false;

  const ease = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const measure = () => {
    W = stage.clientWidth; H = stage.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    base = Math.max(W / IW, H / IH);
  };
  // camera = image point at the screen centre (cx, cy) and screen px per image px (k)
  const shotCam = (s, push = 1.45) => {
    const narrow = W < 760;
    let fx, fy, z, tx, ty;
    if (s === 'open' || s.wide) { fx = narrow ? .49 : .5; fy = narrow ? .4 : .45; z = s === 'open' ? push : 1; tx = W / 2; ty = H * (narrow ? .4 : .45); }
    else { fx = s.fx; fy = s.fy; z = narrow ? 1.8 : 2; tx = W * (narrow ? .5 : .6); ty = H * (narrow ? .42 : .4); }
    const k = base * z;
    return { cx: fx * IW + (W / 2 - tx) / k, cy: fy * IH + (H / 2 - ty) / k, k };
  };
  const clampCam = c => {
    const k = Math.max(c.k, base), hw = W / 2 / k, hh = H / 2 / k;
    return { k, cx: Math.min(IW - hw, Math.max(hw, c.cx)), cy: Math.min(IH - hh, Math.max(hh, c.cy)) };
  };
  const draw = c => {
    if (!src) return;
    c = clampCam(c);
    const sw = W / c.k, sh = H / c.k;
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, (c.cx - sw / 2) * srcScale, (c.cy - sh / 2) * srcScale, sw * srcScale, sh * srcScale, 0, 0, canvas.width, canvas.height);
  };
  const loop = () => {
    const t = (performance.now() - t0) / 1000;
    if (t < dur) { const p = ease(t / dur); state = { cx: from.cx + (to.cx - from.cx) * p, cy: from.cy + (to.cy - from.cy) * p, k: Math.exp(Math.log(from.k) + (Math.log(to.k) - Math.log(from.k)) * p) }; }
    else { const q = Math.min(1, (t - dur) / hold); state = { cx: to.cx, cy: to.cy, k: to.k * (1 + .035 * ease(q)) }; }
    draw(state);
    if (t >= dur + hold) { if (playing) return go((cur + 1) % shots.length); }
    if (playing || t < dur) raf = requestAnimationFrame(loop);
  };
  const look = $('#look');
  const caption = s => {
    if (s.wide) { look.classList.remove('on'); return; }
    const ps = s.shop.map(byHandle).filter(Boolean);
    look.innerHTML = `<span class="look-n">Look ${shots.indexOf(s)} of ${HERO_LOOKS.length}</span><h2>${esc(s.name)}</h2>
      <div class="look-shop">${ps.map(p => `<a href="product.html?p=${p.handle}" style="${tint(p)}"><img src="${p.img}" alt=""><span>${esc(p.title)}</span></a>`).join('')}</div>`;
    look.classList.remove('on'); look.offsetWidth; look.classList.add('on');
  };
  function go(i, d){
    cancelAnimationFrame(raf);
    cur = i; const s = shots[i];
    from = state || shotCam('open'); to = shotCam(s);
    dur = d ?? (s.wide ? 2.6 : 2.2); hold = s.wide ? (opened ? 4.5 : 5) : 4.4; opened = true;
    t0 = performance.now(); caption(s);
    raf = requestAnimationFrame(loop);
  }

  // sharpen once: 2x upscale with high-quality smoothing, then an unsharp mask
  const sharpen = bmp => {
    const sc = W * dpr > IW * 1.1 ? 2 : 1;
    const c = document.createElement('canvas'); c.width = IW * sc; c.height = IH * sc;
    const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, 0, 0, c.width, c.height);
    try {
      const id = x.getImageData(0, 0, c.width, c.height), d = id.data, w = c.width, h = c.height, b = new Uint8ClampedArray(d.length);
      const r = sc; // blur radius in px
      for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) { const i = (y * w + xx) * 4, l = (y * w + Math.max(0, xx - r)) * 4, rr = (y * w + Math.min(w - 1, xx + r)) * 4;
        for (let ch = 0; ch < 3; ch++) b[i + ch] = (d[l + ch] + 2 * d[i + ch] + d[rr + ch]) >> 2; }
      const amt = sc === 2 ? .9 : .6;
      for (let y = 0; y < h; y++) { const u = Math.max(0, y - r) * w, dn = Math.min(h - 1, y + r) * w;
        for (let xx = 0; xx < w; xx++) { const i = (y * w + xx) * 4, a1 = (u + xx) * 4, a2 = (dn + xx) * 4;
          for (let ch = 0; ch < 3; ch++) { const bl = (b[a1 + ch] + 2 * b[i + ch] + b[a2 + ch]) >> 2; d[i + ch] = d[i + ch] + amt * (d[i + ch] - bl); } } }
      x.putImageData(id, 0, 0);
    } catch (e) { /* keep the unsharpened upscale */ }
    return { c, sc };
  };

  measure();
  const preview = new Image(); preview.decoding = 'async'; preview.src = PREVIEW;
  preview.onload = () => { if (!src) { src = preview; srcScale = preview.naturalWidth / IW; draw(state || shotCam('open')); stage.classList.add('ready'); } };
  const begin = () => { if (stage.classList.contains('opening')) { stage.classList.remove('opening'); go(0, reduce ? 0 : 3.4); } };
  fetch(FULL, { mode: 'cors' }).then(r => r.ok ? r.blob() : Promise.reject()).then(createImageBitmap).then(bmp => {
    const done = () => { const s = sharpen(bmp); src = s.c; srcScale = s.sc; stage.classList.add('ready', 'sharp'); draw(state || shotCam('open')); begin(); };
    (window.requestIdleCallback || setTimeout)(done, { timeout: 300 });
  }).catch(() => { const im = new Image(); im.crossOrigin = 'anonymous'; im.src = FULL; im.onload = () => { src = im; srcScale = 1; draw(state || shotCam('open')); begin(); }; });
  setTimeout(begin, 3500); // never hold the film for a slow connection; the sharp image swaps in when ready

  $('#reel-toggle').onclick = () => {
    playing = !playing; stage.parentElement.classList.toggle('reel-paused', !playing);
    $('#reel-icon').setAttribute('d', playing ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5.5v13l11-6.5z');
    $('#reel-toggle').setAttribute('aria-label', playing ? 'Pause hero film' : 'Play hero film');
    if (playing) go((cur + 1) % shots.length); else cancelAnimationFrame(raf);
  };
  if (reduce) { $('#reel-icon').setAttribute('d', 'M8 5.5v13l11-6.5z'); $('#reel-toggle').setAttribute('aria-label', 'Play hero film'); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else if (playing && opened) go(cur); });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { measure(); state = shotCam(shots[cur]); draw(state); if (playing) go(cur, 0); }, 150); });
}

function reveal(sel){
  const el = $(sel); if (!el) return;
  if (!('IntersectionObserver' in window)) return el.classList.add('in');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }), { threshold: .2 });
  io.observe(el);
}

function howReveal(){
  const how = $('#how'); if (!how) return;
  if (!('IntersectionObserver' in window)) return how.classList.add('in');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { how.classList.add('in'); io.disconnect(); } }), { threshold: .3 });
  io.observe(how);
}

/* ---------- regimen quiz ---------- */
const QUIZ = [
  { k:'por', q:'How does your hair take in water?', o:[
    ['low','It resists it','Water beads up and it takes ages to dry'],
    ['high','It drinks it fast','Soaks up quickly, dries just as fast'],
    ['normal','Somewhere in between','Takes water easily and holds it'],
    ['unsure','I\'m not sure yet','We\'ll keep it gentle and balanced']]},
  { k:'concern', q:'What is your hair asking for most?', o:[
    ['dry','More moisture','Feels dry by day two'],
    ['break','Less breakage','Shedding, snapping, thin ends'],
    ['define','Definition','Coils that clump and hold'],
    ['scalp','A happier scalp','Itch, flakes or slow growth']]},
  { k:'wear', q:'How do you wear it most days?', o:[
    ['wng','Wash and go','Defined coils, straight from washday'],
    ['twist','Twists and twist outs','Two strand twists, flat twists, bantu knots'],
    ['protect','Protective styles','Braids, cornrows, wigs'],
    ['fro','Out and picked','A big, proud afro']]},
  { k:'time', q:'How long is a typical washday?', o:[
    ['short','Under an hour','I need it quick'],
    ['mid','A couple of hours','Some pampering, not all day'],
    ['long','The whole afternoon','Washday is self care day']]}
];

function buildRegimen(a){
  const pick = {};
  pick.cleanse = a.concern === 'scalp' ? 'moisture-rich-shampoo' : a.time === 'short' || a.por === 'low' ? 'coconut-cowash' : 'rose-water-shampoo';
  pick.treat = a.concern === 'break' ? 'algae-chebe-mask' : a.por === 'high' ? 'repairx-masque' : 'honey-miracle-mask';
  pick.moisturise = a.por === 'low' ? 'aloe-water-elixir' : a.por === 'high' ? 'butter-cream' : 'green-tea-leave-in';
  pick.seal = a.concern === 'scalp' ? 'rosemary-mint-oil' : a.por === 'low' ? 'rosemary-mint-light' : a.por === 'high' ? 'almond-jai' : 'tgin-jbco-serum';
  pick.style = { wng: a.concern === 'define' ? 'pop-lock' : 'curl-maker', twist: 'twisting-souffle', protect: 'smooth-hold-edge', fro: 'shea-coco-cream' }[a.wear];
  const name = { low:'Lightweight', high:'Rich repair', normal:'Balanced', unsure:'Gentle start' }[a.por];
  const why = { dry:'built around water first layers', break:'built to strengthen and reduce snapping', define:'built for clumped, glossy definition', scalp:'built with a scalp first focus' }[a.concern];
  const extra = a.concern === 'break' ? 'detangler-brush' : a.concern === 'scalp' ? 'tea-tree-eo' : null;
  return { name: `The ${name} Regimen`, why, list: Object.entries(pick), extra };
}

function quiz(){
  const el = $('#quiz'); if (!el) return;
  let i = 0; const ans = {};
  const draw = () => {
    const prog = `<div class="quiz-progress" aria-hidden="true">${QUIZ.map((_,n)=>`<i class="${n <= i ? 'on' : ''}"></i>`).join('')}</div>`;
    if (i < QUIZ.length) {
      const s = QUIZ[i];
      $('#quiz-prog').innerHTML = prog + `<p style="color:var(--muted);margin:0">Question ${i+1} of ${QUIZ.length}</p>`;
      el.innerHTML = `<div class="q"><h3>${s.q}</h3><div class="opts" role="group" aria-label="${s.q}">${s.o.map(([v,l,d])=>`<button class="opt" data-v="${v}" aria-pressed="${ans[s.k]===v}"><b>${l}</b><small>${d}</small></button>`).join('')}</div>
        <div class="quiz-nav">${i ? '<button class="btn btn-ghost" data-back>Back</button>' : '<span></span>'}</div></div>`;
      $$('.opt', el).forEach(b => b.onclick = () => { ans[s.k] = b.dataset.v; i++; draw(); });
      $('[data-back]', el)?.addEventListener('click', () => { i--; draw(); });
    } else {
      const r = buildRegimen(ans);
      const handles = r.list.map(([,h]) => h).concat(r.extra ? [r.extra] : []);
      const total = handles.reduce((a,h) => a + byHandle(h).price, 0);
      $('#quiz-prog').innerHTML = prog + `<p style="color:var(--muted);margin:0">Your regimen is ready.</p>`;
      el.innerHTML = `<div class="q"><h3>${r.name}</h3><p style="color:var(--muted);margin:-12px 0 20px">Five steps, ${r.why}.</p>
        <div class="regimen">${handles.map((h,n) => { const p = byHandle(h); return `<div class="reg-item" style="${tint(p)}">
          <span class="s">${n < 5 ? n+1 : '+'}</span><a class="im" href="product.html?p=${h}"><img src="${p.img}" alt=""></a>
          <div><small>${RITUALS[p.ritual].name}</small><br><a class="card-title" href="product.html?p=${h}">${esc(p.title)}</a></div><span class="price">${naira(p.price)}</span></div>`; }).join('')}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-pink" data-all>Add all ${handles.length} to bag · ${naira(total)}</button><button class="btn btn-ghost" data-redo>Start again</button></div></div>`;
      $('[data-all]', el).onclick = () => { handles.forEach(h => Cart.add(h, 1, true)); toast('Your regimen is in your bag'); openBag(); };
      $('[data-redo]', el).onclick = () => { i = 0; Object.keys(ans).forEach(k => delete ans[k]); draw(); };
    }
  };
  draw();
}

/* ---------- dropdowns: the open list lines up with its button ---------- */
function dropdown(sel){
  const label = $(`label[for="${sel.id}"]`).textContent, id = sel.id + '-list';
  const box = document.createElement('div'); box.className = 'dd';
  sel.replaceWith(box);
  box.innerHTML = `<button type="button" class="field dd-btn" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}" aria-label="${label}"><span></span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><ul class="dd-list" id="${id}" role="listbox" aria-label="${label}"></ul>`;
  sel.hidden = true; box.append(sel);
  const btn = $('.dd-btn', box), list = $('.dd-list', box);
  let at = 0, typed = '', timer;
  list.innerHTML = [...sel.options].map((o, i) => `<li role="option" id="${id}-${i}" data-i="${i}">${esc(o.textContent)}</li>`).join('');
  const items = [...list.children];
  const sync = () => { $('span', btn).textContent = sel.options[sel.selectedIndex].textContent; btn.setAttribute('aria-label', `${label}: ${$('span', btn).textContent}`); items.forEach((li, i) => li.setAttribute('aria-selected', i === sel.selectedIndex)); };
  const move = i => { at = Math.max(0, Math.min(items.length - 1, i)); items.forEach((li, n) => li.classList.toggle('at', n === at)); btn.setAttribute('aria-activedescendant', items[at].id);
    const li = items[at]; if (li.offsetTop < list.scrollTop) list.scrollTop = li.offsetTop - 6; else if (li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = li.offsetTop + li.offsetHeight - list.clientHeight + 6; };
  const open = on => { box.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); if (on) move(sel.selectedIndex); else btn.removeAttribute('aria-activedescendant'); };
  const pick = i => { open(false); if (i !== sel.selectedIndex) { sel.selectedIndex = i; sel.dispatchEvent(new Event('change')); } sync(); };
  btn.onclick = () => open(!box.classList.contains('open'));
  list.onmousedown = e => e.preventDefault();
  list.onclick = e => { const li = e.target.closest('li'); if (li) pick(+li.dataset.i); };
  list.onmousemove = e => { const li = e.target.closest('li'); if (li && +li.dataset.i !== at) move(+li.dataset.i); };
  btn.onblur = () => open(false);
  btn.onkeydown = e => {
    const on = box.classList.contains('open'), k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); on ? move(at + (k === 'ArrowDown' ? 1 : -1)) : open(true); }
    else if (on && (k === 'Home' || k === 'End')) { e.preventDefault(); move(k === 'Home' ? 0 : items.length - 1); }
    else if (on && (k === 'Enter' || k === ' ')) { e.preventDefault(); pick(at); }
    else if (on && k === 'Escape') { e.stopPropagation(); open(false); }
    else if (k.length === 1 && k !== ' ' && !e.ctrlKey && !e.metaKey) { if (!on) open(true); clearTimeout(timer); typed += k.toLowerCase(); timer = setTimeout(() => typed = '', 600); const i = items.findIndex(li => li.textContent.toLowerCase().startsWith(typed)); if (i > -1) move(i); }
  };
  sync();
  return sync;
}

/* ---------- shop ---------- */
function shop(){
  const q = new URLSearchParams(location.search);
  const state = { r: q.get('r') || 'all', b: q.get('b') || '', c: COLLECTIONS[q.get('c')] ? q.get('c') : '', s: 'featured', text: '', stock: false };
  const RMAP = { cleanse: 'cleanse', condition: 'treat', moisturise: 'moisturise', seal: 'seal', style: 'style' };
  if (RMAP[state.c]) { state.r = RMAP[state.c]; state.c = ''; }
  $('#chips').innerHTML = `<button class="chip" data-r="all">Everything</button>` + Object.entries(RITUALS).map(([k,r]) => `<button class="chip" data-r="${k}" style="--sc:${r.color}"><i></i>${r.step ? r.step + '. ' : ''}${r.name}</button>`).join('');
  const brands = [...new Set(PRODUCTS.map(p => p.brand))].sort();
  $('#brand').innerHTML = `<option value="">All brands</option>` + brands.map(b => `<option ${b===state.b?'selected':''}>${esc(b)}</option>`).join('');
  const syncs = $$('[data-select]').map(dropdown), chips = $('#chips');
  const draw = () => {
    syncs.forEach(f => f());
    $$('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.r === state.r));
    const on = $('.chip[aria-pressed=true]'); if (on) chips.scrollLeft = on.offsetLeft - (chips.clientWidth - on.offsetWidth) / 2;
    const C = COLLECTIONS[state.c];
    let list = PRODUCTS.filter(p => (state.r === 'all' || p.ritual === state.r) && (!C || C.test(p)) && (!state.b || p.brand === state.b) && (!state.stock || p.inStock)
      && (!state.text || (p.title + ' ' + p.brand + ' ' + p.desc).toLowerCase().includes(state.text)));
    if (state.s === 'low') list.sort((a,b) => a.price - b.price);
    if (state.s === 'high') list.sort((a,b) => b.price - a.price);
    if (state.s === 'featured') list.sort((a,b) => (b.inStock - a.inStock) || (BESTSELLERS.includes(b.handle) - BESTSELLERS.includes(a.handle)));
    const r = RITUALS[state.r];
    if (C) document.title = `${C.name} | Kinky Apothecary`;
    $('#banner').innerHTML = C ? `<div class="ritual-banner" style="--sc:var(--petal);--sink:var(--ink)"><div><span>${C.group === 'More' ? 'Collection' : C.group}</span><h2>${esc(C.name)}</h2></div><button class="btn btn-ghost" id="clear-c">Show everything</button></div>`
      : state.b ? `<div class="ritual-banner" style="--sc:var(--petal);--sink:var(--ink)"><div><span>Brand</span><h2>${esc(state.b)}</h2></div><a class="btn btn-ghost" href="brands.html">All brands</a></div>`
      : r ? `<div class="ritual-banner" style="--sc:${r.color};--sink:${r.ink}"><div>${r.step ? `<span>Step ${r.step} of 5</span>` : ''}<h2>${r.name}</h2></div><p style="margin:0;max-width:40ch">${r.line} ${HOW_TO[state.r]}</p></div>` : '';
    $('#count').textContent = `${list.length} ${list.length === 1 ? 'product' : 'products'}`;
    $('#results').innerHTML = list.length ? list.map(card).join('')
      : `<div class="empty" style="grid-column:1/-1"><h3 style="font-size:28px">Nothing matches that yet</h3><p>Try another step or clear your search.</p><button class="btn btn-ink" id="clear">Clear filters</button></div>`;
    $('#clear-c')?.addEventListener('click', () => { state.c = ''; draw(); });
    $('#clear')?.addEventListener('click', () => { Object.assign(state, { r:'all', b:'', c:'', text:'', stock:false }); $('#search').value=''; $('#brand').value=''; $('#stock').checked=false; draw(); });
    const u = new URLSearchParams(); if (state.r !== 'all') u.set('r', state.r); if (state.b) u.set('b', state.b); if (state.c) u.set('c', state.c);
    history.replaceState(null, '', 'shop.html' + (u.toString() ? '?' + u : '') + location.hash);
  };
  $('#chips').onclick = e => { const c = e.target.closest('.chip'); if (c) { state.r = c.dataset.r; draw(); } };
  $('#brand').onchange = e => { state.b = e.target.value; draw(); };
  $('#sort').onchange = e => { state.s = e.target.value; draw(); };
  $('#stock').onchange = e => { state.stock = e.target.checked; draw(); };
  $('#search').oninput = e => { state.text = e.target.value.trim().toLowerCase(); draw(); };
  if (location.hash === '#search') setTimeout(() => $('#search').focus(), 50);
  draw();
}

/* ---------- product ---------- */
function product(){
  const p = byHandle(new URLSearchParams(location.search).get('p')) || byHandle('whipped-batter');
  const r = RITUALS[p.ritual];
  document.title = `${p.title} | Kinky Apothecary`;
  const steps = Object.entries(RITUALS).filter(([,x]) => x.step);
  const pairs = steps.filter(([k]) => k !== p.ritual).map(([k]) => PRODUCTS.find(x => x.ritual === k && x.inStock && x.handle !== p.handle)).filter(Boolean).slice(0,4);
  const more = PRODUCTS.filter(x => x.ritual === p.ritual && x.handle !== p.handle).slice(0,4);
  let n = 1;
  $('#pdp').innerHTML = `
  <p class="crumbs"><a href="shop.html">Shop</a> / <a href="shop.html?r=${p.ritual}">${r.name}</a> / ${esc(p.title)}</p>
  <div class="pdp" style="${tint(p)}">
    <div class="pdp-media"><img src="${p.img}" alt="${esc(p.title)}">${p.inStock ? '' : '<span class="tag out">Sold out</span>'}</div>
    <div>
      <span class="brand">${esc(p.brand)}</span>
      <h1 class="display">${esc(p.title)}</h1>
      ${r.step ? `<div class="where" aria-label="Where this sits in your washday">${steps.map(([k,x]) => `<span class="${k===p.ritual?'on':''}" style="--sc:${x.color};--sink:${x.ink}">${x.step}. ${x.name}</span>`).join('')}</div>` : ''}
      <p style="font-size:19px">${esc(p.desc)}</p>
      <div class="price">${naira(p.price)}</div>
      ${p.inStock ? `<div class="buy"><div class="qty"><button data-n="-1" aria-label="Decrease quantity">−</button><span id="n">1</span><button data-n="1" aria-label="Increase quantity">+</button></div><button class="btn btn-pink" id="add">Add to bag · ${naira(p.price)}</button></div>`
        : `<div class="buy"><button class="btn btn-ink" id="notify">Email me when it's back</button></div>`}
      <div class="assure"><div>Free Lagos delivery over ${naira(FREE_SHIP)}</div><div>Need advice? <a href="https://wa.me/2348176945728">WhatsApp our stylists</a></div></div>
      <details open><summary>How to use</summary><p>${HOW_TO[p.ritual]}</p></details>
      <details><summary>Who it's for</summary><p>Made for kinky, coily and curly textures, 4A to 4C. ${p.ritual === 'seal' ? 'Low porosity hair: use sparingly and on damp hair.' : 'Start small and build up.'}</p></details>
      <details><summary>Delivery and returns</summary><p>Delivery across Lagos and nationwide. Delivery times, fees and the returns policy are confirmed at checkout.</p></details>
    </div>
  </div>`;
  $$('[data-n]').forEach(b => b.onclick = () => { n = Math.max(1, n + +b.dataset.n); $('#n').textContent = n; $('#add').textContent = `Add to bag · ${naira(p.price * n)}`; });
  $('#add')?.addEventListener('click', () => { Cart.add(p.handle, n); openBag(); });
  $('#notify')?.addEventListener('click', e => { e.target.textContent = 'We\'ll email you when it\'s back'; e.target.disabled = true; });
  $('#pairs').innerHTML = pairs.map(card).join('');
  $('#more').innerHTML = more.map(card).join('');
  $('#more-title').textContent = `More for ${r.name.toLowerCase()}`;
}

/* ---------- about: story film ---------- */
function about(){
  const film = $('#film'); if (!film) return;
  if (ABOUT_VIDEO.youtube || ABOUT_VIDEO.mp4) {
    film.innerHTML = ABOUT_VIDEO.youtube
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ABOUT_VIDEO.youtube)}?rel=0" title="Kinky Apothecary: our story" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
      : `<video src="${ABOUT_VIDEO.mp4}" controls playsinline preload="metadata" poster="${FILM[0].img}"></video>`;
    film.classList.add('real'); return;
  }
  const SCENE = 8000, TOTAL = SCENE * FILM.length;
  $('#film-stage').innerHTML = FILM.map((s, i) => `<div class="scene" style="--kx:${s.kx};--ky:${s.ky}"><img src="${s.img}" alt="" style="object-position:${s.pos}" ${i ? 'loading="lazy"' : ''}></div>`).join('');
  $('#film-chapters').innerHTML = FILM.map((s, i) => `<button class="chap" data-i="${i}" aria-label="Chapter ${i+1}: ${esc(s.tag)}"><i></i></button>`).join('');
  const scenes = $$('.scene', film), chaps = $$('.chap', film), cap = $('#film-caption');
  let t = 0, playing = false, last = 0, cur = -1, raf;
  const fmt = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const show = i => {
    if (i === cur) return; cur = i;
    scenes.forEach((s, n) => { s.classList.toggle('on', n === i); if (n === i) { const im = s.firstElementChild; im.style.animation = 'none'; im.offsetWidth; im.style.animation = ''; } });
    cap.innerHTML = `<span class="cap-tag">${esc(FILM[i].tag)}</span><p>${esc(FILM[i].text)}</p>`;
    cap.classList.remove('in'); cap.offsetWidth; cap.classList.add('in');
  };
  const paint = () => {
    const i = Math.min(FILM.length - 1, Math.floor(t / SCENE)); show(i);
    chaps.forEach((c, n) => c.firstElementChild.style.width = (n < i ? 100 : n > i ? 0 : (t - i * SCENE) / SCENE * 100) + '%');
    $('#film-time').textContent = `${fmt(t)} / ${fmt(TOTAL)}`;
  };
  const tick = () => { if (!playing) return; const now = performance.now(); t += now - last; last = now;
    if (t >= TOTAL) { t = TOTAL; paint(); pause(); film.classList.add('ended'); $('#film-big span').innerHTML = 'Watch again'; return; }
    paint(); raf = requestAnimationFrame(tick); };
  const play = () => { if (t >= TOTAL) t = 0; playing = true; film.classList.add('playing'); film.classList.remove('paused', 'ended');
    $('#film-icon').setAttribute('d', 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'); $('#film-toggle').setAttribute('aria-label', 'Pause');
    last = performance.now(); raf = requestAnimationFrame(tick); };
  const pause = () => { playing = false; cancelAnimationFrame(raf); film.classList.add('paused');
    $('#film-icon').setAttribute('d', 'M8 5.5v13l11-6.5z'); $('#film-toggle').setAttribute('aria-label', 'Play'); };
  const toggle = () => playing ? pause() : play();
  $('#film-big').onclick = () => { play(); $('#film-toggle').focus({ preventScroll: true }); };
  $('#film-toggle').onclick = toggle;
  $('#film-stage').onclick = toggle;
  chaps.forEach(c => c.onclick = () => { t = +c.dataset.i * SCENE + 1; cur = -1; paint(); if (!playing) play(); });
  film.addEventListener('keydown', e => { if (e.key === ' ' && e.target === film) { e.preventDefault(); toggle(); } });
  film.classList.add('paused'); paint();
}

/* ---------- menu pages ---------- */
function brands(){
  const tints = ['#F7B6D2','#D3E36A','#FFC24D','#CFB0DD','#FF8A5C','#A9E3C4','#BFD0F2','#E9DCC4'];
  const list = [...new Set(PRODUCTS.map(p => p.brand))].sort((x, y) => (y === 'Kinky Apothecary') - (x === 'Kinky Apothecary') || x.localeCompare(y));
  $('#brand-grid').innerHTML = list.map((b, i) => { const ps = PRODUCTS.filter(p => p.brand === b);
    return `<a class="brand-card" href="shop.html?b=${encodeURIComponent(b)}" style="--sc:${tints[i % tints.length]}"><div><h3>${esc(b)}</h3><small>${ps.length} ${ps.length === 1 ? 'product' : 'products'}</small></div><div class="imgs">${ps.slice(0, 3).map(p => `<img src="${p.img}" alt="" loading="lazy">`).join('')}</div></a>`; }).join('');
}
function faq(){
  $('#faq-list').innerHTML = FAQ.map(([q, a], i) => `<details ${i ? '' : 'open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
}
function contact(){
  $('#contact-form').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target);
    const msg = `Hi Kinky Apothecary, this is ${f.get('name')} (${f.get('email')}${f.get('phone') ? ', ' + f.get('phone') : ''}).\n\n${f.get('message')}`;
    window.open('https://wa.me/2348176945728?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    toast('Opening WhatsApp with your message');
  };
}
const guideCard = g => `<a class="guide" href="guide.html?g=${g.slug}" style="--sc:${g.color}"><div class="cats">${g.cats.map(c => `<span>${esc(c)}</span>`).join('')}</div><h3>${esc(g.title)}</h3><p>${esc(g.for)}</p></a>`;
function advice(){
  const cats = ['All guides', ...new Set(ADVICE.flatMap(g => g.cats))];
  let cur = 'All guides';
  const draw = () => {
    $('#guide-chips').innerHTML = cats.map(c => `<button class="chip" aria-pressed="${c === cur}">${esc(c)}</button>`).join('');
    $('#guide-grid').innerHTML = ADVICE.filter(g => cur === 'All guides' || g.cats.includes(cur)).map(guideCard).join('');
  };
  $('#guide-chips').onclick = e => { const b = e.target.closest('.chip'); if (b) { cur = b.textContent; draw(); } };
  draw();
}
function guide(){
  const g = ADVICE.find(x => x.slug === new URLSearchParams(location.search).get('g')) || ADVICE[0];
  document.title = `${g.title} | Kinky Apothecary`;
  const sec = ([h, body]) => `<h2>${esc(h)}</h2>` + (Array.isArray(body) ? `<ol>${body.map(li => `<li>${esc(li)}</li>`).join('')}</ol>` : `<p>${esc(body)}</p>`);
  $('#guide').innerHTML = `<p class="crumbs" style="padding-top:28px"><a href="hair-advice.html">Hair advice</a> / ${esc(g.cats[g.cats.length - 1])}</p>
    <header class="article-hero" style="--sc:${g.color}"><div class="cats" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:20px">${g.cats.map(c => `<span class="tag" style="position:static">${esc(c)}</span>`).join('')}</div><h1 class="display">${esc(g.title)}</h1><p class="lede" style="color:var(--ink);opacity:.8">${esc(g.for)}</p></header>
    <div class="article-wrap"><article class="prose"><p style="font-size:21px">${esc(g.intro)}</p>${g.sections.map(sec).join('')}
      <h2>If nothing seems to work</h2><p>The issue is often the routine and technique, not the products. Proper cleansing, the right conditioning, a structured wash day and consistency fix most cases.</p>
      <div class="close-note">${esc(g.close)}</div></article>
      <aside class="aside-card"><h3>Start with a proper washday.</h3><p>Our Signature Washday removes buildup, restores moisture and gets your hair responding to products again.</p><a class="btn btn-pink" href="salon.html" style="width:100%">Book a Signature Washday</a><a class="btn btn-ghost" href="regimen.html" style="width:100%;margin-top:10px;color:#fff">Build your regimen</a></aside></div>`;
  const ps = PRODUCTS.filter(p => COLLECTIONS[g.concern].test(p)).sort((x, y) => y.inStock - x.inStock).slice(0, 4);
  $('#guide-products').innerHTML = ps.map(card).join('');
  $('#guide-shop').href = `shop.html?c=${g.concern}`;
  $('#guide-more').innerHTML = ADVICE.filter(x => x !== g).slice(0, 3).map(guideCard).join('');
}
function regimen(){ quiz(); howReveal(); }

/* ---------- salon ---------- */
function salon(){
  const pic = n => 'assets/salon/' + (n.includes('.') ? n : n + '.svg');
  $('#services').innerHTML = SERVICES.map(g => `<section class="svc-group"><h2>${g.group}</h2><ul class="svc-grid n${g.items.length}">${g.items.map(([t,d,p,,img]) => `
    <li class="svc"><img src="${pic(img)}" alt="" width="640" height="480" loading="lazy">
      <div class="svc-body"><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="price">${naira(p)}</span></div>
      <a class="btn btn-ink" href="https://wa.me/2348176945728?text=${encodeURIComponent('Hi Kinky Apothecary, I would like to book: ' + t)}" target="_blank" rel="noopener" aria-label="Book ${esc(t)} on WhatsApp">${ICON.whatsapp}Book on WhatsApp</a></li>`).join('')}</ul></section>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  chrome();
  ({ home, shop, product, salon, about, brands, faq, contact, advice, guide, regimen })[document.body.dataset.page]?.();
});
