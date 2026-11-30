/* ===== Package and service detail pages =====
   Each offer below gets its own page (package-*.html / service-*.html, built by scripts/build_offer_pages.js). Edit the words here and the page updates. */
/* art = the line drawings on the cover picture (see offers-art.js). Add or change them freely. */
var OFFERS = [
  {
    slug: 'the-unlock', sessionCards: [{"kind": "before", "title": "Before we start", "meta": "Your prep", "does": ["Send photos of 10 to 15 pieces you love or want worked into your looks.", "Share your inspo. A Pinterest board is perfect.", "I review your pieces and prepare your basic color and body analysis plus three starter outfit boards."]}, {"n": 1, "title": "The Style ID", "meta": "Up to 1 hour · in person or virtual", "does": ["We go through your color and body styling analysis.", "I present outfits 1 to 3 and explain why each one works for you.", "You mark each look Approved, Revise or Replace.", "We note your shopping gaps, then book Session 2."]}, {"n": 2, "title": "The Review & Build", "meta": "Up to 1 hour · in person or virtual", "does": ["We go over your changes to outfits 1 to 3 and confirm what is approved.", "I show you outfits 4 and 5, with the reasoning and price for each piece.", "You tell me what you love and what to swap."]}, {"n": 3, "title": "The Final Look", "meta": "Up to 1 hour · in person or virtual", "does": ["All 5 outfits get your final approval.", "Your shopping list is finalized and sorted by priority.", "We cover next steps and how to remix each look."], "note": "Full payment is due before this session."}, {"kind": "after", "title": "Your Style Guide", "meta": "1 to 2 weeks after Session 3", "does": ["Your color and body analysis.", "A gallery of your 5 looks: the full outfit, the occasion, why it works, what you own and where to buy the rest.", "A shopping checklist sorted by priority, 3 styling swaps and outfit care tips.", "Delivered as a PDF in your private Style Hub."]}], sessions: [['Session 1','Up to 1 hour · main styling session · in person or virtual'],['Session 2','Up to 1 hour · check-in &amp; adjustments · in person or virtual'],['Session 3','Up to 1 hour · final review &amp; approval · in person or virtual']], bestIf: ['You want fresh outfits from your own closet', 'You would like a targeted shopping list'], tone: 'cream', coverImage: 'images/offers/the-unlock.jpg', art: ['blazer'], kind: 'package', name: 'The Unlock', tag: 'Private Styling Package',
    from: '$225', fromNote: '/ package', meta: '3 sessions + free first-time consultation',
    short: '3 sessions, 5 complete outfit builds',
    headline: 'Find your style identity, <em>unlocked</em>',
    lead: 'Strip it back, find your style identity, and build five complete outfits around you.',
    includes: ['5 complete outfit builds', 'Color & body analysis', 'Personal style profile', 'Personalized shopping list with links', 'Your style guide, delivered 1–2 weeks after your final session'],
    steps: [
      ['Free consultation (first-time clients)', 'Fill out the intake form and book your free 30-minute call on Google Meet or Zoom. No commitment.'],
      ['Three sessions', 'Up to 1 hour each, in person or virtual. We review your analysis and first 3 outfits, then your revised looks plus outfits 4 and 5, then sign off on everything.'],
      ['Your style guide', 'Delivered 1–2 weeks after your final session.']
    ],
    faqs: [
      ['Is it virtual or in person?', 'Either. Virtual sessions use Google Meet or Zoom. In person means we meet face to face and I can work with the pieces you own to build your outfits. A full closet audit and three shopping trips are part of The Full Reveal, and one guided shopping trip can be added to The Unlock or The Vault Edit. Travel is free within 1 hour of Greater Boston or Southern NH, and $25 per in-person session for 1 to 2.5 hours.'],
      ['Do I need a lot of clothes?', 'Not at all. Whether you have a full closet or just a few pieces, I work with what you have and identify exactly what is missing.'],
      ['Can you include pieces I already own?', 'Yes. Before your first outfit session, send photos of 10 to 15 pieces you love or want worked into your outfits. I build with them wherever they fit and tell you what is missing. A full closet audit is part of The Full Reveal, and The Wardrobe Detox is available as a separate in-person service.'],
      ['How long does it take?', 'Your first session sits at least 1 week after you book, sessions are at least 1 week apart, and everything wraps within 60 days of your deposit.'],
      ['How does payment work?', 'You pay a 50% deposit by card when you book, and your card is saved securely with Stripe. The other 50% is charged automatically to that card on the last day of your 60 day window, counted from your deposit date. Skipped or unused sessions do not pause the charge. I email you a reminder 5 days before. You agree to this in your Client Service Agreement and with a checkbox on the booking form.'],
      ['Can I add a shopping trip?', 'Yes, in person only. One Guided Shopping Trip is available as an add-on for $100 (up to 2 hours). Shop retail, thrift or a mix, tied to your shopping list and budget. Travel fees apply. Three shopping trips are included in The Full Reveal.'],
      ['Do I buy the pieces myself?', 'Yes. You get a shopping list with links and you purchase the pieces yourself.']
    ],
    cta: { label: 'Get Started', href: 'book.html' }, ctaNote: 'Every first-time client begins with a free consultation. No commitment.'
  },
  {
    slug: 'the-vault-edit', sessionCards: [{"kind": "before", "title": "Before we start", "meta": "Your prep", "does": ["We send you the Wardrobe Detox Quick Card and Workbook when you book.", "Fill in \"Your Keepers\" before Session 1.", "Optional: send photos of 10 to 15 pieces to work into your looks."]}, {"n": 1, "title": "Deep Dive", "meta": "Up to 2 hours · in person or virtual", "does": ["We go through your color and body analysis and your style goals.", "I present outfits 1 to 3 with the reason behind every piece.", "You mark each look Approved, Revise or Replace.", "We note what is missing for your shopping list."]}, {"n": 2, "title": "The Review", "meta": "Up to 1 hour · in person or virtual", "does": ["We revise outfits 1 to 3 together.", "I preview outfits 4 and 5.", "Your shopping list gets updated."]}, {"n": 3, "title": "The Build", "meta": "Up to 1 hour · in person or virtual", "does": ["We review outfits 4 and 5.", "I introduce outfits 6 and 7.", "We check fit, price and store for the new pieces."]}, {"n": 4, "title": "The Final Look", "meta": "Up to 1 hour · in person or virtual", "does": ["All 7 outfits get your final approval.", "Your final shopping list and next steps."], "note": "Full payment is due before this session."}, {"kind": "after", "title": "Your Style Guide", "meta": "1 to 2 weeks after Session 4", "does": ["Your color and body analysis.", "7 outfit spreads: the complete look, the occasion, the reasoning, what you own and links to the rest.", "A shopping checklist, 3 to 5 remix recipes and a one-page wardrobe action plan.", "The Wardrobe Detox Quick Card is included.", "Delivered as a PDF in your private Style Hub."]}], sessions: [['Session 1','Up to 2 hours · main styling session · in person or virtual'],['Session 2','Up to 1 hour · check-in &amp; adjustments · in person or virtual'],['Session 3','Up to 1 hour · mid review · in person or virtual'],['Session 4','Up to 1 hour · final review &amp; approval · in person or virtual']], bestIf: ['You want a deeper refresh with 7 outfits', 'You want to clear your closet first, with the Quick Card and Workbook', 'You want to build from what you keep'], tone: 'blush', coverImage: 'images/offers/the-vault-edit.jpg', art: ['blazer','trousers'], kind: 'package', name: 'The Vault Edit', tag: 'Private Styling Package · Most Popular',
    from: '$400', fromNote: '/ package', meta: '4 sessions + free first-time consultation',
    short: '4 sessions, 7 complete outfit builds',
    headline: 'Build a wardrobe with <em>purpose</em>',
    lead: 'Seven complete outfit builds, a personalized shopping list, and everything you need to keep your closet working for you.',
    includes: ['7 complete outfit builds', 'The Wardrobe Detox Quick Card (printable, 2-sided)', 'The Wardrobe Detox Workbook (printable)', 'Personalized shopping list with links', 'Your style guide PDF, delivered 1–2 weeks after your final session'],
    steps: [
      ['Free consultation (first-time clients)', 'Fill out the intake form and book your free 30-minute call on Google Meet or Zoom. No commitment.'],
      ['Four sessions', 'In person or virtual. Session 1 is up to 2 hours: your analysis and first 3 outfits. Then up to 1 hour each: revised looks plus new outfits, and a final recap and sign-off.'],
      ['Your style guide', 'Delivered 1–2 weeks after your final session.']
    ],
    faqs: [
      ['Is it virtual or in person?', 'Either. Virtual sessions use Google Meet or Zoom. In person means we meet face to face and I can work with the pieces you own to build your outfits. A full closet audit and three shopping trips are part of The Full Reveal, and one guided shopping trip can be added to The Unlock or The Vault Edit. Travel is free within 1 hour of Greater Boston or Southern NH, and $25 per in-person session for 1 to 2.5 hours.'],
      ['Can you include pieces I already own?', 'Yes. Before your first outfit session, send photos of 10 to 15 pieces you love or want worked into your outfits. I build with them wherever they fit and tell you what is missing. A full closet audit is part of The Full Reveal, and The Wardrobe Detox is available as a separate in-person service.'],
      ['Can I add a shopping trip?', 'Yes, in person only. One Guided Shopping Trip is available as an add-on for $100 (up to 2 hours). Shop retail, thrift or a mix, tied to your shopping list and budget. Travel fees apply. Three shopping trips are included in The Full Reveal.'],
      ['Do I buy the pieces myself?', 'Yes. You get a shopping list with links and you purchase the pieces yourself.'],
      ['How does payment work?', 'You pay a 50% deposit by card when you book, and your card is saved securely with Stripe. The other 50% is charged automatically to that card on the last day of your 60 day window, counted from your deposit date. Skipped or unused sessions do not pause the charge. I email you a reminder 5 days before. You agree to this in your Client Service Agreement and with a checkbox on the booking form.'],
      ['What are the Quick Card and the Workbook?', 'The Quick Card is a printable, two-sided card for decluttering your closet: three zones, a Keep, Sell, Donate check and a selling plan. The Workbook is four printable pages for what comes next: list what you kept, build outfits from your favorites, and decide how to close each gap. Both are included with this package, and I send them when you book so you can finish before Session 1.']
    ],
    cta: { label: 'Get Started', href: 'book.html' }, ctaNote: 'Every first-time client begins with a free consultation. No commitment.'
  },
  {
    slug: 'the-full-reveal', sessionCards: [{"kind": "before", "title": "Before we start", "meta": "Your prep", "does": ["We send you the Wardrobe Detox Guide, Quick Card, Workbook and Shopping Planner when you book.", "Work through them before Session 1 so we hit the ground running.", "Send your inspo and tell me your budget for the shopping trips."]}, {"n": 1, "title": "The Breakdown", "meta": "Up to 2 hours · in person, at your home", "does": ["We start with your wardrobe goals and boundaries.", "Your complete color, body and style analysis.", "A full closet audit, together. You stay in charge of every Keep, Sell and Donate.", "We agree on your first three outfit directions and your shopping priorities.", "We plan your first trip: budget, stores and where we meet."]}, {"n": 2, "title": "Shopping Trip 1", "meta": "Up to 2 to 3 hours · in person", "does": ["We review outfits 1 to 3 and your feedback.", "We visit your prioritized stores, try things on and compare prices.", "You tap Buy or Skip as we go and pay the store yourself.", "We shop for outfits 4 to 7."]}, {"n": 3, "title": "Shopping Trip 2", "meta": "Up to 2 to 3 hours · in person", "does": ["We review outfits 4 to 7 with your feedback.", "We shop the next set of gaps from your list.", "I show you inspiration for outfits 8 to 10."]}, {"n": 4, "title": "Shopping Trip 3", "meta": "Up to 2 to 3 hours · in person", "does": ["We finish your shopping list and fill the last gaps.", "We shop for outfits 8 to 10.", "Your final fit, size and price check."], "note": "Your remaining 50% is charged automatically at the end of your 90 day window, with a reminder 5 days before."}, {"n": 5, "title": "The Reveal", "meta": "Up to 1 hour · in person", "does": ["You try on all 10 final looks, with every piece you bought.", "We check fit, comfort and styling, and mark each look Approved or Adjust.", "Before and after photos and a short video. They stay private unless you say yes in writing.", "We go over your shopping list, your check-in call and your PDF."]}, {"kind": "after", "title": "Your Style Guide", "meta": "1 to 2 weeks after The Reveal", "does": ["Your full color, body and style analysis.", "10 approved outfit spreads with links and swaps.", "A prioritized shopping list, your closet action plan and a remix grid.", "The full Wardrobe Detox Guide and Quick Card.", "Plus a follow-up check-in call, included."]}], sessions: [['Session 1','Up to 2 hours · in person · the breakdown, closet audit, first 3 outfits &amp; planning'],['Sessions 2-4','Up to 2-3 hours each · in-person shopping trips'],['Session 5','Up to 1 hour · in person · The Reveal: trying on every final look together']], bestIf: ['You want a full closet overhaul', 'You want shopping trips together', 'You are able to meet in person (in person only)'], tone: 'wine', coverImage: 'images/offers/the-full-reveal.jpg', art: ['dressBelted','heel','bag'], kind: 'package', name: 'The Full Reveal', tag: 'Private Styling Package · Premium',
    from: '$950', fromNote: '/ package · founding client rate', meta: '5 sessions + free first-time consultation',
    short: '5 sessions, 10 outfits, in-person shopping trips',
    headline: 'The full overhaul, <em>in person</em>',
    lead: 'A closet audit, three real shopping trips together, and ten complete outfit builds, ending in a try-on reveal of every final look.',
    includes: ['10 complete outfit builds', 'Full closet audit, done in person', 'Three in-person shopping trips', 'The whole Wardrobe Detox Series: Guide (11 pages), Quick Card, Workbook and Shopping Planner, plus the phone version. I use it with you in your sessions if you want the help', 'Follow-up check-in call included', 'Your style guide PDF, delivered 1–2 weeks after your final session', 'Before and after photos and short video, part of this package'],
    steps: [
      ['Free consultation (first-time clients)', 'Fill out the intake form and book your free 30-minute call on Google Meet or Zoom. No commitment.'],
      ['Five sessions', 'Session 1 (up to 2 hours): the breakdown, closet audit, your first 3 outfits and planning. Sessions 2 to 4 (up to 2–3 hours each): in-person shopping trips. Session 5 (up to 1 hour): The Reveal, trying on every final look together.'],
      ['Your style guide', 'Delivered 1–2 weeks after your final session.']
    ],
    faqs: [
      ['Who pays for the clothes?', 'You do. You pay each retailer directly at checkout. I never charge or hold payment on your behalf.'],
      ['Why are photos and video required?', 'Before and after photos and short video document your progress and help build your style guide. Using them for marketing is always optional and separate.'],
      ['Is it in person?', 'Yes, every session is in person: the closet audit, the shopping trips and The Reveal. Travel is free within 1 hour of Greater Boston or Southern NH, and $25 per in-person session for 1 to 2.5 hours.'],
      ['How long does it take?', 'Your first session sits at least 1 week after you book, sessions are at least 1 week apart, and everything wraps within 90 days of your deposit.'],
      ['How does payment work?', 'You pay a 50% deposit by card when you book, and your card is saved securely with Stripe. The other 50% is charged automatically to that card on the last day of your 90 day window, counted from your deposit date. Skipped or unused sessions do not pause the charge. I email you a reminder 5 days before. You agree to this in your Client Service Agreement and with a checkbox on the booking form.']
    ],
    cta: { label: 'Get Started', href: 'book.html' }, ctaNote: 'Every first-time client begins with a free consultation. No commitment.'
  },
  {
    slug: 'occasion-edit', tone: 'sand', coverImage: 'images/offers/occasion-edit.jpg', art: ['dressBelted'], kind: 'service', name: 'Occasion Edit', tag: 'À La Carte Service', formKey: 'occasion',
    from: '$55', fromNote: 'starting at', meta: 'Delivered by email as a PDF',
    short: 'Outfits for the moments that matter',
    headline: 'One event, <em>every detail</em> handled',
    lead: "Tell me what it's for and walk in knowing exactly what to wear.",
    tiers: [
      ['Quick Fit', '$55', '1 outfit · 3-5 day turnaround', 'One occasion, one look, fast.'],
      ['Standard', '$160', '4 outfits · 2 week lead time', 'One occasion, fully covered.'],
      ['Max', '$260', '7 outfits · 2 week lead time', 'Juggling more than one occasion at once, such as a trip or a few events back to back.']
    ],
    includes: ['Complete outfits built for your occasion, size and budget', 'A shopping list with links to every piece', 'Delivered by email as a finished PDF'],
    steps: [
      ['Choose your tier', 'Pick the number of outfits you need.'],
      ['Fill out the form and pay', 'Tell me about the occasion, your sizes and your inspiration. Full payment is due before work begins.'],
      ['Receive your PDF', 'Your outfits arrive by email within the lead time for your tier.']
    ],
    faqs: [
      ['Do I need a consultation or a package?', 'No. Services book directly, for new and returning clients.'],
      ['Can it cover more than one occasion?', 'Yes. Tell me everything coming up on the form. The Max tier is built for it.'],
      ['Do I buy the pieces myself?', 'Yes, from the links I send. I never purchase on your behalf.']
    ]
  },
  {
    slug: 'the-ensemble', tone: 'mist', coverImage: 'images/offers/the-ensemble.jpg', art: ['wrap','coat'], kind: 'service', name: 'The Ensemble', tag: 'À La Carte Service', formKey: 'ensemble',
    from: '$95', fromNote: 'per person, starting at', meta: 'Delivered by email as a PDF',
    short: 'Getting dressed together, without the group-chat chaos',
    headline: 'Getting dressed together, <em>without the chaos</em>',
    lead: 'Everyone gets their own fit, pulled around one shared vibe.',
    tiers: [
      ['Per Person', '$110', 'per person · 2 week lead time', 'A trip, a shoot, a group event: everyone styled individually.'],
      ['3+ People', '$95', 'per person · 2 week lead time', 'Group rate for 3 or more.']
    ],
    includes: ['A look for each person, built around one shared vibe', 'A shopping list with links to every piece', 'Delivered by email as a finished PDF'],
    steps: [
      ['Tell me about your group', 'Fill out the form with the occasion and each person’s sizes and preferences.'],
      ['Pay once', 'One person books and pays for the whole group, before work begins.'],
      ['Receive your PDF', 'Everyone’s looks arrive by email within 2 weeks.']
    ],
    faqs: [
      ['How many people can I include?', 'The form takes up to 8 people.'],
      ['Do we need a consultation?', 'No. The Ensemble books directly.'],
      ['Do we buy the pieces ourselves?', 'Yes, from the links I send. I never purchase on your behalf.']
    ]
  },
  {
    slug: 'the-mini-collection', tone: 'sage', coverImage: 'images/offers/the-mini-collection.jpg', art: ['topV','trousers','bag'], kind: 'service', name: 'The Mini Collection', tag: 'À La Carte Service', formKey: 'mini',
    from: '$240', fromNote: 'starting at', meta: 'Delivered by email as a PDF',
    short: 'A handful of pieces that do the work of a full closet',
    headline: 'A handful of pieces, <em>a full closet</em>',
    lead: "Everything mixes, nothing's wasted.",
    tiers: [
      ['Standard', '$240', '6-8 pieces · 3 week lead time', 'A tight, mix-and-match collection, fully sourced and built around you. Every piece new.'],
      ['Max', '$380', '10-12 pieces · 4 week lead time', 'A more complete collection with more combinations. Every piece newly sourced for you.']
    ],
    includes: ['Every piece newly sourced for you and built to mix and match', 'A shopping list with links to every piece', 'Delivered by email as a finished PDF'],
    steps: [
      ['Choose your tier', 'Pick the number of pieces.'],
      ['Fill out the form and pay', 'Tell me where you will wear it, your colors, sizes and budget. Full payment is due before work begins.'],
      ['Receive your PDF', 'Your collection arrives by email within the lead time for your tier.']
    ],
    faqs: [
      ['Does it use clothes I already own?', 'No. Every piece is new. To work with your existing closet, see The Wardrobe Detox or a Private Styling Package.'],
      ['Do I need a consultation or a package?', 'No. Services book directly.'],
      ['Do I buy the pieces myself?', 'Yes, from the links I send. I never purchase on your behalf.']
    ]
  },
  {
    slug: 'the-wardrobe-detox', tone: 'stone', coverImage: 'images/offers/the-wardrobe-detox.jpg', art: ['dress','coat','trousers'], kind: 'service', name: 'The Wardrobe Detox', tag: 'À La Carte Service · In Person', formKey: 'detox',
    from: '$225', fromNote: 'starting at', meta: 'In person · book 1 week ahead',
    short: 'A full declutter and reorganize, done in one sitting',
    headline: "Let's see what you're <em>working with</em>",
    lead: 'A full declutter and reorganize of your closet, done in person in one sitting.',
    tiers: [
      ['Half Day', '$225', 'up to 3 hours · in person · book 1 week ahead', 'A focused closet, done in one visit.'],
      ['Full Day', '$450', 'up to 6 hours · in person · book 1 week ahead', 'A bigger closet or a full wardrobe overhaul.']
    ],
    includes: ['A full declutter and reorganize of your closet', 'Done in person, in one sitting', 'Booked directly: no consultation or package needed'],
    steps: [
      ['Choose your day', 'Half day or full day.'],
      ['Fill out the form and pay', 'Tell me about your closet and pick three dates at least 1 week out. Full payment is due before the visit.'],
      ['We detox your closet', 'I come to you and we work through it together.']
    ],
    faqs: [
      ['Where is it available?', 'In person, free of travel fees within 1 hour of Greater Boston or Southern NH. A $25 travel fee applies for 1 to 2.5 hours. Farther than that, email me first.'],
      ['Is this the same as The Wardrobe Detox Series?', 'No. The service is in person with me. The Wardrobe Detox Series (the Guide, Quick Card, Workbook and Shopping Planner) is the do-it-yourself version. The Full Reveal includes the Guide, Quick Card, Workbook and Shopping Planner, and The Vault Edit includes the Quick Card and the Workbook.'],
      ['How far ahead should I book?', 'At least 1 week ahead.']
    ]
  }
];


