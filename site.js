var HSV_ICON_BASE = '<svg viewBox="0 0 24 24" width="SIZE" height="SIZE" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">';
var HSV_ICONS = {
  hanger: '<circle cx="12" cy="5" r="1.3" fill="currentColor" stroke="none"/><path d="M12 6.4V9M12 9 3.6 16c-.9.8-.3 1.5.6 1.5h15.6c.9 0 1.5-.7.6-1.5L12 9Z"/>',
  bag: '<path d="M5.2 9h13.6l1 11.5H4.2L5.2 9Z"/><path d="M8.6 9V7.2a3.4 3.4 0 0 1 6.8 0V9"/>'
};
function hsvIcon(name, size){ return HSV_ICON_BASE.replace(/SIZE/g, size || 14) + HSV_ICONS[name] + '</svg>'; }
/* Styling sessions switch. false = the free consultation, the three packages and The Wardrobe Detox service show "waitlist only" and send people to the waitlist.
   true = booking works as before. Flip it when sessions open. (book.html and the report page's call-to-action also carry the closed wording.) */
var HSV_SESSIONS_OPEN = false;
/* Optional: paste your Tally form ID here (the part after tally.so/r/) and every waitlist button opens that form instead of the contact page. */
var HSV_WAITLIST_TALLY = '';
function hsvWaitlistUrl(what){ if (HSV_WAITLIST_TALLY) return 'https://tally.so/r/' + HSV_WAITLIST_TALLY; return 'contact.html?topic=Booking%20or%20packages&note=' + encodeURIComponent('Please add me to the styling sessions waitlist' + (what ? ' (' + what + ')' : '') + '.'); }
document.documentElement.setAttribute('data-sessions', HSV_SESSIONS_OPEN ? 'open' : 'closed');
var TICKER_ITEMS = HSV_SESSIONS_OPEN ? ['Color Analysis','Wardrobe Detox','Wardrobe Consulting','Personal Shopping','Now Booking'] : ['Style Reports','Wardrobe Detox Series','Coloring Books','Free Outfit Ideas','Her Style Suite Lookbook'];
var TICKER_MARKS = ['hanger','bag','hanger','bag','hanger'];
function tickerSet(hidden){
  return '<div class="ticker-set"' + (hidden ? ' aria-hidden="true"' : '') + '>' + TICKER_ITEMS.map(function(t,i){ return '<span class="ticker-item">' + t + '</span><span class="ticker-sep">' + hsvIcon(TICKER_MARKS[i], 15) + '</span>'; }).join('') + '</div>';
}
var TICKER_HTML = '<div class="site-ticker ticker"><div class="ticker-track">' + tickerSet(false) + tickerSet(true) + '</div></div>';

const NAV_HTML = `${TICKER_HTML}
<div class="nav-inner">
<a class="wordmark" href="index.html" aria-label="HerStyleVault home"><img class="wm-icon" src="images/brand/icon-header.png" alt="" width="58" height="33"><span class="wm-text"><span class="wm-her">Her</span>StyleVault</span></a>
<ul class="nav-links" id="navLinks">
<li class="has-dropdown"><a class="dd-label" href="${HSV_SESSIONS_OPEN ? 'book.html' : 'packages.html'}">Work With Me</a><div class="dropdown">
${HSV_SESSIONS_OPEN ? '<a href="book.html">Free Consultation</a>' : ''}<a href="packages.html">Private Styling Packages${HSV_SESSIONS_OPEN ? '' : ' <em class="dd-soon">waitlist only</em>'}</a>
<a href="services.html">À La Carte Services</a>
</div></li>
<li><a href="her-style-suite.html"><span class="nav-her">Her</span> Style Suite</a></li>
<li><a href="vault-digitals.html">Vault Digitals</a></li>
<li><a href="vault-cup.html">Vault Cup <span class="nav-new">New</span></a></li>
<li><a href="locations.html">Locations</a></li>
<li><a href="about.html">Meet your <em class="nav-script">Stylist</em></a></li>
<li><a href="contact.html">Contact</a></li>
<li class="has-dropdown"><a class="dd-label" href="faq.html">FAQ</a><div class="dropdown">
<a href="faq.html">FAQ</a>
<a href="how-it-works.html">How It Works</a>
</div></li>
</ul>
<div class="nav-right">
<button class="nav-toggle" id="navToggle" aria-label="Menu">☰</button>
<a class="btn btn-primary" href="${HSV_SESSIONS_OPEN ? 'book.html' : 'shop.html'}">${HSV_SESSIONS_OPEN ? 'Book Now' : 'Shop Now'}</a>
</div>
</div>`;

const FOOTER_HTML = `<div class="wrap">
<div class="footer-top">
<div>
<div class="footer-word">HerStyleVault</div>
<p class="footer-tagline">Personal styling for women who want to feel like themselves in their clothes.</p>
<div class="footer-icons">${hsvIcon("hanger",18)}${hsvIcon("bag",18)}</div>
</div>
<div class="footer-col">
<p class="fh">Styling &amp; Digitals</p>
<ul>
<li><a href="shop.html">Shop All</a></li>
<li><a href="packages.html">Private Styling Packages</a></li>
<li><a href="services.html">À La Carte Services</a></li>
<li><a href="vault-digitals.html">Vault Digitals</a></li>
<li><a href="her-style-suite.html"><span class="nav-her">Her</span> Style Suite</a></li>
<li><a href="vault-cup.html">HerStyleVault Cup</a></li>
</ul>
</div>
<div class="footer-col">
<p class="fh">Studio</p>
<ul>
<li><a href="about.html">About</a></li>
<li><a href="locations.html">Locations</a></li>
<li><a href="how-it-works.html">How It Works</a></li>
<li><a href="faq.html">FAQ</a></li>
<li><a href="policies.html">Terms &amp; Privacy</a></li>
<li><a href="contact.html">Contact</a></li>
</ul>
</div>
</div>
<div class="footer-connect"><a href="mailto:hello@herstylevault.com">hello@herstylevault.com</a><a href="https://instagram.com/herstylevault.official" target="_blank" rel="noopener">Instagram</a><a href="https://tally.so/r/Np8azj" target="_blank" rel="noopener">Leave a Testimonial</a></div>
<p class="footer-privacy"><strong>Your privacy matters.</strong> Your session details, personal information, and photos are never shared publicly without your explicit written permission.</p>
<div class="footer-bottom">
<div class="footer-locs"><span>Greater Boston</span><span>Southern NH</span><span>Virtual Nationwide</span></div>
<span class="footer-copy">© 2026 HerStyleVault</span>
</div>
</div>`;

function renderNav(){ document.querySelectorAll('.nav-mount').forEach(function(el){ el.outerHTML = NAV_HTML; }); }
function renderFooter(){ document.querySelectorAll('.footer-mount').forEach(function(el){ el.outerHTML = FOOTER_HTML; }); }

