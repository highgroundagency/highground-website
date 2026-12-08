/* Soft motion for the Untamed mock-up: slow fades, gentle lifts, nothing bouncy. */
(function () {
  var css =
    '@view-transition{navigation:auto}' +
    '::view-transition-old(root),::view-transition-new(root){animation-duration:.45s;animation-timing-function:ease}' +
    'html{scroll-behavior:smooth}' +
    '.mo{opacity:0;transform:translateY(16px);transition:opacity .9s cubic-bezier(.2,.6,.2,1),transform .9s cubic-bezier(.2,.6,.2,1)}' +
    '.mo.in{opacity:1;transform:none}' +
    '.card,.pcard,.catgrid>*{transition:transform .5s cubic-bezier(.2,.6,.2,1),box-shadow .5s ease}' +
    '.card:hover,.pcard:hover,.catgrid>*:hover{transform:translateY(-4px)}' +
    '.pcard:hover,.catgrid>*:hover{box-shadow:0 14px 30px rgba(43,30,24,.10)}' +
    '.card img,.pcard img,.catgrid img{transition:transform 1.2s cubic-bezier(.2,.6,.2,1)}' +
    '.card:hover img,.pcard:hover img,.catgrid>*:hover img{transform:scale(1.04)}' +
    '.btn,.atc,.chips a,header#top nav a{transition:background .35s ease,color .35s ease,transform .35s ease,border-color .35s ease,opacity .35s ease}' +
    '.btn:hover,.atc:hover{transform:translateY(-1px)}' +
    '@media (prefers-reduced-motion:reduce){.mo{opacity:1;transform:none;transition:none}html{scroll-behavior:auto}' +
    '.card,.pcard,.catgrid>*,.card img,.pcard img,.catgrid img{transition:none;transform:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window)) return;
  var sel = '.hero-copy,.hero-pic,.head,.card,.pcard,.catgrid>*,.q,.points>*,.story,.ing,.pic,.end .wrap,.pg>.eyebrow,.pg>h1,.pg>.lead,.chips,.gal,.info,section.s>.wrap>*';
  var els = [].filter.call(document.querySelectorAll(sel), function (e) { return !e.closest('.rv') && !e.classList.contains('rv'); });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (e) {
    var sibs = e.parentNode ? [].indexOf.call(e.parentNode.children, e) : 0;
    e.classList.add('mo'); e.style.transitionDelay = Math.min(sibs, 5) * 90 + 'ms'; io.observe(e);
  });
  // safety: never leave anything hidden
  setTimeout(function () { els.forEach(function (e) { if (e.getBoundingClientRect().top < innerHeight) e.classList.add('in'); }); }, 1500);
})();

// Buy now on product cards: goes to the product page with one added and the cart open
(() => {
  const st = document.createElement('style');
  st.textContent = '.buynow{display:inline-flex;align-self:flex-start;align-items:center;min-height:40px;margin-top:6px;padding:0 16px;border-radius:999px;background:#2b1e18;color:#fff !important;font:800 14px Assistant,sans-serif;letter-spacing:.02em;transition:background .25s}.buynow:hover{background:#4b403a}';
  document.head.appendChild(st);
  document.querySelectorAll('a.card, a.pcard').forEach(a => {
    const b = document.createElement('span'); b.className = 'buynow'; b.setAttribute('role', 'button'); b.textContent = 'Buy now';
    b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); location.href = a.getAttribute('href').split('#')[0] + '#buy'; });
    a.appendChild(b);
  });
})();

// Visitors from an ad (Meta adds fbclid; our ad links carry utm_source; ?ad=1 previews it): hide the menu so the page is all product
(() => {
  const q = new URLSearchParams(location.search);
  if (!(q.has('fbclid') || q.has('utm_source') || q.has('ad')) || !document.querySelector('#atc')) return;
  const st = document.createElement('style');
  st.textContent = 'header#top nav{display:none !important}header#top{padding-top:4px;padding-bottom:4px}header#top img{height:36px}';
  document.head.appendChild(st);
})();