/* Page address for an offer: package-unlock.html, service-occasion-edit.html ... */
function offerUrl(o){ return (o.kind === 'package' ? 'package-' : 'service-') + o.slug.replace(/^the-/, '') + '.html'; }

/* The same card on the Packages, Services and Shop pages */
var OFFER_TAG_NOTE = { 'the-unlock':'Starter', 'the-vault-edit':'Most Popular', 'the-full-reveal':'Premium' };
/* Session by Session: one card at a time with Back / Next, so it never turns into a long scroll */
function sessionStepper(cards){
  function li(t){ return '<li>' + t + '</li>'; }
  return '<div class="ss" data-ss><div class="ss-stack">' + cards.map(function(c, i){
    var mark = c.n ? '<span class="ss-n">' + c.n + '</span>' : '<span class="ss-n ss-ico" aria-hidden="true">' + (c.kind === 'after' ? '\u2713' : '\u2726') + '</span>';
    return '<div class="ss-card' + (c.kind ? ' ss-' + c.kind : '') + (i ? '' : ' on') + '" data-i="' + i + '"' + (i ? ' aria-hidden="true"' : '') + '><div class="ss-top">' + mark + '<div><p class="ss-meta">' + c.meta + '</p><h3 class="ss-t">' + (c.n ? (c.label || 'Session') + ' ' + c.n + ': ' : '') + c.title + '</h3></div></div><ul class="ss-list">' + c.does.map(li).join('') + '</ul>' + (c.note ? '<p class="ss-note">' + c.note + '</p>' : '') + '</div>';
  }).join('') + '</div><div class="ss-nav"><button type="button" class="ss-btn" data-ss-prev aria-label="Previous step">\u2190 Back</button><span class="ss-dots" role="group" aria-label="Steps">' + cards.map(function(c, i){ return '<button type="button" class="ss-dot' + (i ? '' : ' on') + '" data-ss-go="' + i + '" aria-label="Step ' + (i + 1) + ' of ' + cards.length + '"></button>'; }).join('') + '</span><button type="button" class="ss-btn ss-next" data-ss-next aria-label="Next step">Next \u2192</button></div></div>';
}
function initSteppers(root){
  Array.prototype.forEach.call(root.querySelectorAll('[data-ss]'), function(el){
    var cards = el.querySelectorAll('.ss-card'), dots = el.querySelectorAll('.ss-dot'), prev = el.querySelector('[data-ss-prev]'), next = el.querySelector('[data-ss-next]'), at = 0, x0 = null;
    function go(n){ at = Math.max(0, Math.min(cards.length - 1, n)); Array.prototype.forEach.call(cards, function(c, i){ c.classList.toggle('on', i === at); c.setAttribute('aria-hidden', i === at ? 'false' : 'true'); }); Array.prototype.forEach.call(dots, function(d, i){ d.classList.toggle('on', i === at); }); prev.disabled = at === 0; next.disabled = at === cards.length - 1; }
    prev.addEventListener('click', function(){ go(at - 1); }); next.addEventListener('click', function(){ go(at + 1); });
    Array.prototype.forEach.call(dots, function(d){ d.addEventListener('click', function(){ go(+d.getAttribute('data-ss-go')); }); });
    el.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
    el.addEventListener('touchend', function(e){ if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(at + (dx < 0 ? 1 : -1)); x0 = null; });
    go(0);
  });
}