function initNavToggle(){
  var btn = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if(!btn || !links) return;
  btn.addEventListener('click', function(){ links.classList.toggle('open'); });
  var dropdownItems = links.querySelectorAll('.has-dropdown');
  dropdownItems.forEach(function(item){
    var label = item.querySelector('.dd-label');
    label.addEventListener('click', function(e){
      e.preventDefault();
      var willOpen = !item.classList.contains('open');
      dropdownItems.forEach(function(other){ if(other !== item) other.classList.remove('open'); });
      item.classList.toggle('open', willOpen);
    });
  });
  document.addEventListener('click', function(e){
    if(!links.contains(e.target)) dropdownItems.forEach(function(item){ item.classList.remove('open'); });
  });
}

function initAccordions(selector){
  document.querySelectorAll(selector).forEach(function(item){
    var head = item.querySelector('[data-acc-toggle]');
    if(!head || head.dataset.bound) return;
    head.dataset.bound = '1';
    head.addEventListener('click', function(){ item.classList.toggle('open'); });
  });
}

document.addEventListener('DOMContentLoaded', function(){
  renderNav();
  renderFooter();
  initNavToggle();
  initAccordions('.acc-item');
  initAccordions('.expect-card');
  initAccordions('.policy-item');
});

window.openCalendlyPopup = function(e, url){
  if (e && e.preventDefault) e.preventDefault();
  if (window.Calendly && Calendly.initPopupWidget) { Calendly.initPopupWidget({ url: url }); }
  else { window.location.href = url; }
  return false;
};
/* Calendly's pop-up script is only on the Book page, so load it on demand when a form is submitted elsewhere. */
function hsvWithCalendly(cb){
  if (window.Calendly && Calendly.initPopupWidget) { cb(); return; }
  var done = false; function go(){ if (!done) { done = true; cb(); } }
  try {
    if (!document.getElementById('hsvCalCss')) { var l = document.createElement('link'); l.id = 'hsvCalCss'; l.rel = 'stylesheet'; l.href = 'https://assets.calendly.com/assets/external/widget.css'; document.head.appendChild(l); }
    var sc = document.createElement('script'); sc.src = 'https://assets.calendly.com/assets/external/widget.js'; sc.async = true; sc.onload = go; sc.onerror = go; document.head.appendChild(sc);
    setTimeout(go, 4000);
  } catch (e) { go(); }
}
window.addEventListener('message', function(event){
  var data = event && event.data;
  if (!data || data.event !== 'Tally.FormSubmitted' || !data.payload) return;
  var next = { GxY5bk: 'https://calendly.com/herstylevault/book-session', yPeEjp: 'https://calendly.com/herstylevault/free-consultation' }[data.payload.formId];
  if (!next) return;
  if (window.Tally && Tally.closePopup) Tally.closePopup(data.payload.formId);
  var fm = document.getElementById('hsvFormModal'); if (fm) { fm.remove(); document.body.style.overflow = ''; }
  hsvWithCalendly(function(){ setTimeout(function(){ window.openCalendlyPopup(null, next); }, 350); });
});

/* Paste each Tally form ID (the part after tally.so/r/) to turn a service button into your pop-up form.
   Until an ID is added, the button opens an email to hello@herstylevault.com. */
var SERVICE_FORMS = { occasion: 'BEpEg1', ensemble: 'Z9O9yV', mini: '7XKXza', detox: 'aO4OPX' };
function applyBookButtons(){
  document.querySelectorAll('.book-btn').forEach(function(b){
    var id = SERVICE_FORMS[b.dataset.form];
    if (id) { b.href = 'https://tally.so/r/' + id; b.setAttribute('data-tally-open', id); b.setAttribute('data-tally-layout', 'modal'); b.setAttribute('data-tally-width', '700'); b.textContent = 'Book ' + b.dataset.service; }
    else { b.textContent = 'Request ' + b.dataset.service; }
  });
}


/* Service "Book" buttons open the Tally form as a pop-up on the same page, like the package forms on the Book page.
   (Capture phase, so it also works for buttons that were drawn after the page loaded.)
   If Tally's own pop-up script isn't available (blocked, slow, or an ad blocker), we open the same form inside our own pop-up instead of leaving the page. */
function hsvFormModal(id, hidden){
  var old = document.getElementById('hsvFormModal'); if (old) old.remove();
  var q = ['hideTitle=1', 'transparentBackground=1', 'alignLeft=1'];
  Object.keys(hidden || {}).forEach(function(k){ if (hidden[k]) q.push(encodeURIComponent(k) + '=' + encodeURIComponent(hidden[k])); });
  var m = document.createElement('div'); m.id = 'hsvFormModal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  m.innerHTML = '<div class="fm-panel"><button type="button" class="fm-x" aria-label="Close">\u00d7</button>' +
    '<iframe title="Booking form" src="https://tally.so/embed/' + id + '?' + q.join('&') + '"></iframe>' +
    '<p class="fm-alt">Trouble loading? <a href="https://tally.so/r/' + id + '" target="_blank" rel="noopener">Open the form in a new tab</a></p></div>';
  function close(){ m.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', esc); }
  function esc(e){ if (e.key === 'Escape') close(); }
  m.addEventListener('click', function(e){ if (e.target === m || e.target.classList.contains('fm-x')) close(); });
  document.addEventListener('keydown', esc);
  document.body.appendChild(m); document.body.style.overflow = 'hidden';
}
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('.book-btn[data-tally-open]');
  if (!b) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var id = b.getAttribute('data-tally-open');
  var hidden = { service: b.getAttribute('data-service') || '' };
  if (b.getAttribute('data-tier')) hidden.tier = b.getAttribute('data-tier');
  if (window.Tally && Tally.openPopup) Tally.openPopup(id, { layout: 'modal', width: parseInt(b.getAttribute('data-tally-width') || '700', 10), hiddenFields: hidden });
  else hsvFormModal(id, hidden);
}, true);

/* Package "Book" / "Get Started" buttons ask one quick question first (new, returning, or already in a package), then open the right thing.
   "Book Your Free Consultation" buttons go straight to the consultation form. Services skip all of this: they are paid upfront and open their own form above. */
