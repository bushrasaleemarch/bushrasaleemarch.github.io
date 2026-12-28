// Shared behaviour for every page: menu, footer, social links, cursor, reveal and lightbox.
const $ = id => document.getElementById(id);

// ===== EDIT YOUR LINKS HERE =====
// Replace each '#' with your profile address, e.g. 'https://www.instagram.com/yourname'.
// The icons on every page update from this one list.
const SOCIAL = [
  ['Instagram', '#'],
  ['Pinterest', 'https://www.pinterest.com/arbushrasaleem/'],
  ['LinkedIn', 'https://www.linkedin.com/in/ar-bushra-saleem-a6b709374/'],
  ['Email', 'mailto:bushra1sk@gmail.com']
];
const CONTACT = {
  email: 'bushra1sk@gmail.com',
  phone: '+92 306 3520580',
  whatsapp: 'https://wa.me/923063520580',
  fiverr: 'https://www.fiverr.com/ar_bushrasaleem'
};
// ================================

const ICONS = {
  Instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>',
  Pinterest: '<circle cx="12" cy="12" r="9"/><path d="M10.6 20.6l1.8-7.4M11 15.2c.5.9 1.4 1.3 2.4 1.3 2.4 0 3.9-2.2 3.9-4.8 0-2.6-2.2-4.6-5.1-4.6-3.2 0-5.1 2.2-5.1 4.5 0 1 .4 2 1.2 2.4"/>',
  LinkedIn: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.6v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2.9 2.2 2.6V16"/>',
  Email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>'
};
const ARROW = '<svg class="ar" viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M0 12h59M47 1.5 59 12 47 22.5"/></svg>';

function socialHTML() {
  return SOCIAL.map(([n, u]) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''} aria-label="${n}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg></a>`).join('');
}

function initChrome() {
  document.querySelectorAll('.social').forEach(el => el.innerHTML = socialHTML());

  // Footer
  const f = $('foot');
  if (f) f.innerHTML = `<div class="wrap">
    ${/contact\.html$/.test(location.pathname) ? "" : `<a class="cta" href="contact.html">Let's create something <em>meaningful.</em></a>`}
    <div class="fcols">
      <div><small>Email</small><a class="v" href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>
      <div><small>Phone &amp; WhatsApp</small><a class="v" href="${CONTACT.whatsapp}" target="_blank" rel="noopener">${CONTACT.phone}</a></div>
      <div><small>Hire me on Fiverr</small><a class="v" href="${CONTACT.fiverr}" target="_blank" rel="noopener">fiverr.com/ar_bushrasaleem</a></div>
      <div><small>Follow</small><div class="social">${socialHTML()}</div></div>
    </div>
    <div class="fbot"><span>© 2026 Ar. Bushra Saleem</span><span>Architecture · Interiors · 3D visualisation · Pakistan</span><a href="#top">Back to top ↑</a></div>
  </div>`;

  // Mobile menu
  const b = $('burger');
  if (b) {
    const o = document.createElement('div');
    o.className = 'overlay'; o.id = 'overlay';
    o.innerHTML = `<a class="big" href="index.html">Home</a><a class="big" href="projects.html">Projects</a><a class="big" href="about.html">About</a><a class="big" href="contact.html">Work with me</a><div class="social">${socialHTML()}</div>`;
    document.body.appendChild(o);
    const set = open => {
      o.classList.toggle('on', open); document.body.classList.toggle('menu-open', open);
      b.setAttribute('aria-expanded', open); b.textContent = open ? 'Close' : 'Menu';
      document.body.style.overflow = open ? 'hidden' : '';
    };
    b.onclick = () => set(!o.classList.contains('on'));
    addEventListener('keydown', e => { if (e.key === 'Escape' && o.classList.contains('on')) set(false); });
  }
  initCursor();
}

// Gold ring that follows the pointer on desktop
function initCursor() {
  if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('div'); c.className = 'cur'; c.setAttribute('aria-hidden', 'true');
  document.body.appendChild(c);
  let x = -100, y = -100, cx = x, cy = y;
  addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; c.classList.add('on'); });
  document.addEventListener('mouseover', e => c.classList.toggle('big', !!e.target.closest('a,button,[data-i]')));
  document.documentElement.addEventListener('mouseleave', () => c.classList.remove('on'));
  (function loop() { cx += (x - cx) * .22; cy += (y - cy) * .22; c.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
}

function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
  }), { threshold: .06 });
  document.querySelectorAll('.rv').forEach(e => io.observe(e));
}

// Lightbox: lbOpen(list, index) where list = [{src, title, cat, text}]
const LB = { list: [], cur: 0, from: null };
function lbShow() {
  const it = LB.list[LB.cur];
  $('lbimg').src = it.src; $('lbimg').alt = it.title;
  $('lbcat').textContent = it.cat || ''; $('lbtitle').textContent = it.title;
  $('lbdesc').textContent = it.text || '';
  $('lbcount').textContent = (LB.cur + 1) + ' / ' + LB.list.length;
}
function lbOpen(list, i) {
  LB.list = list; LB.cur = i; LB.from = document.activeElement; lbShow();
  $('lb').classList.add('on'); document.body.style.overflow = 'hidden'; $('lbx').focus();
}
function lbClose() { $('lb').classList.remove('on'); document.body.style.overflow = ''; if (LB.from) LB.from.focus(); }
function lbStep(n) { LB.cur = (LB.cur + n + LB.list.length) % LB.list.length; lbShow(); }
function initLightbox() {
  if (!$('lb')) return;
  $('lbx').onclick = lbClose; $('prev').onclick = () => lbStep(-1); $('next').onclick = () => lbStep(1);
  $('lb').addEventListener('click', e => { if (e.target.id === 'lb') lbClose(); });
  addEventListener('keydown', e => {
    if (!$('lb').classList.contains('on')) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbStep(-1);
    if (e.key === 'ArrowRight') lbStep(1);
  });
}

const LIGHTBOX_HTML = `<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Image viewer">
  <button class="lb-x" id="lbx" aria-label="Close">×</button>
  <div class="lb-in"><div class="lb-img"><img id="lbimg" alt=""></div>
    <div class="lb-info"><span class="lbl" id="lbcat"></span><h3 id="lbtitle"></h3><p id="lbdesc"></p>
      <div class="lb-nav"><button id="prev" aria-label="Previous image">←</button><button id="next" aria-label="Next image">→</button><span class="count" id="lbcount"></span></div></div></div></div>`;
function addLightbox() { document.body.insertAdjacentHTML('beforeend', LIGHTBOX_HTML); initLightbox(); }