/* While styling sessions are closed (HSV_SESSIONS_OPEN in site.js), packages and The Wardrobe Detox service show "waitlist only" and a waitlist button */
function offerClosed(o){ return typeof HSV_SESSIONS_OPEN !== 'undefined' && !HSV_SESSIONS_OPEN && (o.kind === 'package' || o.slug === 'the-wardrobe-detox'); }
function offerWaitlistBtn(o, cls){ return '<a class="btn ' + (cls || 'btn-secondary') + ' vd-buy" href="' + hsvWaitlistUrl(o.name) + '">Join the Waitlist</a>'; }
/* "Best if" drop box: the short bold label opens a few easy bullets (packages only) */
function bestBox(o){
  if (!o.bestIf || !o.bestIf.length) return '';
  return '<details class="best-box"><summary><b>Best if</b><span class="best-plus" aria-hidden="true"></span></summary><ul>' + o.bestIf.map(function(t){ return '<li>' + t + '</li>'; }).join('') + '</ul></details>';
}
function offerCard(o){
  function plain(t){ return String(t).replace(/<[^>]*>/g, ''); }
  var url = offerUrl(o), pkg = o.kind === 'package';
  var cover = '<div class="vd-cover has-img"><img src="' + o.coverImage + '" alt="' + plain(o.name) + ' cover" loading="lazy"></div>';
  var best = bestBox(o);
  return '<div class="vd-card tone-' + (o.tone || 'cream') + (offerClosed(o) ? ' is-soon' : '') + '"><a class="vd-media" href="' + url + '" aria-label="Details: ' + plain(o.name) + '">' + cover + '</a><div class="vd-body">' +
    '<div class="vd-toprow"><p class="vd-eyebrow">' + (pkg ? (OFFER_TAG_NOTE[o.slug] || 'Private Styling Package') : o.tag) + '</p><a class="vd-peek" href="' + url + '">See more <i aria-hidden="true">\u2192</i></a></div>' +
    '<p class="kind-badge' + (pkg ? '' : ' svc') + '">' + (offerClosed(o) ? 'Waitlist only' : (pkg ? 'Package \u00b7 several sessions' : 'Service \u00b7 one-time')) + '</p><h3 class="card-title" role="heading" aria-level="2">' + o.name + '</h3>' + (pkg ? best : '<p class="vd-desc">' + o.short + '</p>') +
    '<p class="vd-prices"><span class="price">' + (pkg ? o.from + ' <small>/ package</small>' : 'From ' + o.from + (o.fromNote.indexOf('per person') > -1 ? ' <small>per person</small>' : '')) + '</span></p>' +
    (pkg ? '<p class="vd-desc">' + (typeof HSV_SESSIONS_OPEN !== 'undefined' && HSV_SESSIONS_OPEN ? 'Free first-time consultation included' : 'Waitlist only') + '</p>' : '') +
    '<div class="vd-actions">' + (offerClosed(o) ? offerWaitlistBtn(o, o.slug === 'the-vault-edit' ? 'btn-primary' : 'btn-secondary') : pkg
      ? '<a class="btn ' + (o.slug === 'the-vault-edit' ? 'btn-primary' : 'btn-secondary') + ' vd-buy" href="book.html" data-consult="choose">Book ' + o.name + '</a>'
      : '<a class="btn btn-primary vd-buy book-btn" href="mailto:hello@herstylevault.com?subject=Book%20' + encodeURIComponent(o.name) + '" data-service="' + o.name + '" data-form="' + o.formKey + '">Book ' + o.name + '</a>') +
    '</div></div></div>';
}