function hsvOpenForm(id, hidden){
  if (window.Tally && Tally.openPopup) Tally.openPopup(id, { layout: 'modal', width: 700, hiddenFields: hidden || {} });
  else hsvFormModal(id, hidden || {});
}
function hsvChooser(){
  var old = document.getElementById('hsvChooser'); if (old) old.remove();
  var m = document.createElement('div'); m.id = 'hsvChooser'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'hsvChT');
  m.innerHTML = '<div class="ch-panel"><button type="button" class="ch-x" aria-label="Close">\u00d7</button>' +
    '<p class="ch-k">Quick question</p><h2 id="hsvChT" tabindex="-1">Have you worked with HerStyleVault before?</h2>' +
    '<button type="button" class="ch-opt" data-go="new"><b>I\u2019m new here</b><span>Start with a free 30-minute consultation. No commitment.</span></button>' +
    '<button type="button" class="ch-opt" data-go="returning"><b>I\u2019m a returning client</b><span>Starting a new package. A short form first, then you book.</span></button>' +
    '<button type="button" class="ch-opt" data-go="active"><b>I\u2019m already in a package</b><span>Book your next session on the calendar.</span></button></div>';
  function close(){ m.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', esc); }
  function esc(e){ if (e.key === 'Escape') close(); }
  m.addEventListener('click', function(e){
    if (e.target === m || e.target.classList.contains('ch-x')) { close(); return; }
    var o = e.target.closest && e.target.closest('.ch-opt'); if (!o) return;
    var go = o.getAttribute('data-go'); close();
    if (go === 'new') hsvOpenForm('yPeEjp', { source: 'package button' });
    else if (go === 'returning') hsvOpenForm('GxY5bk', { source: 'package button' });
    else { var u = 'https://calendly.com/herstylevault/book-a-session'; hsvWithCalendly(function(){ window.openCalendlyPopup(null, u); }); }
  });
  document.addEventListener('keydown', esc);
  document.body.appendChild(m); document.body.style.overflow = 'hidden';
  var t = m.querySelector('h2'); if (t) t.focus();
}
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('a[data-consult]');
  if (!b || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (!HSV_SESSIONS_OPEN) { if (HSV_WAITLIST_TALLY) hsvOpenForm(HSV_WAITLIST_TALLY, { source: (b.textContent || '').trim().slice(0, 60) }); else location.href = hsvWaitlistUrl(); return; }
  if (b.getAttribute('data-consult') === 'choose') hsvChooser();
  else hsvOpenForm('yPeEjp', { source: (b.textContent || '').trim().slice(0, 60) });
}, true);

/* while sessions are closed, consultation and package buttons on any page say Join the Waitlist */
document.addEventListener('DOMContentLoaded', function(){
  if (HSV_SESSIONS_OPEN) return;
  /* links that say Book a free consultation (not the menu) now say Join the waitlist, since they land on the waitlist page */
  Array.prototype.forEach.call(document.querySelectorAll('a[href="book.html"]'), function(a){
    if (a.closest('.nav-mount, header, .dropdown')) return;
    var t = (a.textContent || '').trim();
    if (/waitlist/i.test(t) || !/consult|book now|book your|book a/i.test(t) || a.children.length) return;
    var low = t.charAt(0) === t.charAt(0).toLowerCase();
    a.textContent = /book now/i.test(t) ? t.replace(/book now/i, 'Join the Waitlist') : (low ? 'join the styling waitlist' : 'Join the Styling Waitlist');
  });
  if (HSV_WAITLIST_TALLY) Array.prototype.forEach.call(document.querySelectorAll('a[data-waitlist]'), function(a){ a.href = hsvWaitlistUrl(); });
  Array.prototype.forEach.call(document.querySelectorAll('a[data-consult]'), function(a){
    var t = (a.textContent || '').trim();
    if (!/waitlist/i.test(t)) a.textContent = a.getAttribute('data-consult') === 'direct' ? 'Join the Styling Waitlist' : 'Join the Waitlist';
  });
});

/* ===== Style report chooser =====
   Any link to the style report (its page or its quiz) first asks which of the three reports she wants, with a tiny description of each.
   The choice is added to the link: ?opt=starter on the report page, ?tier=starter on the quiz. */