/* "Tap to flip" cards: a question on the front, the answer on the back */
function flipCards(items){
  return '<div class="flips">' + items.map(function(f){
    return '<button type="button" class="flip" aria-pressed="false"><span class="flip-in"><span class="flip-q"><b>' + f[0] + '</b><i aria-hidden="true">+</i></span><span class="flip-a">' + f[1] + '</span></span></button>';
  }).join('') + '</div>';
}
function initFlips(root){
  Array.prototype.forEach.call(root.querySelectorAll('.flip'), function(b){ b.addEventListener('click', function(){ var on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); });
}

/* While I am not accepting new clients, the package copy points to the waitlist instead of sounding bookable */
(function(){
  if (typeof HSV_SESSIONS_OPEN !== 'undefined' && HSV_SESSIONS_OPEN) return;
  function fix(t){ return typeof t === 'string' ? t.replace(' + free first-time consultation', '').replace('Fill out the intake form and book your free 30-minute call', 'When I reopen for new clients, fill out the intake form and book your free 30-minute call') : t; }
  function walk(x){ if (Array.isArray(x)) { for (var i = 0; i < x.length; i++) { if (typeof x[i] === 'string') x[i] = fix(x[i]); else walk(x[i]); } } else if (x && typeof x === 'object') { Object.keys(x).forEach(function(k){ if (typeof x[k] === 'string') x[k] = fix(x[k]); else walk(x[k]); }); } }
  if (typeof OFFERS !== 'undefined') OFFERS.filter(function(o){ return o.kind === 'package'; }).forEach(walk);
})();