/* the live site shows these links without .html (/color-style-analysis), so the ending is optional */
var HSV_REPORT_LINK = /(?:^|\/)(color-style-analysis|digital-signature-style-report)(?:\.html)?(?:[?#]|$)/;
function hsvReportChooser(href){
  var here = (location.pathname.split('/').pop() || 'index.html');
  var quiz = /color-style-analysis/.test(href), pick = function(key){
    var u = new URL(href, location.href), q = u.searchParams;
    q.set(quiz ? 'tier' : 'opt', key);
    window.location.href = u.pathname.split('/').pop() + '?' + q.toString() + u.hash;
  };
  function show(){
    var old = document.getElementById('hsvChooser'); if (old) old.remove();
    var T = window.HSV_TIERS, m = document.createElement('div'); m.id = 'hsvChooser'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'hsvChT');
    m.innerHTML = '<div class="ch-panel"><button type="button" class="ch-x" aria-label="Close">×</button>' +
      '<p class="ch-k">Style reports</p><h2 id="hsvChT" tabindex="-1">Which report would you like?</h2>' +
      T.order.map(function(k){ var t = T.get(k), live = T.live(k);
        return '<div class="ch-row"><div class="ch-info"><b>' + t.name + ' <i>' + T.money(k) + '</i></b><span>' + t.blurb + ' ' + t.pages + ' pages.</span></div>' +
          '<div class="ch-acts">' + (live ? '<a class="ch-btn" href="color-style-analysis.html?tier=' + k + '">Start my report</a>' : '<span class="ch-btn off">Opens soon</span>') +
          '<a class="ch-btn ghost" href="digital-signature-style-report.html?opt=' + k + '">What\u2019s inside</a></div></div>'; }).join('') + '</div>';
    function close(){ m.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', esc); }
    function esc(e){ if (e.key === 'Escape') close(); }
    m.addEventListener('click', function(e){
      if (e.target === m || e.target.classList.contains('ch-x')) { close(); return; }
      var o = e.target.closest && e.target.closest('.ch-opt'); if (!o) return;
      close(); pick(o.getAttribute('data-k'));
    });
    document.addEventListener('keydown', esc);
    document.body.appendChild(m); document.body.style.overflow = 'hidden';
    var t = m.querySelector('h2'); if (t) t.focus();
  }
  if (window.HSV_TIERS) show();
  else { var sc = document.createElement('script'); sc.src = 'tiers.js'; sc.onload = show; sc.onerror = function(){ window.location.href = href; }; document.head.appendChild(sc); }
}
document.addEventListener('click', function(e){
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1 || a.target === '_blank') return;
  var href = a.getAttribute('href') || '';
  if (!HSV_REPORT_LINK.test(href) || /[?&](tier|opt)=/.test(href)) return;
  e.preventDefault(); e.stopImmediatePropagation();
  hsvReportChooser(href);
}, true);

/* ===== Style-11 =====
   Opens as a pop-up from anywhere. Its files load the first time someone asks for it (or hovers/touches a Style-11 link). */
var S11_V = '20261129b', s11Loading = null;
function loadStyle11(){
  if (window.Style11) return Promise.resolve();
  if (s11Loading) return s11Loading;
  s11Loading = new Promise(function(resolve, reject){
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'style-11.css?v=' + S11_V; document.head.appendChild(l);
    function add(src, next){ var t = document.createElement('script'); t.src = src + '?v=' + S11_V; t.onload = next; t.onerror = reject; document.head.appendChild(t); }
    add('style-11-looks.js', function(){ add('style-11-keys.js', function(){ add('style-11.js', resolve); }); });
  });
  s11Loading.catch(function(){ s11Loading = null; });
  return s11Loading;
}
window.openStyle11 = function(look){
  loadStyle11().then(function(){ Style11.open({look: look || null}); }).catch(function(){ window.location.href = 'style11.html'; });
};
document.addEventListener('click', function(e){
  var t = e.target.closest ? e.target.closest('[data-style11]') : null;
  if (!t || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  var nl = document.getElementById('navLinks'); if (nl) nl.classList.remove('open');
  if (t.classList.contains('lbk-s11')) t.classList.add('seen');
  if (t.closest('#s11Toast')) { try { localStorage.setItem('hsv_s11_toast', String(Date.now())); } catch (x) {} }
  var tt = document.getElementById('s11Toast'); if (tt) tt.remove();
  window.openStyle11();
});
['pointerenter', 'focusin', 'touchstart'].forEach(function(ev){
  document.addEventListener(ev, function(e){ if (e.target.closest && e.target.closest('[data-style11]')) loadStyle11().catch(function(){}); }, {passive: true});
});
document.addEventListener('DOMContentLoaded', function(){
  var h = window.location.hash || '', m = /^#look-(.+)$/.exec(h);
  if (m) window.openStyle11(m[1]); else if (h === '#style-11') window.openStyle11();
});

/* Home page only: a small, quiet notification slides in at the bottom left after a few seconds, then tucks itself away.
   It never covers content, is easy to dismiss, and stays away for a week once dismissed or used. */
(function(){
  if (!/^\/(index\.html)?$/.test(location.pathname)) return;
  var KEY = 'hsv_s11_toast', WEEK = 7 * 864e5;
  if (/[?&]toast=1\b/.test(location.search)) { try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {} }
  try { var last = +localStorage.getItem(KEY) || 0; if (last && Date.now() - last < WEEK) return; if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  var css = '#s11Toast{position:fixed;left:max(14px,env(safe-area-inset-left,0px));bottom:max(16px,calc(env(safe-area-inset-bottom,0px) + 16px));z-index:880;width:min(330px,calc(100vw - 28px));display:flex;align-items:stretch;background:rgba(255,253,251,.96);border:1px solid rgba(139,18,38,.28);border-radius:16px;box-shadow:0 10px 30px rgba(60,20,20,.22);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transform:translateY(24px);opacity:0;transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .35s;}'
    + '#s11Toast.in{transform:none;opacity:1;}#s11Toast.out{transform:translateY(24px);opacity:0;}'
    + '#s11Toast .t-main{flex:1;display:flex;align-items:center;gap:11px;min-width:0;padding:11px 8px 11px 12px;border:0;background:none;text-align:left;cursor:pointer;font-family:var(--font-body,sans-serif);color:#2A1814;}'
    + '#s11Toast .t-ico{flex:none;display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:10px;background:#fff;border:1px solid rgba(139,18,38,.25);position:relative;}#s11Toast .t-ico img{width:26px;height:auto;display:block;}'
    + '#s11Toast .t-ico i{position:absolute;top:-6px;right:-6px;min-width:17px;height:17px;padding:0 4px;box-sizing:border-box;border-radius:99px;background:#8B1226;color:#fff;font:700 10px/17px var(--font-body,sans-serif);font-style:normal;text-align:center;box-shadow:0 0 0 2px #fff;}'
    + '#s11Toast .t-txt{display:flex;flex-direction:column;min-width:0;}#s11Toast .t-top{font:600 11px/1.2 var(--font-body,sans-serif);color:#7A5A56;letter-spacing:.02em;}#s11Toast .t-top b{color:#2A1814;font-weight:600;}'
    + '#s11Toast .t-msg{margin-top:2px;font:500 14px/1.3 var(--font-body,sans-serif);color:#2A1814;}#s11Toast .t-tap{margin-top:1px;font:600 11.5px/1.2 var(--font-body,sans-serif);color:#8B1226;}'
    + '#s11Toast .t-x{flex:none;align-self:flex-start;width:32px;height:32px;margin:4px 4px 0 0;border:0;border-radius:50%;background:none;color:#7A5A56;font-size:20px;line-height:1;cursor:pointer;}#s11Toast .t-x:hover{background:#F7E4DD;}'
    + '#s11Toast .t-main:focus-visible,#s11Toast .t-x:focus-visible{outline:2px solid #8B1226;outline-offset:2px;}'
    + '@media (max-width:620px){#s11Toast{bottom:max(68px,calc(env(safe-area-inset-bottom,0px) + 68px));}}'
    + '@media (prefers-reduced-motion:reduce){#s11Toast{transition:opacity .2s;transform:none;}#s11Toast.out{transform:none;}}';
  function busy(){ return document.documentElement.classList.contains('intro-on') || !!document.querySelector('#hsvChooser,#hsvFormModal,#s11Modal,#lookBox') || (document.getElementById('hsvHelper') && !document.getElementById('hsvHelper').hidden); }
  function show(){
    if (document.getElementById('s11Toast')) return;
    if (busy()) { setTimeout(show, 4000); return; }
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var t = document.createElement('div'); t.id = 's11Toast'; t.setAttribute('role', 'status');
    t.innerHTML = '<button type="button" class="t-main" data-style11 aria-label="New message from HerStyleVault: Outfit emergency? Style-11 finds you a look. Tap to open.">' +
      '<span class="t-ico"><img src="images/brand/icon-header.png" alt="" width="58" height="33"><i aria-hidden="true">1</i></span>' +
      '<span class="t-txt"><span class="t-top"><b>HerStyleVault</b> &middot; now</span><span class="t-msg">Outfit emergency? 🚨 Style-11 finds you a look.</span><span class="t-tap">Tap to open</span></span></button>' +
      '<button type="button" class="t-x" aria-label="Dismiss">×</button>';
    document.body.appendChild(t);
    var timer = null;
    function hide(remember){
      clearTimeout(timer); t.classList.remove('in'); t.classList.add('out');
      try { sessionStorage.setItem(KEY, '1'); if (remember) localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
      setTimeout(function(){ if (t.parentNode) t.remove(); }, 500);
    }
    function arm(){ clearTimeout(timer); timer = setTimeout(function(){ hide(false); }, 20000); }
    t.querySelector('.t-x').addEventListener('click', function(){ hide(true); });
    t.addEventListener('mouseenter', function(){ clearTimeout(timer); });
    t.addEventListener('mouseleave', arm);
    t.addEventListener('focusin', function(){ clearTimeout(timer); });
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ t.classList.add('in'); }); });
    arm();
  }
  window.addEventListener('load', function(){ setTimeout(show, 4000); });
})();

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
function hsvScrollTop(){ var h = location.hash.replace('#',''); if (!h || !document.getElementById(h)) window.scrollTo(0, 0); }
window.addEventListener('load', function(){ hsvScrollTop(); setTimeout(hsvScrollTop, 120); });

/* ===== "Not sure where to start?" helper: pick everything that applies and see all the packages, services and digitals that fit ===== */
(function(){
  var skip = /(analysis-results|color-style-analysis|guide-download|coloring-book-download)/.test(location.pathname);
  if (skip || window.__hsvHelper) return; window.__hsvHelper = true;
  var R = {
    unlock:   {n:'The Unlock', p:'$225', u:'package-unlock.html', t:'3 sessions and 5 complete outfits. A great place to start: you learn your colors and shape and leave with a plan.'},
    vault:    {n:'The Vault Edit', p:'$400', u:'package-vault-edit.html', t:'4 sessions and 7 outfits, plus the Wardrobe Detox Quick Card and Workbook. Our most popular package.'},
    reveal:   {n:'The Full Reveal', p:'$950', u:'package-full-reveal.html', t:'5 in-person sessions: a closet audit, three shopping trips and 10 outfits, plus the Wardrobe Detox Guide, Quick Card, Workbook and Shopping Planner, and a try-on reveal.'},
    occasion: {n:'Occasion Edit', p:'From $55', u:'service-occasion-edit.html', t:'Outfits for one event or trip, built around your style and emailed to you as a finished PDF.'},
    ensemble: {n:'The Ensemble', p:'From $95 per person', u:'service-ensemble.html', t:'Everyone in your group gets their own outfits, pulled around one shared vibe.'},
    mini:     {n:'The Mini Collection', p:'From $240', u:'service-mini-collection.html', t:'A small set of new pieces that all mix and match, sourced for you with shopping links.'},
    detox:    {n:'The Wardrobe Detox', p:'From $225', u:'service-wardrobe-detox.html', t:'I come to you and we declutter and reorganize your closet in one visit (near Greater Boston and Southern NH).'},
    guide:    {n:'The Wardrobe Detox Guide', p:'$28.99', u:'digital-wardrobe-detox-bundle.html?opt=guide', t:'An 11-page PDF with the step-by-step method to reset your closet on your own, today. It is step 1 of the Wardrobe Detox Series.'},
    quickcard:{n:'The Wardrobe Detox Quick Card', p:'$9.99', u:'digital-wardrobe-detox-bundle.html?opt=checklist', t:'One card to tick off while you declutter: three zones, Keep, Sell, Donate and a selling plan. Print it, or tap through it on your phone.'},
    workbook: {n:'The Wardrobe Detox Workbook', p:'$13.99', u:'digital-wardrobe-detox-bundle.html?opt=workbook', t:'Turn what you kept into outfits: count your keepers, build 10 outfits and plan how to fill the gaps. Also opens on your phone.'},
    planner:  {n:'The Shopping Planner', p:'$8.99', u:'digital-wardrobe-detox-bundle.html?opt=planner', t:'Shop with a plan, not on impulse: your top 5 pieces, a spending cap and a quick log you can tap through in the store.'},
    complete: {n:'The Complete Bundle', p:'$47.99', u:'digital-wardrobe-detox-bundle.html?opt=complete', t:'The whole Wardrobe Detox Series in one purchase: the Guide, Quick Card, Workbook and Shopping Planner, plus the phone version. It costs less than buying the four one by one.', u2:['See the whole series','digital-wardrobe-detox-bundle.html']},
    suite:    {n:'Her Style Suite', p:'Free to browse', u:'her-style-suite.html', t:'Shoppable outfit boards for real occasions, built around color and body shape. Tap a look to shop the pieces.'},
    style11:  {n:'Style-11', p:'Free', u:'style11.html', t:'Answer six quick questions and get a shoppable outfit matched to your plans. No sign-up, 3 free rolls a day.', u2:['Browse Her Style Suite','her-style-suite.html']},
    report:   {n:'Personal Style Reports', p:'From $25', u:'digital-signature-style-report.html', t:'Your color season, body shape and style persona in a custom report, ready in minutes. Choose from three.'},
    coloring: {n:'Our Coloring Books', p:'From $14.99', u:'vault-digitals.html#windown', t:'Check out our coloring books for now. Fashion and cocktail pages for slow evenings, to print or color on a tablet. More are on the way.'},
    consult:  {n:'A free consultation', p:'Free', u:'book.html', t:'A free 30-minute call for first-time clients. We talk it through and I recommend what fits.'}
  };
  /* what people can pick (as many as they like). Each bubble lists what we offer for it, in order.
     Styling sessions only appear when someone picks the stylist bubbles (a stylist one on one, or decluttering in person). */
  var NEEDS = [
    {k:'event',    t:'Outfits for an event or trip', r:['occasion'], c:'rose'},
    {k:'group',    t:'Outfits for a group', r:['ensemble'], c:'sage'},
    {k:'pieces',   t:'New pieces that mix and match', r:['mini'], c:'sand'},
    {k:'colors',   t:'My colors and body shape', r:['report'], c:'blush'},
    {k:'declutter',t:'Declutter my closet', r:['quickcard','guide'], c:'mist'},
    {k:'outfits',  t:'Closet to outfits', r:['workbook'], c:'stone'},
    {k:'shopplan', t:'Shop with a plan', r:['planner'], c:'rose'},
    {k:'free',     t:'Free outfit ideas', r:['style11'], c:'sage'},
    {k:'lookbook', t:'Lookbook inspo', r:['suite'], c:'blush'},
    {k:'color',    t:'Something fun to color', r:['coloring'], c:'sand'},
    {k:'stylist',  t:'A stylist, one on one', r:['unlock','vault','reveal'], c:'mist'},
    {k:'inperson', t:'Declutter with me there, in person', r:['detox'], c:'stone'},
    {k:'unsure',   t:'Not sure yet', r:['style11','report'], c:'blush'}
  ];
  var SERIES = {declutter:1, outfits:1, shopplan:1}, SEL = {};
  function isSoon(k){ return !HSV_SESSIONS_OPEN && /^(unlock|vault|reveal|detox|consult)$/.test(k); }
  function picks(){
    var out = [], seen = {}, last = -1;
    function add(k){ if (!seen[k]) { seen[k] = 1; out.push(k); } }
    NEEDS.forEach(function(x, i){ if (SEL[x.k] && SERIES[x.k]) last = i; });
    NEEDS.forEach(function(x, i){ if (!SEL[x.k]) return; x.r.forEach(add); if (i === last) add('complete'); });
    return out.filter(function(k){ return !isSoon(k); }).concat(out.filter(isSoon));
  }
  var css = '#hsvHelperBtn{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:900;border:0;border-radius:999px;background:#7A1321;color:#FAF9F6;font:500 14px/1 var(--font-body,sans-serif);padding:14px 20px;cursor:pointer;}'
    + '#hsvHelperBtn:hover{background:#4E0B14;}@media (max-width:620px){#hsvHelperBtn{font-size:13px;padding:11px 16px;}}#hsvHelperBtn:focus-visible,#hsvHelper button:focus-visible,#hsvHelper a:focus-visible{outline:2px solid #181716;outline-offset:2px;}'
    + '#hsvHelper{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(72px,calc(env(safe-area-inset-bottom,0px) + 72px));z-index:901;width:min(360px,calc(100vw - 32px));max-height:calc(100vh - 110px);overflow:auto;background:#FAF9F6;color:#181716;border:1px solid #DCD8D0;border-radius:8px;padding:20px 20px 18px;font-family:var(--font-body,sans-serif);}'
    + '#hsvHelper[hidden]{display:none;}#hsvHelper h2{font:500 22px/1.2 var(--font-display,serif);margin:0 28px 4px 0;}#hsvHelper .hh-sub{font-size:13px;color:#6B6862;margin:0 0 14px;}'
    + '#hsvHelper .hh-x{position:absolute;top:10px;right:12px;border:0;background:none;font-size:24px;line-height:1;cursor:pointer;color:#6B6862;}'
    + '#hsvHelper .hh-o{display:block;width:100%;text-align:left;margin:0 0 8px;padding:12px 14px;border:1px solid #DCD8D0;border-radius:6px;background:#fff;font:400 14px/1.35 var(--font-body,sans-serif);color:#181716;cursor:pointer;}'
    + '#hsvHelper .hh-o:hover{border-color:#7A1321;background:#F7F0EE;}#hsvHelper .hh-res{background:#EFECE6;border-radius:6px;padding:14px;margin:0 0 12px;}'
    + '#hsvHelper .hh-res b{font:500 22px/1.2 var(--font-display,serif);display:block;}#hsvHelper .hh-res i{font-style:normal;color:#7A1321;font-weight:600;font-size:14px;}#hsvHelper .hh-res p{font-size:14px;line-height:1.5;margin:6px 0 0;}'
    + '#hsvHelper .hh-go{display:inline-block;background:#7A1321;color:#FAF9F6;text-decoration:none;border-radius:4px;padding:11px 16px;font-size:14px;font-weight:500;margin:0 8px 8px 0;}#hsvHelper .hh-link{font-size:13px;color:#6B6862;background:none;border:0;text-decoration:underline;cursor:pointer;padding:4px 0;font-family:inherit;}';
  css += '#hsvHelper.hh-bub{width:min(420px,calc(100vw - 32px));}'
    + '#hsvHelper .hh-bubs{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 6px;padding:6px 0 4px;}'
    + '#hsvHelper .hh-b{--bg:#F6EAE7;position:relative;flex:none;display:flex;align-items:center;justify-content:center;text-align:center;border:1.5px solid #8B1226;border-radius:50%;background:var(--bg);color:#181716;font:500 12.5px/1.2 var(--font-body,sans-serif);padding:10px;cursor:pointer;transition:transform .2s ease,background .2s ease,color .2s ease;animation:hhFloat 5s ease-in-out infinite;}'
    + '#hsvHelper .hh-b:nth-child(4n+1){width:112px;height:112px;}#hsvHelper .hh-b:nth-child(4n+2){width:94px;height:94px;margin-top:14px;animation-delay:-1.2s;}#hsvHelper .hh-b:nth-child(4n+3){width:104px;height:104px;margin-bottom:8px;animation-delay:-2.4s;}#hsvHelper .hh-b:nth-child(4n){width:88px;height:88px;margin-top:-6px;animation-delay:-3.6s;}'
    + '#hsvHelper .hh-b[data-c="rose"]{--bg:#EBD5D1;}#hsvHelper .hh-b[data-c="sage"]{--bg:#E1E6DA;}#hsvHelper .hh-b[data-c="sand"]{--bg:#EFE6D8;}#hsvHelper .hh-b[data-c="mist"]{--bg:#E4E8EA;}#hsvHelper .hh-b[data-c="stone"]{--bg:#E8E4DD;}'
    + '#hsvHelper .hh-b:hover{transform:scale(1.06);}#hsvHelper .hh-b[aria-pressed="true"]{background:#7A1321;color:#FAF9F6;border-color:#7A1321;transform:scale(1.04);animation:none;box-shadow:0 8px 18px -10px rgba(122,19,33,.7);}'
    + '#hsvHelper .hh-b[aria-pressed="true"]::after{content:"";position:absolute;top:5px;right:9px;width:7px;height:12px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg) scale(.8);}'
    + '@keyframes hhFloat{0%,100%{translate:0 0}50%{translate:0 -4px}}@media (prefers-reduced-motion:reduce){#hsvHelper .hh-b{animation:none;transition:none;}}'
    + '#hsvHelper .hh-bar{position:sticky;bottom:-18px;margin:6px -20px -18px;padding:12px 20px 16px;background:linear-gradient(rgba(250,249,246,0),#FAF9F6 28%);}'
    + '#hsvHelper .hh-show{display:block;width:100%;border:0;border-radius:999px;background:#7A1321;color:#FAF9F6;font:500 15px var(--font-body,sans-serif);padding:14px;cursor:pointer;}#hsvHelper .hh-show:disabled{background:#C9C4BA;cursor:default;}'
    + '#hsvHelper .hh-mine{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px;}#hsvHelper .hh-mine span{padding:4px 10px;border-radius:999px;background:#F6EAE7;border:1px solid #EBD5D1;font-size:12px;color:#7A1321;}'
    + '#hsvHelper .hh-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px;padding:4px 20px 14px;scrollbar-width:none;}#hsvHelper .hh-rail::-webkit-scrollbar{display:none;}'
    + '#hsvHelper .hh-card{flex:0 0 84%;scroll-snap-align:center;background:#fff;border:1.5px solid #8B1226;border-radius:26px;padding:18px 18px 16px;box-shadow:0 14px 26px -22px rgba(24,23,22,.6);animation:hhPop .35s ease both;}'
    + '#hsvHelper .hh-card.soon{background:#F6EAE7;}#hsvHelper .hh-card b{font:500 22px/1.15 var(--font-display,serif);display:block;}#hsvHelper .hh-card i{display:inline-block;margin:6px 0 4px;font-style:normal;color:#7A1321;font-weight:600;font-size:13.5px;}#hsvHelper .hh-card p{font-size:14px;line-height:1.5;margin:6px 0 0;}'
    + '#hsvHelper .hh-not{margin:10px 0 0;}#hsvHelper .hh-not .hh-link{font-size:12.5px;}'
    + '@keyframes hhPop{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){#hsvHelper .hh-card{animation:none;}}'
    + '#hsvHelper .hh-dots{display:flex;justify-content:center;align-items:center;gap:6px;margin:2px 0 6px;}#hsvHelper .hh-dots button{width:8px;height:8px;padding:0;border:0;border-radius:50%;background:#D8D2C8;cursor:pointer;}#hsvHelper .hh-dots button.on{background:#7A1321;width:20px;border-radius:6px;}'
    + '#hsvHelper .hh-nav{display:flex;justify-content:space-between;align-items:center;margin:0 0 6px;}#hsvHelper .hh-nav button.hh-arrow{border:1.5px solid #7A1321;background:#fff;color:#7A1321;border-radius:999px;width:38px;height:38px;font-size:17px;line-height:1;cursor:pointer;}#hsvHelper .hh-nav button:disabled{opacity:.3;cursor:default;}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function lbl(){ return 'Not sure where to start?'; }
  var btn = document.createElement('button'); btn.id = 'hsvHelperBtn'; btn.type = 'button'; btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false'); btn.textContent = lbl();
  var box = document.createElement('div'); box.id = 'hsvHelper'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Help me choose');
  document.body.appendChild(box); document.body.appendChild(btn);
  function esc(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
  function head(h, sub){ return '<button type="button" class="hh-x" aria-label="Close">\u00d7</button><h2>' + h + '</h2><p class="hh-sub">' + sub + '</p>'; }
  function show(){
    SHOWP = false;
    var n = NEEDS.filter(function(x){ return SEL[x.k]; }).length;
    box.className = 'hh-bub';
    box.innerHTML = head('What do you need help with?', 'Tap every bubble that sounds like you.')
      + '<div class="hh-bubs">' + NEEDS.map(function(x){ return '<button type="button" class="hh-b" data-k="' + x.k + '" data-c="' + x.c + '" aria-pressed="' + !!SEL[x.k] + '">' + esc(x.t) + '</button>'; }).join('') + '</div>'
      + '<div class="hh-bar"><button type="button" class="hh-show"' + (n ? '' : ' disabled') + '>' + (n ? 'Show me what fits (' + n + ')' : 'Pick a bubble or two') + '</button></div>';
    Array.prototype.forEach.call(box.querySelectorAll('.hh-b'), function(b){ b.addEventListener('click', function(){ var k = b.getAttribute('data-k'); SEL[k] = !SEL[k]; b.setAttribute('aria-pressed', !!SEL[k]); var c = NEEDS.filter(function(x){ return SEL[x.k]; }).length, sb = box.querySelector('.hh-show'); sb.disabled = !c; sb.textContent = c ? 'Show me what fits (' + c + ')' : 'Pick a bubble or two'; }); });
    box.querySelector('.hh-show').addEventListener('click', results);
    wire();
  }
  var PIECES = ['quickcard','guide','workbook','planner'], SHOWP = false;
  function card(k, hiddenCount){
    var r = R[k], soon = isSoon(k);
    return '<div class="hh-card' + (soon ? ' soon' : '') + '"><b>' + esc(r.n) + '</b><i>' + esc(r.p) + (soon ? ' · waitlist only' : '') + '</i><p>' + esc(r.t) + '</p>'
      + (soon ? '<p>I am not accepting new clients right now. Join the waitlist and I will email you first.</p>' : '') + '<p style="margin-top:12px">'
      + (soon
        ? '<a class="hh-go" href="' + hsvWaitlistUrl(r.n) + '">Join the waitlist</a>' + '<a class="hh-go" style="background:#fff;color:#7A1321;border:1px solid #7A1321;" href="' + r.u + '">See details</a>'
        : '<a class="hh-go" href="' + r.u + '">' + (k === 'coloring' ? 'See the coloring books' : 'See details') + '</a>'
          + (r.u2 ? '<a class="hh-go" style="background:#fff;color:#7A1321;border:1px solid #7A1321;" href="' + r.u2[1] + '">' + esc(r.u2[0]) + '</a>' : ''))
      + '</p>' + (k === 'complete' && hiddenCount ? '<p class="hh-not"><button type="button" class="hh-link" data-pieces>Not looking for the bundle? See the pieces one by one</button></p>' : '') + '</div>';
  }
  function results(focus){
    var list = picks(), mine = NEEDS.filter(function(x){ return SEL[x.k]; }), at = 0, hid = 0;
    if (list.indexOf('complete') > -1) {
      list = ['complete'].concat(list.filter(function(k){ return k !== 'complete'; }));
      var pcs = list.filter(function(k){ return PIECES.indexOf(k) > -1; });
      if (pcs.length && !SHOWP) { hid = pcs.length; list = list.filter(function(k){ return PIECES.indexOf(k) < 0; }); }
      else if (pcs.length) { list = ['complete'].concat(pcs, list.filter(function(k){ return k !== 'complete' && PIECES.indexOf(k) < 0; })); }
    }
    box.className = '';
    box.innerHTML = head('Here is what fits you', list.length + (list.length === 1 ? ' thing' : ' things') + '. Swipe through.')
      + '<div class="hh-mine">' + mine.map(function(x){ return '<span>' + esc(x.t) + '</span>'; }).join('') + '</div>'
      + '<div class="hh-rail" tabindex="0">' + list.map(function(k){ return card(k, hid); }).join('') + '</div>'
      + '<div class="hh-nav"><button type="button" class="hh-arrow" data-prev aria-label="Previous">←</button><span class="hh-dots">' + list.map(function(k, i){ return '<button type="button" data-d="' + i + '" aria-label="Pick ' + (i + 1) + '"></button>'; }).join('') + '</span><button type="button" class="hh-arrow" data-next aria-label="Next">→</button></div>'
      + '<button type="button" class="hh-link" data-back>Change my bubbles</button> &nbsp; <button type="button" class="hh-link" data-restart>Start over</button>';
    var rail = box.querySelector('.hh-rail'), cards = rail.children, dots = box.querySelectorAll('.hh-dots button'), pv = box.querySelector('[data-prev]'), nx = box.querySelector('[data-next]');
    function mark(){ var w = cards[0].getBoundingClientRect().width + 12; at = Math.max(0, Math.min(cards.length - 1, Math.round(rail.scrollLeft / w))); Array.prototype.forEach.call(dots, function(d, i){ d.classList.toggle('on', i === at); }); pv.disabled = at === 0; nx.disabled = at === cards.length - 1; }
    function go(i){ i = Math.max(0, Math.min(cards.length - 1, i)); rail.scrollTo({left: cards[i].offsetLeft - rail.offsetLeft - 20, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); }
    rail.addEventListener('scroll', function(){ clearTimeout(rail._t); rail._t = setTimeout(mark, 60); }, {passive:true});
    pv.addEventListener('click', function(){ go(at - 1); }); nx.addEventListener('click', function(){ go(at + 1); });
    Array.prototype.forEach.call(dots, function(d){ d.addEventListener('click', function(){ go(+d.getAttribute('data-d')); }); });
    mark();
    var pb = box.querySelector('[data-pieces]'); if (pb) pb.addEventListener('click', function(){ SHOWP = true; results(1); });
    if (focus) setTimeout(function(){ go(focus); }, 60);
    box.querySelector('[data-back]').addEventListener('click', show);
    box.querySelector('[data-restart]').addEventListener('click', function(){ SEL = {}; show(); });
    box.scrollTop = 0; wire();
  }
  function wire(){ box.querySelector('.hh-x').addEventListener('click', close); }
  function open(){ SEL = {}; show(); box.hidden = false; btn.setAttribute('aria-expanded', 'true'); btn.textContent = 'Close'; }
  function close(){ box.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.textContent = lbl(); }
  btn.addEventListener('click', function(){ if (box.hidden) open(); else close(); });
  /* keep the first screen calm: the button appears once the visitor has scrolled a little */
  function reveal(){ btn.style.display = (window.scrollY > 500 || !box.hidden) ? '' : 'none'; }
  btn.style.display = 'none'; window.addEventListener('scroll', reveal, {passive:true}); reveal();
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !box.hidden) { close(); btn.focus(); } });
})();

/* Card descriptions are cut off after 2 lines. When one is cut off, tapping the text opens the rest (tap again to close).
   There is no label: the ellipsis is the only hint. Safe to call again after cards are drawn. */
window.hsvTapMore = function(root){
  Array.prototype.forEach.call((root || document).querySelectorAll('.vd-desc'), function(p){
    if (p.getAttribute('data-more')) return;
    if (p.scrollHeight <= p.clientHeight + 1) return;
    p.setAttribute('data-more', '1');
    p.classList.add('vd-tap'); p.setAttribute('role', 'button'); p.tabIndex = 0; p.setAttribute('aria-expanded', 'false');
    function t(e){ e.preventDefault(); var open = p.classList.toggle('open'); p.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    p.addEventListener('click', t);
    p.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') t(e); });
  });
};
(function(){
  var tm; function again(){ clearTimeout(tm); tm = setTimeout(function(){ window.hsvTapMore(document); }, 150); }
  window.addEventListener('resize', again);
  window.addEventListener('load', again);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
})();


/* Horizontal shelves: swipe, or use the arrows */
window.hsvRail = function(wrap){
  var track = wrap.querySelector('.rail-track'), prev = wrap.querySelector('.rail-prev'), next = wrap.querySelector('.rail-next');
  function upd(){ prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4; }
  function by(d){ track.scrollBy({ left: d * track.clientWidth * .8, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  prev.addEventListener('click', function(){ by(-1); }); next.addEventListener('click', function(){ by(1); });
  track.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  return { update: upd, reset: function(){ track.scrollTo({ left: 0 }); upd(); } };
};

/* Compare the packages: a pop-up with the side-by-side table, opened by any [data-compare] button (or the #compare link) */
(function(){
  var ROWS = [
    ['Price', '$225', '$400', '$950<small>founding client rate</small>'],
    ['Sessions', '3', '4', '5, all in person'],
    ['Complete outfit builds', '5', '7', '10'],
    ['Personalized shopping list with links', '✓', '✓', '✓'],
    ['Style guide PDF', '✓', '✓', '✓'],
    ['Wardrobe Detox resources', '—', 'Quick Card + Workbook', 'Guide + Quick Card + Workbook + Shopping Planner'],
    ['Full closet audit, in person', '—', '—', '✓'],
    ['Guided shopping trips', 'Add one, $100', 'Add one, $100', '3 included'],
    ['Follow-up check-in call', '—', '—', '✓'],
    ['Free first-time consultation', '✓', '✓', '✓']
  ];
  var box = null, from = null, SOON = !(typeof HSV_SESSIONS_OPEN !== 'undefined' && HSV_SESSIONS_OPEN);
  function build(){
    var d = document.createElement('div'); d.className = 'cmpm'; d.hidden = true; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'cmpT');
    d.innerHTML = '<div class="cmpm-bk" data-cmp-close></div><div class="cmpm-box" tabindex="-1"><button type="button" class="cmpm-x" data-cmp-close aria-label="Close">&times;</button>' +
      '<p class="eyebrow">Private Styling Packages' + (SOON ? ' &middot; Waitlist only' : '') + '</p><h2 class="cmpm-t" id="cmpT">Compare the <em>packages</em></h2><p class="cmpm-sub">' + (SOON ? 'Packages are waitlist only. Here is what you will get at each step, side by side.' : 'What you get at each step, side by side.') + '</p>' +
      '<div class="cmpm-scroll"><div class="cmpm-grid" role="table" aria-label="Package comparison"><div class="cmpm-row cmpm-head" role="row"><span role="columnheader"></span><b role="columnheader">The Unlock</b><b role="columnheader" class="hl">The Vault Edit</b><b role="columnheader">The Full Reveal</b></div>' +
      ROWS.map(function(r){ return '<div class="cmpm-row" role="row"><span class="cmpm-l" role="rowheader">' + r[0] + '</span><span role="cell">' + r[1] + '</span><span class="hl" role="cell">' + r[2] + '</span><span role="cell">' + r[3] + '</span></div>'; }).join('') +
      '</div></div><p class="cmpm-fine">The Full Reveal is the most complete way to work together: a closet audit, three shopping trips with me, 10 complete outfits and a final try-on session, all in one package.</p></div>';
    document.body.appendChild(d); return d;
  }
  function open(src){ if (!box) box = build(); from = src || null; box.hidden = false; document.documentElement.classList.add('cmpm-open'); var b = box.querySelector('.cmpm-box'); b.scrollTop = 0; b.focus(); }
  function close(){ if (!box || box.hidden) return; box.hidden = true; document.documentElement.classList.remove('cmpm-open'); if (from && from.focus) { try { from.focus(); } catch (e) {} } }
  document.addEventListener('click', function(e){
    var t = e.target; if (!t.closest) return;
    var b = t.closest('[data-compare]'); if (b) { e.preventDefault(); open(b); return; }
    if (t.closest('[data-cmp-close]')) close();
  });
  document.addEventListener('keydown', function(e){ if (box && !box.hidden && e.key === 'Escape') close(); });
  if (location.hash === '#compare') window.addEventListener('load', function(){ open(null); });
  window.addEventListener('hashchange', function(){ if (location.hash === '#compare') open(null); });
})();
