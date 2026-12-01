/* ===== Vault Digitals catalog =====
   To add a digital: add one object to DIGITALS. The Vault Digitals shop grid and each
   product page (digital-your-slug.html) build themselves from this list. No HTML edits.

   Fields
     slug         unique, lowercase, hyphens (becomes digital-slug.html)        REQUIRED
     name         product title                                                  REQUIRED
     category     'reports' | 'guides' | 'windown'  (drives filter tabs, eyebrow, cover tone)
     status       'live' (default) | 'coming-soon' (card shows a badge, no link, no buy button)
                  | 'hidden' (kept in this file but not shown anywhere)
     cardCover    optional cover image used on the shop cards only (the details page keeps each option's own cover)
     eyebrow      optional small label above the title instead of the category (e.g. 'Wardrobe Detox Series')
     coverImage   optional 4:5 image path. Without it, a styled editorial cover is generated.
     coverTone    optional 'stone' (Cool Stone) | 'noir' (Bordeaux Noir). Default: reports=stone, guides=noir
     coverSub     optional small line printed on the generated cover
     price, priceNote, short (keep to ~2 lines), headline (may use <em>), lead
     soonNote, soonCta  optional, for status 'coming-soon': a line shown instead of the price, and a {label, href} button (e.g. mailto)
     pick         true = the page opens with no option chosen (shows a "choose one" state). chooseOnPage: the shop card's chooser links to the page with that option picked.
     options[]    optional tiers on one product page (tiers on one page). Each can override: label, badge, price, priceNote, soonNote, includes, cta,
                  and its own cover: coverName, coverSub, coverTone, coverImage. The cover changes when the visitor picks an option.
     chooseTitle, chooseSub   optional heading and line for the Buy Now pop-up ("Which one from the series?"). Any product with options gets the pop-up:
                  a tab per option, a mini flip-through of its pages, price, Buy and More details. A new edition or version is just another option.
     seriesBlock  optional section under the hero that lays the options out as cards: {eyebrow, title, intro, steps:[{opt:'option key', name, text}], numbered:false for
                  "pick one" sets, note:{title, text, cta:{label, href}}}. Used by the Wardrobe Detox Series and the Style Reports; reuse it for the coloring book collection.
     includes[]   What's Inside bullets
     steps[]      How It Works: [title, text] pairs (2 to 4 work best)
     trust[]      Why It's Different: [title, text] pairs;  trustTitle optional heading (may use <em>)
     faqs[]       [question, answer] pairs
     previews[]   optional Sneak Peek pages, portrait ~4:5: {src, alt, locked}. Shown after the cover in the flipper.
     cta          {label, href}      meta  'Instant delivery · One-time payment' (split on ' · ')
   Anything optional can be left out and its section simply won't render. */
/* The three style reports read their prices, names and links from tiers.js (load it before this file). */
function HSV_TIERS_T(k){ return (typeof HSV_TIERS !== 'undefined') ? HSV_TIERS.get(k) : { blurb: '' }; }
function HSV_TIERS_LIVE(k){ return (typeof HSV_TIERS !== 'undefined') ? HSV_TIERS.live(k) : false; }
function HSV_TIERS_MONEY(k){ return (typeof HSV_TIERS !== 'undefined') ? HSV_TIERS.money(k) : ''; }
var DIGITALS = [
  {
    slug: 'signature-style-report',
    chooseTitle: 'Which report is right for you?', chooseSub: 'Flip through a sample of each one, then start your report.',
    seriesBlock: {
      numbered: false,
      eyebrow: 'Three reports',
      title: 'One for <em>every need</em>',
      intro: 'All three start with your color season and a palette arranged around your face. The bigger ones add your body shape, a closet plan and your style persona.',
      steps: [
        { opt: 'starter', name: 'Starter', text: HSV_TIERS_T('starter').blurb },
        { opt: 'blueprint', name: 'Blueprint', text: HSV_TIERS_T('blueprint').blurb },
        { opt: 'signature', name: 'Signature', text: HSV_TIERS_T('signature').blurb }
      ],
      note: { title: 'Hands-on help? Waitlist only.', text: 'These reports are self-serve, made for you to use on your own. I am not accepting new clients right now. Join the waitlist.' }
    },
    seoName: 'Personal Style Report', seoTitle: 'Personal Style Reports: Color, Body Shape & Style | HerStyleVault', seoDesc: 'Choose your personal style report: a 10-page color report ({$starter}), a 15-page color and body shape report with a closet plan ({$blueprint}), or the full 21-page Signature Style Report ({$signature}). Your color season, palette, outfit formulas and live shop links, built from your answers.',
    name: 'Personal Style Reports',
    eyebrow: 'Style Reports',
    category: 'reports', status: 'live',
    pick: true, /* the page opens with no report chosen. Picking one swaps in that report's cover, sample pages, price and details. */
    coverName: 'Your Style Report', coverSub: 'Choose yours below',
    coverImage: 'images/digitals/report-cover-choose.jpg', /* the three covers together, shown before a report is picked */
    cardCover: 'images/digitals/report-cover-choose.jpg',
    buyLabel: 'Choose Your Report',
    chooseOnPage: true, /* the shop card's "which one?" list opens the details page with that report picked, instead of going straight to checkout */
    short: "A personal style report built from your answers: your color season on a wheel around your face, and, in the bigger ones, your body shape, outfit formulas and live shop links. Choose from three.",
    headline: 'Your style report, <em>built around you</em>',
    lead: "Pick the report that fits what you need. All three start with your color season and a palette arranged around your face. The bigger ones add your body shape, a closet plan and your style persona. Choose one below to see what is inside, the sample pages and the price.",
    faqs: [
      ['Which report should I choose?', 'The Starter (10 pages, 12 questions) is color only: your season, palette, shades to avoid, hair, makeup and nail tones, and outfit formulas. The Blueprint (15 pages, 20 questions) adds your body shape, what to wear for it, a starter capsule and a closet audit. The Signature (21 pages, 26 questions) is everything, with your style persona, fabrics and patterns, outfit recipes and a shopping and fit guide.'],
      ['Is this the same as booking a session?', 'No. These are self-serve digital reports for anyone, anywhere. I am not accepting new styling clients right now, but you can join the waitlist.'],
      ['How do I get my report?', 'It opens on screen as soon as it is ready, and one tap sends the PDF to the email you checked out with.']
    ],
    options: [
      {
        key: 'starter', peek: ["Your color season and palette", "Hair, makeup and nail shades", "Outfit formulas by occasion"], label: 'Starter', badge: '10 pages', blurb: HSV_TIERS_T('starter').blurb,
        name: 'Starter Style Report', seoName: 'Starter Style Report',
        status: HSV_TIERS_LIVE('starter') ? '' : 'coming-soon', soonNote: 'Opens very soon.',
        coverImage: 'images/digitals/report-cover-starter.jpg',
        price: HSV_TIERS_MONEY('starter'), priceNote: 'one-time',
        headline: 'Your <em>colors</em>, and outfit ideas to start with',
        lead: "A 10-page color report built from 12 quick questions and an optional photo. You get your color season and a palette arranged around your face, the shades to avoid, how to wear your colors, hair, makeup and nail tones, and outfit formulas for the occasions you choose. It is the report that is included with The Unlock package.",
        previews: [
          {src:'images/digitals/preview-starter-1-c.jpg', alt:'Sample report page: your palette of power neutrals, signature colors and accents, with your metal tone'},
          {src:'images/digitals/preview-starter-2-c.jpg', alt:'Sample report page: your color type, your coloring at a glance, and your face at the center of a color wheel built from your palette'},
          {src:'images/digitals/preview-starter-3-c.jpg', alt:'Sample report page: your palette tuned across ten skin shades, with your own shade marked'},
          {src:'images/digitals/preview-starter-4-locked-c.jpg', alt:'Blurred report page: hair, makeup and nail shades for your coloring', locked:true},
          {src:'images/digitals/preview-starter-5-locked-c.jpg', alt:'Blurred report page: outfit formulas for the occasions you choose', locked:true}
        ],
        includes: [
          'Your color season, picked from 12 seasons, and why it is yours',
          'Your palette: 4 power neutrals, 6 signature colors, your metal tone and accent colors, shown on a color wheel with your photo at the center',
          'Your palette tuned across the skin-shade range, with your shade marked',
          'How to put your colors to work: the 60-30-10 rule, color stories to wear and where each color goes',
          'Hair, makeup and nail shades for your coloring',
          'The colors to avoid, shown as swatches, plus your accessory colors',
          'Outfit formulas in your colors for the occasions you choose',
          'A table of contents with tap-to-jump page links',
          'This is the report that is included in The Unlock package',
          'A {$starter} credit for future styling packages. Join the waitlist.'
        ],
        steps: [
          ['Answer 12 Questions', 'About your natural coloring, with visual examples for the trickier ones, plus where you want your outfits to work. Plan on about five minutes.'],
          ['Add a Photo', "Optional. Your photo sits in the center of your color wheel and helps us read your coloring. Skip it if you'd rather not, and a monogram takes its place."],
          ['Get Your Report', 'Built from your answers in under a minute, then yours to read on screen. One tap emails you the PDF.']
        ],
        faqs: [
          ['What is in the Starter Style Report?', 'Ten pages, all about color: your season, your palette on a wheel, your palette across skin shades, how to wear your colors, hair, makeup and nail shades, the colors to avoid, and outfit formulas in your colors. It does not cover body shape.'],
          ['How long does it take?', 'About five minutes for 12 questions. Your report is built right after.'],
          ['Do I need to upload a photo?', "No, it's optional. It sharpens the read on your color, but the report works from your answers alone."],
          ['Is this included with a package?', 'Yes. The Starter Style Report is the report that comes with The Unlock package. If you book The Unlock, you receive it as part of it, and your {$starter} is credited toward your package if you booked within 12 months.'],
          ['What if I want body shape too?', 'Choose the Blueprint or the Signature report. They add your body shape and what to wear for it.'],
          ['What does it cost?', '{$starter}, one-time. No subscription, no hidden extras. I am not accepting new clients right now. Join the waitlist and I will explain how your {$starter} credit works when booking opens.']
        ],
        finePrint: 'Personalized recommendations based on your answers and optional photo, not an in-person color analysis.',
        cta: { label: 'Start Your Analysis', href: 'color-style-analysis.html?tier=starter' },
        meta: 'Instant results · One-time payment · No account needed'
      },
      {
        key: 'blueprint', peek: ["Your color season and palette", "Body shape and fit notes", "12-piece starter capsule"], label: 'Blueprint', badge: '15 pages', blurb: HSV_TIERS_T('blueprint').blurb,
        name: 'Blueprint Style Report', seoName: 'Blueprint Style Report',
        status: HSV_TIERS_LIVE('blueprint') ? '' : 'coming-soon', soonNote: 'Opens very soon.',
        coverImage: 'images/digitals/report-cover-blueprint.jpg',
        price: HSV_TIERS_MONEY('blueprint'), priceNote: 'one-time',
        headline: 'Your <em>colors</em>, your <em>shape</em> and a plan for your closet',
        lead: "A 15-page report built from 20 quick questions and an optional photo. You get your color season and palette, your body shape and what to wear for it, outfit formulas, a 12-piece starter capsule with shop links, and a closet audit checklist so you know what to keep, tailor and replace. It is the report that is included with The Vault Edit package.",
        previews: [
          {src:'images/digitals/preview-blueprint-1-c.jpg', alt:'Sample report page: your color type, your coloring at a glance, and your face at the center of a color wheel built from your palette'},
          {src:'images/digitals/preview-blueprint-2-c.jpg', alt:'Sample report page: your palette tuned across ten skin shades, with your own shade marked'},
          {src:'images/digitals/preview-blueprint-3-c.jpg', alt:'Sample report page: your body shape, why it fits you and your styling goal'},
          {src:'images/digitals/preview-blueprint-4-c.jpg', alt:'Sample report page: dress your shape, with tops, bottoms and dresses picked for your shape'},
          {src:'images/digitals/preview-blueprint-5-locked-c.jpg', alt:'Blurred report page: outfit formulas for the occasions you chose', locked:true},
          {src:'images/digitals/preview-blueprint-6-locked-c.jpg', alt:'Blurred report page: your starter capsule of 12 pieces with shop links', locked:true},
          {src:'images/digitals/preview-blueprint-7-locked-c.jpg', alt:'Blurred report page: your closet audit checklist', locked:true}
        ],
        includes: [
          'Your color season, picked from 12 seasons, and why it is yours',
          'Your palette: 4 power neutrals, 6 signature colors, your metal tone and accent colors, shown on a color wheel with your photo at the center',
          'Your palette tuned across the skin-shade range, with your shade marked',
          'How to put your colors to work: the 60-30-10 rule, color stories to wear and where each color goes',
          'Hair, makeup and nail shades for your coloring',
          'The colors to avoid, shown as swatches',
          'Your body shape, picked from 5 shapes, with your styling goal',
          'Dress Your Shape: tops, bottoms and dresses for your shape, with fit notes for your height and proportions',
          'Silhouettes and shopping, plus a fabric guide, with live store links matched to your price range',
          'Outfit formulas for the occasions you choose',
          'A starter capsule wardrobe: 12 pieces to buy first, in your colors, with shop links',
          'A closet audit checklist: what to keep, tailor and replace',
          'A table of contents with tap-to-jump page links',
          'This is the report that is included in The Vault Edit package',
          'A {$blueprint} credit for future styling packages. Join the waitlist.'
        ],
        steps: [
          ['Answer 20 Questions', 'About your natural coloring and your body, with visual examples for the trickier ones, plus where you want your outfits to work. Plan on about eight minutes.'],
          ['Add a Photo', "Optional. Your photo sits in the center of your color wheel and helps us read your coloring. Skip it if you'd rather not, and a monogram takes its place."],
          ['Get Your Report', 'Built from your answers in under a minute, then yours to read on screen. One tap emails you the PDF.']
        ],
        faqs: [
          ['What is in the Blueprint Style Report?', 'Fifteen pages: your color season and palette, your body shape and what to wear for it, silhouettes and shopping, outfit formulas, a 12-piece starter capsule and a closet audit checklist.'],
          ['How long does it take?', 'About eight minutes for 20 questions. Your report is built right after.'],
          ['Do I need to upload a photo?', "No, it's optional. It sharpens the read on your color and shape, but the report works from your answers alone."],
          ['Is this included with a package?', 'Yes. The Blueprint Style Report is the report that comes with The Vault Edit package. If you book The Vault Edit, you receive it as part of it, and your {$blueprint} is credited toward your package if you booked within 12 months.'],
          ['What is the difference from the Signature report?', 'The Signature report adds your style persona, fabrics and patterns, six outfit recipes, a shopping and fit guide and a Bring-to-your-session page, and asks a few optional questions about your life.'],
          ['What does it cost?', '{$blueprint}, one-time. No subscription, no hidden extras. I am not accepting new clients right now. Join the waitlist and I will explain how your {$blueprint} credit works when booking opens.']
        ],
        finePrint: 'Personalized recommendations based on your answers and optional photo, not an in-person color analysis.',
        cta: { label: 'Start Your Analysis', href: 'color-style-analysis.html?tier=blueprint' },
        meta: 'Instant results · One-time payment · No account needed'
      },
      {
        key: 'signature', peek: ["Colors, body shape, persona", "6 outfit recipes + capsule", "Shopping links for your budget"], label: 'Signature', badge: '21 pages', blurb: HSV_TIERS_T('signature').blurb,
        name: 'Signature Style Report', seoName: 'Signature Style Report',
        status: HSV_TIERS_LIVE('signature') ? '' : 'coming-soon', soonNote: 'Opens very soon.',
        coverImage: 'images/digitals/report-cover.jpg',
        price: HSV_TIERS_MONEY('signature'), priceNote: 'one-time',
        headline: 'Your <em>colors</em>, your <em>shape</em> and exactly what to wear, all in one detailed report',
        lead: "A 21-page personal style report built from your answers and your photo, using the same method I use with real clients. You get your color season and a palette arranged around your face, your body shape and what to wear for it, your style persona, outfit formulas, a 12-piece starter capsule with live shop links, six complete outfit recipes, fabrics and patterns picked for you, and a closet audit. It is the report that is included with The Full Reveal package.",
        previews: [
          {src:'images/digitals/preview-signature-1-c.jpg', alt:'Sample report page: your style at a glance, with your color season, body shape and style persona'},
          {src:'images/digitals/preview-signature-2-c.jpg', alt:'Sample report page: your style persona, 3-piece formula and full color palette'},
          {src:'images/digitals/preview-signature-3-c.jpg', alt:'Sample report page: your color type, your coloring at a glance, and your face at the center of a color wheel built from your palette'},
          {src:'images/digitals/preview-signature-4-c.jpg', alt:'Sample report page: your palette tuned across ten skin shades, with your own shade marked'},
          {src:'images/digitals/preview-signature-5-c.jpg', alt:'Sample report page: put your colors to work, with the 60-30-10 rule and color stories'},
          {src:'images/digitals/preview-signature-6-c.jpg', alt:'Sample report page: hair, makeup and nail shades for your coloring'},
          {src:'images/digitals/preview-signature-7-c.jpg', alt:'Sample report page: your body shape, why it fits you and your styling goal'},
          {src:'images/digitals/preview-signature-8-c.jpg', alt:'Sample report page: dress your shape, with tops, bottoms and dresses picked for your shape'},
          {src:'images/digitals/preview-signature-9-c.jpg', alt:'Sample report page: patterns you can wear, picked from your colors and your style'},
          {src:'images/digitals/preview-signature-10-locked-c.jpg', alt:'Blurred report page: your starter capsule of 12 pieces with shop links', locked:true},
          {src:'images/digitals/preview-signature-11-locked-c.jpg', alt:'Blurred report page: six complete outfit recipes', locked:true},
          {src:'images/digitals/preview-signature-12-locked-c.jpg', alt:'Blurred report page: your closet audit checklist', locked:true}
        ], /* sneak peek pages (portrait, sample client). Slide 1 is always the cover. */
        includes: [
          'Your color season, picked from 12 seasons, and why it is yours',
          'Your palette: 4 power neutrals, 6 signature colors, your metal tone and accent colors, shown on a color wheel with your photo at the center',
          'Your palette tuned across the skin-shade range, with your shade marked',
          'How to put your colors to work: the 60-30-10 rule, color stories to wear and where each color goes',
          'Outfit searches on Pinterest in your colors',
          'Hair, makeup and nail shades for your coloring',
          'The colors to avoid, shown as swatches',
          'Your body shape, picked from 5 shapes, with your styling goal',
          'Dress Your Shape: tops, bottoms and dresses for your shape, with fit notes for your height and proportions',
          'Your style persona, with a 3-piece signature formula and a rule you are allowed to break',
          'Outfit formulas for the occasions you chose',
          'A one-page style cheat sheet you can screenshot',
          'A starter capsule wardrobe: 12 pieces to buy first, in your colors, with shop links',
          'Six complete outfit recipes for the occasions you chose',
          'A shopping and fit guide, plus a closet audit checklist',
          'A Bring-to-your-session page with your style snapshot',
          'Fabrics and patterns picked from your answers, plus an accessory styling guide',
          'Live store links for your colors and cuts, matched to your price range',
          'A table of contents with tap-to-jump page links',
          'This is the same report that is included in The Full Reveal package',
          'A {$signature} credit for future styling packages. Join the waitlist.'
        ],
        steps: [
          ['Answer 26 Questions', "About your natural coloring and body, with visual examples for the trickier ones, so nothing's a guess. A few optional questions about your life, like work, climate and comfort, make it fit even better."],
          ['Add a Photo', "Optional. Your photo sits in the center of your color wheel and helps us read your coloring. Skip it if you'd rather not, and a monogram takes its place."],
          ['Get Your Report', 'Built from your answers in under a minute: your color season, body shape, and exactly what to wear. Read it on screen, and we email you the PDF.']
        ],
        trustTitle: 'Not a generic <em>quiz result</em>',
        trust: [
          ['Real styling data, not guesses', 'Your color season and body shape are identified using the same tested color and body-shape system HerStyleVault uses with in-person clients: 12 color seasons, 5 body shapes, real palettes and real styling rules.'],
          ['Written for you, not templated', 'A personalized digital report explaining exactly how your specific answers point to your result, including resolving any answers that seem to contradict each other, the way a real stylist would.']
        ],
        faqs: [
          ['How do I get my report?', 'It opens on screen as soon as it is ready, and one tap sends the PDF to the email you checked out with, so you can keep it.'],
          ['How long does it take?', 'You answer the quiz at your own pace. Your full 21-page report is built for you right after, and it is yours to keep.'],
          ['Do I need to upload a photo?', "No, it's optional. It sharpens the read on your color and shape, but the report works from your answers alone if you'd rather skip it."],
          ['Is this the same report as The Full Reveal?', 'Yes. The Signature Style Report is the same report that comes with The Full Reveal package. If you book The Full Reveal, you receive this report as part of it, and your {$signature} is credited toward your package if you booked within 12 months.'],
          ['Is this the same as booking a session?', 'No, this is a self-serve digital product for anyone, anywhere. I am not accepting new styling clients right now, but you can join the waitlist.'],
          ['What does it cost?', '{$signature}, one-time. No subscription, no hidden extras. I am not accepting new clients right now. Join the waitlist and I will explain how your {$signature} credit works when booking opens.']
        ],
        finePrint: 'Personalized recommendations based on your answers and optional photo, not an in-person color analysis.',
        cta: { label: 'Start Your Analysis', href: 'color-style-analysis.html?tier=signature' },
        meta: 'Instant results · One-time payment · No account needed'
      }
    ],
    steps: [
      ['Choose your report', 'The Starter, the Blueprint or the Signature.'],
      ['Answer the questions', 'Visual examples for the trickier ones, so nothing is a guess.'],
      ['Get your report', 'Built for you in under a minute, then emailed as a PDF.']
    ],
    finePrint: 'Personalized recommendations based on your answers and optional photo, not an in-person color analysis.',
    meta: 'Instant results · One-time payment · No account needed'
  },
  {
    slug: 'wardrobe-detox-bundle',
    series: { img: 'images/digitals/detox-how-to-buy-v2.jpg', pdf: 'downloads/HSV-Wardrobe-Detox-Series-At-A-Glance.pdf', alt: 'The Wardrobe Detox Series in order: the Guide, the Quick Card, the Workbook and the Shopping Planner, with prices' },
    seoName: 'The Wardrobe Detox Series', seoTitle: 'The Wardrobe Detox Series: Guide, Quick Card, Workbook & Planner | HerStyleVault', seoDesc: 'Clear your closet, then dress it better. The Wardrobe Detox series: an 11-page Guide, a Quick Card, an outfit Workbook and a Shopping Planner, plus the phone version. From $8.99, or $47.99 for all four.',
    name: 'The Wardrobe Detox Series',
    eyebrow: 'Wardrobe Detox Series',
    cardCover: 'images/digitals/detox-series-cover.jpg', /* the cover shown on the shop cards before someone clicks in; the details page shows each option's own cover */
    category: 'guides', status: 'live',
    buyLabel: 'Buy Now', /* the card button; it opens a small "which one?" chooser built from options below */
    soonCta: { label: 'Be the First to Know', href: 'contact.html?topic=Digital%20products&note=Please%20let%20me%20know%20when%20the%20Wardrobe%20Detox%20Series%20updates%20are%20ready.' },
    short: 'Clear your closet, then dress it better. Four tools that work in order: the 11-page Guide, a Quick Card, a Workbook and a Shopping Planner. Buy one, or get them all.',
    chooseTitle: 'Which one from the series?', chooseSub: 'Start with any piece, or get the whole series in the Complete Bundle. Flip through the pages, then pick.',
    headline: 'Reset your closet, <em>one zone at a time</em>',
    lead: 'The Wardrobe Detox Series is the calm, step-by-step method I use to clear a closet without the overwhelm, and then to build outfits from what you kept. Start with any piece: the 11-page Guide for the full zone-by-zone reset, the Quick Card for detox day, the Workbook for outfits, or the Shopping Planner for what comes next. Or get all four in the Complete Bundle.',
    seriesBlock: {
      howto: true, /* cute "how to buy" version: a verb on each step, a Start here sticker, and the bundle as the shortcut */
      eyebrow: 'How to buy',
      title: 'Four tools, <em>one order</em>',
      intro: 'Start with the Guide and go in order, or pick just the one you need. Each tool picks up where the last one stops. The Quick Card, Workbook and Planner also open in one place on your phone.',
      steps: [
        { opt: 'guide', verb: 'Learn it', name: 'The Guide', text: 'Clear your closet, one zone at a time.' },
        { opt: 'checklist', verb: 'Do it', name: 'The Quick Card', text: 'Detox day, sorted. Tick the boxes as you go.' },
        { opt: 'workbook', verb: 'Plan it', name: 'The Workbook', text: 'Turn what you kept into outfits you love.' },
        { opt: 'planner', verb: 'Shop it', name: 'The Shopping Planner', text: 'Fill the gaps with a plan, not on impulse.' }
      ],
      start: 'Start here',
      shortcut: { opt: 'complete', label: 'Or skip the line', name: 'The Complete Bundle', text: 'All four, plus the phone version. Save $13.97.' },
      closing: 'Start at 1. Go in order. You can do it!',
      note: { title: 'Want help doing it together? Waitlist only.', text: 'This series is made for you to use on your own. I am not accepting new clients for one-on-one closet help right now. Join the waitlist.' }
    },
    phoneBlock: {
      opts: ['checklist', 'workbook', 'planner', 'complete'], /* the Guide has no app */
      eyebrow: 'On your phone',
      title: 'Your pages, <em>in your pocket</em>',
      intro: 'Your order includes the Wardrobe Detox phone version. Tick boxes, build outfits and plan your shopping right on your phone, with a tiny task each day to keep you going. Everything saves on your phone, and no account is needed.',
      shots: [
        { src: 'images/digitals/app-phone-daily.webp', name: 'Daily Dose', cap: 'One tiny task a day and a streak', alt: 'The Wardrobe Detox on a phone: the Daily Dose card with today\u2019s tiny task and a 5 day streak' },
        { src: 'images/digitals/app-phone-detox.webp', name: 'Detox Day', cap: 'Tick it off as you go', alt: 'The Wardrobe Detox on a phone: the Detox Day checklist with boxes ticked' },
        { src: 'images/digitals/app-phone-outfits.webp', name: 'Closet to Outfits', cap: 'Build looks from what you kept', alt: 'The Wardrobe Detox on a phone: building an outfit by occasion, piece by piece' },
        { src: 'images/digitals/app-phone-shop.webp', name: 'Shop with a plan', cap: 'Your cap, your top 5, what is left', alt: 'The Wardrobe Detox on a phone: the Shopping Planner with a spending cap and top 5 list' }
      ],
      note: 'Save it to your Home Screen once and it opens in one tap.'
    },
    /* options = the tiers. Each one carries its own name, cover, sneak-peek pages, price and Stripe link.
       Status 'coming-soon' (or a link that is still STRIPE_LINK_HERE) keeps that option from being bought. */
    options: [
      {
        key: 'guide', peek: ["Zone-by-zone closet reset", "Keep, Sell, Donate system", "Printable Wardrobe Gap Builder"], label: 'Guide', badge: '11 pages',
        name: 'The Wardrobe Detox Guide',
        headline: 'Reset your closet, <em>one zone at a time</em>',
        lead: 'The Wardrobe Detox Guide is the calm, step-by-step method I use to clear a closet without the overwhelm. Work through your closet, drawers, shoes and purses one zone at a time, with checklists to tick off as you go.',
        coverImage: 'images/digitals/detox-guide-cover.jpg',
        previews: [
          {src:'images/digitals/detox-how-to-buy-v2.jpg', alt:'How to buy the Wardrobe Detox Series, in order: learn it with the Guide, do it with the Quick Card, plan it with the Workbook, shop it with the Planner, or get the Complete Bundle'},
          {src:'images/digitals/detox-guide-p5-c.jpg', alt:'Sample guide page: the Closet Reset visual guide to grouping by category and color flow'},
          {src:'images/digitals/detox-guide-p4-c.jpg', alt:'Sample guide page: the Closet Reset Checklist and HerStyleVault favorite hangers'},
          {src:'images/digitals/detox-guide-p9-c.jpg', alt:'Sample guide page: the Wardrobe Gap Builder, a printable list of missing pieces'},
          {src:'images/digitals/detox-guide-b8-c.jpg', alt:'Blurred guide page: the Selling Workflow and platform cheat sheet', locked:true},
          {src:'images/digitals/detox-guide-b2-c.jpg', alt:'Blurred guide page: How It Works', locked:true}
        ], /* sneak peek pages; slide 1 is always the cover */
        price: '$28.99', priceNote: 'one-time',
        steps: [
          ['Check out once', 'No account and no subscription.'],
          ['Download right away', 'Your 11-page PDF is ready the moment you pay. It works on your phone, tablet or computer, and prints cleanly.'],
          ['Work at your pace', 'Do every zone in one day, or take one zone a day. About 45 minutes per zone, or a full afternoon for everything.']
        ],
        faqs: [
          ['What is in the Guide?', 'Eleven pages: the zone-by-zone method for your closet, drawers, shoes and purses, the Keep, Sell, Donate system, the Golden Rule for letting go, the Closet Reset Checklist and visual guide, the Flat-Roll Method, hanger and storage picks, a selling workflow, a Wardrobe Gap Builder and habits to keep it clutter-free.'],
          ['How long does it take?', 'About 45 minutes per zone, or a full afternoon to do everything. You can spread it over several days.'],
          ['How do I get it?', 'Right after you pay, you land on a page with a download button. Keep that page’s link and you can download it again anytime. If you ever lose it, email me.'],
          ['What format is it?', 'A PDF. Use it on your phone or tablet, or print it and tick the checklists off by hand.'],
          ['Do I need to buy anything?', 'No. The hanger and storage picks are optional suggestions.'],
          ['Is this included with a package?', 'The Full Reveal includes the Guide, the Quick Card, the Workbook and the Shopping Planner. The Vault Edit includes the Quick Card and the Workbook.'],
          ['Is this the same as The Wardrobe Detox service?', 'No. I am not accepting new clients for the hands-on service right now. Join the waitlist. The Guide is the do-it-yourself version you can start today.'],
          ['What is the difference between the Guide and the Quick Card?', 'The Guide teaches the whole method, with the reasoning, storage picks and a selling plan. The Quick Card is a two-sided page you tick off while you work.'],
          ['Can I get a refund?', 'Digital products are final sale because they arrive instantly. If the file won’t open, email me and I’ll fix it.']
        ],
        includes: [
          'A zone-by-zone method for your closet, drawers, shoes and purses',
          'The Keep, Sell, Donate system, with a bag labeling guide and a three-question quick check',
          'HerStyleVault’s Golden Rule for letting go, so you stop second-guessing',
          'The Closet Reset Checklist and a visual guide to grouping by category and color',
          'The Flat-Roll Method for drawers you can see into at a glance',
          'Simple fixes for floor clutter: shoe, bag and doorway drop-zone systems',
          'Hanger and storage picks I actually recommend, with links',
          'A selling workflow and platform cheat sheet for what you’re ready to let go',
          'A printable Wardrobe Gap Builder, so you only shop for what completes your outfits',
          'Simple weekly and yearly habits to keep it clutter-free'
        ],
        /* After you create the $28.99 Payment Link in Stripe, paste it below in place of STRIPE_LINK_HERE.
           In Stripe, set the Payment Link to redirect after payment to:
           https://herstylevault.com/guide-download.html?session_id={CHECKOUT_SESSION_ID} */
        cta: { label: 'Buy the Guide', href: 'https://buy.stripe.com/dRmcN6fAh3uq3rCaWZ7kc01' },
        meta: 'Instant PDF download · One-time payment · 11 pages'
      },
      {
        key: 'checklist', peek: ["Two printable sides", "3 zones + Keep, Sell, Donate", "A write-in sell list"], label: 'Quick Card', badge: '2 sides',
        name: 'The Wardrobe Detox Quick Card',
        headline: 'Detox your closet, <em>in one sitting</em>',
        lead: 'The Wardrobe Detox Quick Card is the Guide on one printable, reusable card. Two sides you tick off while you work: three zones, the Keep, Sell, Donate check, a selling plan with a write-in sell list, and a Detox Scoreboard to track how much you cleared. Use it on its own, or right alongside the Guide.',
        status: 'live',
        coverSub: 'Quick · Printable · Reset', coverTone: 'stone',
        coverImage: 'images/digitals/quick-card-cover.jpg',
        previews: [
          {src:'images/digitals/detox-how-to-buy-v2.jpg', alt:'How to buy the Wardrobe Detox Series, in order: learn it with the Guide, do it with the Quick Card, plan it with the Workbook, shop it with the Planner, or get the Complete Bundle'},
          {src:'images/digitals/detox-app-daily-v2.jpg', alt:'The Wardrobe Detox on a phone: the Daily Dose card with a tiny task for today, a streak and a week of dots'},
          {src:'images/digitals/detox-app-detox-v2.jpg', alt:'The Wardrobe Detox on a phone: Detox Day checklist with boxes ticked and a progress bar'},
          {src:'images/digitals/detox-app-score-v2.jpg', alt:'The Wardrobe Detox on a phone: the Detox scoreboard counting Keep, Sell and Donate'},
          {src:'images/digitals/quick-card-front-c.jpg', alt:'Quick Card front: your prep list, the Golden Rule and the three closet zones'},
          {src:'images/digitals/quick-card-back-blur-c.jpg', alt:'Blurred Quick Card back: the selling workflow and a write-in sell list', locked:true}
        ],
        price: '$9.99', priceNote: 'one-time',
        soonNote: 'Coming soon: the printable Quick Card for a quick reset.',
        steps: [
          ['Check out once', 'No account and no subscription.'],
          ['Download and print', 'Your two-page PDF is ready the moment you pay. Print it double-sided on letter paper or cardstock, or use it on your phone or tablet.'],
          ['Tick it off as you go', 'Work through the three zones, use the Keep, Sell, Donate check, and fill in your sell list as you go.']
        ],
        faqs: [
          ['Can I use it on my phone?', 'Yes. Your order includes a phone version of the Quick Card. It opens from your order page. Save it to your Home Screen once, and it opens in one tap. Everything you tick or type saves on your phone, even if you close it. It does not move to another phone, and clearing your browser data erases it. The phone version also gives you a tiny task each day and a streak to keep you going, with a reminder if you want one. You can also print the PDF and use a pen.'],
          ['What is the Quick Card?', 'Two sides you print and tick off while you work. The front has your prep list, the Golden Rule, a quick check and the three zones with the key steps for each. The back has the selling workflow, where to sell, the bag and box labels, a write-in sell list and a few habits to keep your closet clear.'],
          ['Do I need the Guide too?', 'No. The Quick Card is the Guide’s checklists on one card, so it works on its own. If you want the full method, with the reasoning, storage picks and a selling plan, the Guide goes deeper.'],
          ['How long does it take?', 'It is built for one sitting. Plan on about 45 minutes per zone, or a full afternoon to do all three.'],
          ['Can I use it more than once?', 'Yes. Print as many copies as you like for yourself, on cardstock or in a laminating pouch if you want to reuse it, and reset your closet again every season.'],
          ['How do I get it?', 'Right after you pay, you land on a page with a download button. Keep that page’s link and you can download it again anytime. If you ever lose it, email me.'],
          ['Is this included with a package?', 'Yes. The Vault Edit and The Full Reveal both include the Quick Card and the Workbook, and The Full Reveal includes the Guide and the Shopping Planner too. You can also buy the Quick Card on its own.'],
          ['Is this the same as The Wardrobe Detox service?', 'No. I am not accepting new clients for the hands-on service right now. Join the waitlist. The Quick Card is the do-it-yourself version you can start today.'],
          ['Can I get a refund?', 'Digital products are final sale because they arrive instantly. If the file won’t open, email me and I’ll fix it.']
        ],
        includes: ['Two printable sides you tick off as you go', 'Three zones with the key steps for each, in order', 'The Keep, Sell, Donate quick check', 'A selling workflow, where to sell and a write-in sell list', 'A Detox Scoreboard: count your Keeps, Sells and Donates, then pick a treat', 'Simple habits to keep your closet clear', 'Works on its own or right alongside the Guide', 'The Wardrobe Detox on your phone, with a Daily Dose (one tiny task a day and a streak): tick through your checklist and keep score (saves on your phone)'],
        cta: { label: 'Buy the Quick Card', href: 'https://buy.stripe.com/4gMeVeco5fd86DOaWZ7kc0c' },
        meta: 'Instant PDF download · One-time payment · 2 pages, print double-sided'
      }
      ,{
        key: 'workbook', peek: ["Four printable pages", "Keepers, Outfit Builder, Close the Gaps", "Built from your own closet"], label: 'Workbook', badge: '4 pages',
        name: 'The Wardrobe Detox Workbook: Closet to Outfits',
        headline: 'From closet to <em>outfits</em>',
        lead: 'The Wardrobe Detox Workbook is four printable pages for what comes after the detox: list what you kept and your top three favorites, build outfits from them, and decide how to close each gap so you only buy what completes your looks.',
        status: 'live',
        coverImage: 'images/digitals/detox-workbook-cover.jpg',
        coverSub: 'Closet · Outfits · Gaps', coverTone: 'blush',
        previews: [
          {src:'images/digitals/detox-how-to-buy-v2.jpg', alt:'How to buy the Wardrobe Detox Series, in order: learn it with the Guide, do it with the Quick Card, plan it with the Workbook, shop it with the Planner, or get the Complete Bundle'},
          {src:'images/digitals/detox-app-daily-v2.jpg', alt:'The Wardrobe Detox on a phone: the Daily Dose card with a tiny task for today, a streak and a week of dots'},
          {src:'images/digitals/detox-app-keepers-v2.jpg', alt:'The Wardrobe Detox on a phone: counting kept pieces in each category with top 3 favorites'},
          {src:'images/digitals/detox-app-outfits-v2.jpg', alt:'The Wardrobe Detox on a phone: building an outfit by occasion, piece by piece'},
          {src:'images/digitals/detox-app-gaps-v2.jpg', alt:'The Wardrobe Detox on a phone: closing the gaps by owning, altering, borrowing, thrifting or buying'},
          {src:'images/digitals/detox-workbook-builder-c.jpg', alt:'Workbook page: the Outfit Builder'},
          {src:'images/digitals/detox-workbook-gap-blur-c.jpg', alt:'Blurred workbook page: Close the Gaps, where you decide how to fill each missing piece', locked:true}
        ],
        price: '$13.99', priceNote: 'one-time',
        soonNote: 'Coming soon.',
        steps: [
          ['Check out once', 'No account and no subscription.'],
          ['Download and print', 'Your PDF is ready the moment you pay. It opens with a cover and a Start Here page, then your 4 pages.'],
          ['Build your outfits', 'Fill in your Keepers, build your outfits, and close your gaps.']
        ],
        faqs: [
          ['Can I use it on my phone?', 'Yes. Your order includes a phone version of the Workbook. It opens from your order page. Save it to your Home Screen once, and it opens in one tap. Everything you tick or type saves on your phone, even if you close it. It does not move to another phone, and clearing your browser data erases it. The phone version also gives you a tiny task each day and a streak to keep you going, with a reminder if you want one. You can also print the PDF and use a pen.'],
          ['What is in the Workbook?', 'Four pages. Your Keepers: count what you kept and circle your top 3 favorites in each category. The Outfit Builder (two pages): pick the occasion with a tick, then fill in each piece with room to write, for ten outfits built from what you kept. Close the Gaps: for each unfinished outfit, decide whether to use what you own, alter it, borrow, thrift or buy, with a max budget for each.'],
          ['Do I need the Guide or the Quick Card first?', 'It works best after a detox, but you can use it on its own.'],
          ['Is this included with a package?', 'Yes. The Vault Edit and The Full Reveal include the Workbook.'],
          ['How do I get it?', 'Right after you pay, you land on a page with a download button. Keep that page’s link and you can download again anytime. If you ever lose it, email me.'],
          ['What format is it?', 'PDF. Print it on US Letter at Actual size, or use it on your phone or tablet.'],
          ['Can I get a refund?', 'Digital products are final sale because they arrive instantly. If the file won’t open, email me and I’ll fix it.']
        ],
        includes: ['Your Keepers: count what you kept and circle your top 3 favorites', 'The Outfit Builder: ten outfits over two pages, with tick-boxes for the occasion and room to write each piece', 'Close the Gaps: for each unfinished outfit, choose to use what you own, alter it, borrow, thrift or buy', 'A short "try these first" checklist so you only buy what you need', 'The Wardrobe Detox on your phone, with a Daily Dose (one tiny task a day and a streak): count keepers, build outfits and close the gaps by tapping'],
        cta: { label: 'Buy the Workbook', href: 'https://buy.stripe.com/00w8wQ9bTe947HS9SV7kc0b' },
        meta: 'Instant PDF download · One-time payment · 4 pages'
      }
      ,{
        key: 'planner', peek: ["Two printable pages", "Top 5 priority pieces and a store log", "Budget tracker for every trip"], label: 'Shopping Planner', badge: '2 pages',
        name: 'The Wardrobe Detox Shopping Planner',
        headline: 'Shop with a <em>plan</em>',
        lead: 'The Wardrobe Detox Shopping Planner is two printable pages for shopping with purpose: your spending cap, your top five priority pieces, your stores and route, then a store log and budget tracker so you only buy what completes your outfits.',
        status: 'live',
        coverImage: 'images/digitals/detox-planner-cover.jpg',
        coverSub: 'Plan · Shop · Track', coverTone: 'sage',
        previews: [
          {src:'images/digitals/detox-how-to-buy-v2.jpg', alt:'How to buy the Wardrobe Detox Series, in order: learn it with the Guide, do it with the Quick Card, plan it with the Workbook, shop it with the Planner, or get the Complete Bundle'},
          {src:'images/digitals/detox-app-daily-v2.jpg', alt:'The Wardrobe Detox on a phone: the Daily Dose card with a tiny task for today, a streak and a week of dots'},
          {src:'images/digitals/detox-app-shop-v2.jpg', alt:'The Wardrobe Detox on a phone: the Shopping Planner with a spending cap, top 5 list and what is left'},
          {src:'images/digitals/detox-app-shoplog-v2.jpg', alt:'The Wardrobe Detox on a phone: the shopping log marking each try-on Buy, Maybe or Skip'},
          {src:'images/digitals/detox-planner-front-c.jpg', alt:'Planner page: Before You Shop'},
          {src:'images/digitals/detox-planner-log-blur-c.jpg', alt:'Blurred planner page: the Store Log and budget tracker', locked:true}
        ],
        price: '$8.99', priceNote: 'one-time',
        soonNote: 'Coming soon.',
        steps: [
          ['Check out once', 'No account and no subscription.'],
          ['Download and print', 'Your PDF is ready the moment you pay. It opens with a cover and a Start Here page, then your 2 pages.'],
          ['Take it shopping', 'Fill in page 1 before you go, then log every piece on page 2.']
        ],
        faqs: [
          ['Can I use it on my phone?', 'Yes. Your order includes a phone version of the Planner. It opens from your order page. Save it to your Home Screen once, and it opens in one tap. Everything you tick or type saves on your phone, even if you close it. It does not move to another phone, and clearing your browser data erases it. The phone version also gives you a tiny task each day and a streak to keep you going, with a reminder if you want one. You can also print the PDF and use a pen.'],
          ['What is in the Planner?', 'Page 1, Before You Shop: trip basics, a try-on check, your top 5 priority pieces (tick each one when you find it) and your stores and route. Page 2, the Store Log: one quick line per piece, with tick-bubbles for the store and Buy, Maybe or Skip, plus a budget tracker, an after-trip checklist and notes. The phone version opens from your order page and works like the Store Log: tap Buy, Maybe or Skip, and your budget bar updates as you go.'],
          ['Is this included with a package?', 'Yes. The Full Reveal includes the Shopping Planner, to use on your three guided shopping trips.'],
          ['Is this the same as a Guided Shopping Trip?', 'No. The Guided Shopping Trip is an in-person service with me. The Planner is the do-it-yourself printable.'],
          ['Works for thrifting too?', 'Yes. It has a thrift tip and room to plan for tailoring.'],
          ['How do I get it?', 'Right after you pay, you land on a page with a download button. Keep that page’s link and you can download again anytime. If you ever lose it, email me.'],
          ['What format is it?', 'PDF. Print it on US Letter at Actual size, or use it on your phone or tablet.'],
          ['Can I get a refund?', 'Digital products are final sale because they arrive instantly. If the file won’t open, email me and I’ll fix it.']
        ],
        includes: ['Trip basics and a spending cap', 'A try-on check for color, fit, fabric and styling', 'Your top 5 priority pieces and the outfit each one completes', 'A quick-tick store log: pick the store, tick Buy, Maybe or Skip, jot the price', 'The Wardrobe Detox on your phone, with a Daily Dose (one tiny task a day and a streak): tap through your list in the store with a live budget bar'],
        cta: { label: 'Buy the Planner', href: 'https://buy.stripe.com/aFa14o4VDaWSbY86GJ7kc0a' },
        meta: 'Instant PDF download · One-time payment · 2 pages'
      }
      ,{
        key: 'complete', peek: ["The Guide, Quick Card, Workbook and Planner", "Everything in the series", "Saves you money"], label: 'Complete Bundle', badge: '4 files',
        name: 'The Complete Wardrobe Detox Bundle',
        headline: 'Everything you need, <em>in one place</em>',
        lead: 'The Complete Wardrobe Detox Bundle is the whole series: the 11-page Guide for the method, the Quick Card for detox day, the Workbook to turn what you kept into outfits, and the Shopping Planner to fill the gaps without overspending.',
        status: 'live',
        coverImage: 'images/digitals/detox-bundle-complete-cover.jpg',
        coverSub: 'The whole series', coverTone: 'stone',
        previews: [
          {src:'images/digitals/detox-how-to-buy-v2.jpg', alt:'How to buy the Wardrobe Detox Series, in order: learn it with the Guide, do it with the Quick Card, plan it with the Workbook, shop it with the Planner, or get the Complete Bundle'},
          {src:'images/digitals/detox-app-trio-v2.jpg', alt:'The Wardrobe Detox on a phone: the Detox, Outfits and Shop screens in one place'},
          {src:'images/digitals/detox-app-daily-v2.jpg', alt:'The Wardrobe Detox on a phone: the Daily Dose card with a tiny task for today, a streak and a week of dots'},
          {src:'images/digitals/detox-app-detox-v2.jpg', alt:'The Wardrobe Detox on a phone: Detox Day checklist with boxes ticked and a progress bar'},
          {src:'images/digitals/detox-app-outfits-v2.jpg', alt:'The Wardrobe Detox on a phone: building an outfit by occasion, piece by piece'},
          {src:'images/digitals/detox-app-shop-v2.jpg', alt:'The Wardrobe Detox on a phone: the Shopping Planner with a spending cap, top 5 list and what is left'},
          {src:'images/digitals/quick-card-front-c.jpg', alt:'Quick Card front'},
          {src:'images/digitals/detox-workbook-builder-c.jpg', alt:'Workbook: the Outfit Builder'},
          {src:'images/digitals/detox-planner-front-c.jpg', alt:'Shopping Planner: Before You Shop'}
        ],
        price: '$47.99', priceNote: 'one-time',
        soonNote: 'Coming soon.',
        steps: [
          ['Check out once', 'No account and no subscription.'],
          ['Download all four files', 'They are ready the moment you pay, each with its own download button.'],
          ['Work through it in order', 'Read the Guide, do the detox with the Quick Card, build your outfits in the Workbook, then shop with the Planner.']
        ],
        faqs: [
          ['Can I use it on my phone?', 'Yes. Your order includes a phone version of the Quick Card, Workbook and Planner, all in one place. It opens from your order page. Save it to your Home Screen once, and it opens in one tap. Everything you tick or type saves on your phone, even if you close it. It does not move to another phone, and clearing your browser data erases it. The phone version also gives you a tiny task each day and a streak to keep you going, with a reminder if you want one. You can also print the PDF and use a pen.'],
          ['What is in the Bundle?', 'The 11-page Wardrobe Detox Guide, the 2-page Quick Card, the 4-page Wardrobe Detox Workbook and the 2-page Shopping Planner.'],
          ['Is it cheaper than buying them separately?', 'Yes. The Bundle costs less than the four bought one by one.'],
          ['Is this included with a package?', 'The Full Reveal includes the Guide, Quick Card, Workbook and Shopping Planner. The Vault Edit includes the Quick Card and Workbook.'],
          ['How do I get it?', 'Right after you pay, you land on a page with a download button. Keep that page’s link and you can download again anytime. If you ever lose it, email me.'],
          ['What format is it?', 'PDF. Print it on US Letter at Actual size, or use it on your phone or tablet.'],
          ['Can I get a refund?', 'Digital products are final sale because they arrive instantly. If the file won’t open, email me and I’ll fix it.']
        ],
        includes: ['The 11-page Wardrobe Detox Guide', 'The 2-page Quick Card', 'The 4-page Workbook: Closet to Outfits', 'The 2-page Shopping Planner', 'The Wardrobe Detox on your phone, with a Daily Dose (one tiny task a day and a streak): the Quick Card, Workbook and Planner in one place on your Home Screen'],
        cta: { label: 'Buy the Bundle', href: 'https://buy.stripe.com/14A4gA4VD1mi3rC1mp7kc09' },
        meta: 'Instant PDF downloads · One-time payment · 4 files'
      }
    ],
    steps: [
      ['Choose your version', 'The Guide, the Quick Card, the Workbook, the Shopping Planner, or the Complete Bundle.'],
      ['Check out once', 'No account and no subscription. Your PDF is ready the moment you pay.'],
      ['Work at your pace', 'Do every zone in one day, or take one zone a day. About 45 minutes per zone, or a full afternoon for everything.']
    ],
    faqs: [
      ['What is the difference between the Guide and the Quick Card?', 'The Guide is the full 11-page method with the reasoning, checklists, storage picks and a selling plan. The Quick Card is the two-sided quick version.'],
      ['How do I get it?', 'Right after you pay, you land on a page with a download button. Keep that page’s link and you can download it again anytime. If you ever lose it, email me.'],
      ['What format is it?', 'A PDF. Use it on your phone or tablet, or print it and tick the checklists off by hand.'],
      ['Do I need to buy anything?', 'No. The hanger and storage picks are optional suggestions.'],
      ['Is this included with a package?', 'The Full Reveal includes the Guide, the Quick Card, the Workbook and the Shopping Planner. The Vault Edit includes the Quick Card and the Workbook.'],
      ['Can I get hands-on help with it?', 'I am not accepting new clients for one-on-one help right now. Join the waitlist. For now, the series is made for you to use on your own, at your pace.'],
      ['Is this the same as The Wardrobe Detox service?', 'No. I am not accepting new clients for the hands-on service right now. Join the waitlist. The series is the do-it-yourself version you can start today.'],
      ['Can I get a refund?', 'Digital products are final sale because they arrive instantly. If the file won’t open, email me and I’ll fix it.']
    ],
    meta: 'Instant PDF download · One-time payment'
  }
  ,{
    slug: 'coloring-book',
    unlisted: true, /* reached from the Locker Room page; the shop shows one coloring card */
    chooseTitle: 'Which copy would you like?', chooseSub: 'The digital PDF is ready now. Paper and hardcover are coming soon.',
    seoName: 'The Coloring Book: Fashion & Cocktails (Edition 001)', seoTitle: 'Fashion & Cocktails Coloring Book | HerStyleVault', seoDesc: 'A fashion and cocktail coloring book for slow evenings: seven classic drinks, style illustrations and cocktail lore. The digital PDF is available now; paper and hardcover copies are coming soon.',
    name: 'The Coloring Book: Fashion & Cocktails',
    eyebrow: 'Locker Room · Edition 001',
    category: 'windown', status: 'live', coverTone: 'stone',
    soonNote: 'Coming soon',
    soonCta: { label: 'Be the First to Know', href: 'contact.html?topic=Digital%20products&note=Please%20let%20me%20know%20when%20the%20coloring%20book%20is%20ready.' },
    coverImage: 'images/digitals/coloring-book-cover-v2.jpg',
    cardCover: 'images/digitals/coloring-book-cover-v2.jpg',
    previews: [
      {src:'images/digitals/cb-olive-martini-c.jpg', alt:'Sample coloring page: The Olive Martini scene'},
      {src:'images/digitals/cb-heels-c.jpg', alt:'Sample coloring page: a pair of statement heels'},
      {src:'images/digitals/cb-handbag-c.jpg', alt:'Sample coloring page: a handbag with an olive martini'},
      {src:'images/digitals/cb-maitai-c.jpg', alt:'Sample coloring page: The Mai Tai scene'},
      {src:'images/digitals/cb-margarita-c.jpg', alt:'Sample coloring page: The Margarita scene'},
      {src:'images/digitals/cb-b1-c.jpg', alt:'Blurred coloring page from the book', locked:true},
      {src:'images/digitals/cb-b2-c.jpg', alt:'Blurred coloring page from the book', locked:true}
    ],
    short: 'A cocktail and fashion coloring book for slow evenings: seven classic drinks, style illustrations and fun cocktail lore.',
    headline: 'Pour a drink, grab your markers, <em>romanticize your night in</em>',
    lead: 'A chic escape where classic cocktail culture meets high-fashion aesthetics. Each chapter pairs an iconic drink with curated style illustrations and a little cocktail history, made for slow evenings and creative self-care.',
    includes: [
      'Hand-drawn illustrations to color',
      'Seven chapters, one classic cocktail each: Olive Martini, Mai Tai, Margarita, Gin & Tonic, Strawberry Daiquiri, Mojito and Tequila Cosmo',
      'Cocktail scenes, plus heels, handbags, jewelry and accessories to color',
      'An origin story page for every drink, with fun cocktail lore',
      'A PDF you can print or color on a tablet'
    ],
    steps: [
      ['Get your PDF', 'Your coloring book is ready to download as soon as you check out.'],
      ['Print it or open it on a tablet', 'Whichever way you like to color.'],
      ['Pour a drink and color', 'Take it slow, one chapter at a time. Share your pages and tag @herstylevault.official.']
    ],
    faqs: [
      ['When is it available?', 'The digital PDF is available now and downloads right after you pay. Paper and hardcover copies are coming soon.'],
      ['Do I have to print it?', 'No. It is a PDF, so you can print it at home or color it on a tablet.'],
      ['Is it for personal use?', 'Yes. It is for personal use only, not for resale, reproduction or distribution.'],
      ['Is there another edition?', 'Yes. Edition 002, Wherever She\u2019s Going, is a fashion coloring book where every look is worn by three women. Both editions are part of the Locker Room collection, and you can get them together.']
    ],
    buyLabel: 'Choose Your Copy',
    options: [
      {
        key: 'digital', peek: ["7 cocktail chapters", "Heels, bags and jewelry to color", "An origin story for every drink"], label: 'Digital', name: 'Coloring Book: Fashion & Cocktails, Digital PDF', badge: 'PDF', price: '$14.99', priceNote: 'one-time',
        /* The $14.99 Payment Link redirects after payment to
           https://herstylevault.com/coloring-book-download.html?session_id={CHECKOUT_SESSION_ID}
           (the file is delivered by netlify/functions/get-coloring-book.js, which needs COLORING_KEY set in Netlify). */
        status: 'live',
        cta: { label: 'Buy the Coloring Book', href: 'https://buy.stripe.com/7sY7sM73L5Cyd2cc137kc03' },
        meta: 'Instant delivery \u00b7 One-time payment'
      },
      {
        key: 'paper', peek: ["Softcover, printed to order", "7 cocktail chapters to color", "Shipped to your door"], label: 'Paper Copy', name: 'Coloring Book: Fashion & Cocktails, Paper Copy', badge: 'Softcover', price: '$29.99', priceNote: 'free US shipping',
        coverImage: 'images/digitals/coloring-book-paperback-v2.jpg', coverName: 'Paper copy mockup',
        status: 'coming-soon', soonNote: 'Coming soon',
        headline: 'Pour a drink, grab your markers, <em>and hold it in your hands</em>',
        lead: 'The same cocktail and fashion coloring book as a softcover paper copy, printed and shipped to your door. A cozy treat for yourself, or a gift for a friend who loves a slow evening.',
        includes: [
          'The full coloring book, printed as a softcover paper copy',
          'Seven chapters, one classic cocktail each, with an origin story for every drink',
          'Cocktail scenes, plus heels, handbags, jewelry and accessories to color',
          'Shipped to your door'
        ],
        steps: [
          ['Order your copy', 'Pick the paper copy and check out.'],
          ['We print and ship it', 'Your book is printed and mailed to you. Delivery details will be shared when ordering opens.'],
          ['Pour a drink and color', 'Take it slow, one chapter at a time. Share your pages and tag @herstylevault.official.']
        ],
        faqs: [
          ['When can I order the paper copy?', 'Soon. Email me and I will let you know the moment it is ready.'],
          ['What is the difference between the paper copy and the hard copy?', 'The paper copy is a softcover book. The hard copy is a hardcover with a sturdier, longer-lasting cover. The pages inside are the same.'],
          ['Where will it ship?', 'Shipping details, including where it ships and how long it takes, will be shared when ordering opens.'],
          ['Is it a good gift?', 'Yes. It is a fun, cozy gift for anyone who likes cocktails, fashion or a slow night in.'],
          ['Is it only for personal use?', 'Yes. It is for personal use only, not for resale, reproduction or distribution.']
        ],
        cta: { label: 'Coming Soon', href: 'STRIPE_LINK_HERE' },
        meta: 'Printed and shipped to you'
      },
      {
        key: 'hard', peek: ["Hardcover, printed to order", "7 cocktail chapters to color", "Shipped to your door"], label: 'Hard Copy', name: 'Coloring Book: Fashion & Cocktails, Hard Copy', badge: 'Hardcover', price: '$44.99', priceNote: 'free US shipping',
        coverImage: 'images/digitals/coloring-book-hardback-v2.jpg', coverName: 'Hard copy mockup',
        status: 'coming-soon', soonNote: 'Coming soon',
        headline: 'Pour a drink, grab your markers, <em>and keep it forever</em>',
        lead: 'The same cocktail and fashion coloring book as a sturdy hardcover, printed and shipped to your door. A keepsake to color, display and give as a gift.',
        includes: [
          'The full coloring book, printed as a hardcover',
          'A sturdier, longer-lasting cover than the paper copy',
          'Seven chapters, one classic cocktail each, with an origin story for every drink',
          'Cocktail scenes, plus heels, handbags, jewelry and accessories to color',
          'Shipped to your door'
        ],
        steps: [
          ['Order your copy', 'Pick the hard copy and check out.'],
          ['We print and ship it', 'Your book is printed and mailed to you. Delivery details will be shared when ordering opens.'],
          ['Pour a drink and color', 'Take it slow, one chapter at a time. Share your pages and tag @herstylevault.official.']
        ],
        faqs: [
          ['When can I order the hard copy?', 'Soon. Email me and I will let you know the moment it is ready.'],
          ['What is the difference between the paper copy and the hard copy?', 'The paper copy is a softcover book. The hard copy is a hardcover with a sturdier, longer-lasting cover. The pages inside are the same.'],
          ['Where will it ship?', 'Shipping details, including where it ships and how long it takes, will be shared when ordering opens.'],
          ['Is it only for personal use?', 'Yes. It is for personal use only, not for resale, reproduction or distribution.']
        ],
        cta: { label: 'Coming Soon', href: 'STRIPE_LINK_HERE' },
        meta: 'Printed and shipped to you'
      },
      {
        key: 'bundle', peek: ["Instant PDF to start today", "Softcover shipped to you", "Saves you $9.99"], label: 'Digital + Paper', name: 'Coloring Book: Fashion & Cocktails, Digital + Paper Copy', badge: 'Best value', price: '$34.99', priceNote: 'free US shipping',
        coverImage: 'images/digitals/coloring-book-bundle-v2.jpg', coverName: 'Digital PDF and softcover',
        status: 'coming-soon', soonNote: 'Coming soon',
        headline: 'Start coloring today, <em>and get the book in the mail</em>',
        lead: 'Get the digital PDF to start coloring right away, plus the softcover paper copy shipped to your door. You save $9.99 compared with buying both.',
        includes: [
          'The digital PDF, ready to use as soon as you check out',
          'The softcover paper copy, printed and shipped to you',
          'The same book in both: seven cocktail chapters with an origin story for every drink',
          'Cocktail scenes, plus heels, handbags, jewelry and accessories to color'
        ],
        steps: [
          ['Order the bundle', 'Pick Digital + Paper and check out.'],
          ['Start coloring right away', 'Your PDF is ready to download as soon as you check out, so you can start while your book is on its way.'],
          ['Your paper copy arrives', 'Your book is printed and mailed to you. Delivery details will be shared when ordering opens.']
        ],
        faqs: [
          ['When can I order the bundle?', 'Soon. Email me and I will let you know the moment it is ready.'],
          ['Do I get the PDF right away?', 'Yes. The digital PDF is ready as soon as you check out. The paper copy ships separately.'],
          ['How much do I save?', 'The bundle is $34.99. Buying the digital PDF ($14.99) and the paper copy ($29.99) separately is $44.98, so you save $9.99.'],
          ['Is it only for personal use?', 'Yes. It is for personal use only, not for resale, reproduction or distribution.']
        ],
        cta: { label: 'Coming Soon', href: 'STRIPE_LINK_HERE' },
        meta: 'PDF instantly, book shipped to you'
      }
    ],
    cta: { label: 'Coming Soon', href: 'STRIPE_LINK_HERE' },
    meta: 'Instant delivery · One-time payment'
  }
  ,{
    slug: 'coloring-book-edition-002',
    unlisted: true,
    chooseTitle: 'Which copy would you like?', chooseSub: 'The digital PDF is ready now. Printed copies are coming soon.',
    seoName: 'The Coloring Book: Wherever She\u2019s Going (Edition 002)', seoTitle: 'Wherever She\u2019s Going Fashion Coloring Book | HerStyleVault', seoDesc: 'A fashion coloring book where every look is worn by three women. Print it or color it on a tablet. Edition 002 of the HerStyleVault Coloring Book collection.',
    name: 'The Coloring Book: Wherever She\u2019s Going',
    eyebrow: 'Locker Room \u00b7 Edition 002',
    category: 'windown', status: 'live', coverTone: 'stone',
    soonNote: 'Coming soon',
    soonCta: { label: 'Be the First to Know', href: 'contact.html?topic=Digital%20products&note=Please%20let%20me%20know%20when%20the%20Wherever%20She%27s%20Going%20coloring%20book%20is%20ready.' },
    coverImage: 'images/digitals/coloring-edition-002-cover-v2.jpg',
    cardCover: 'images/digitals/coloring-edition-002-cover-v2.jpg',
    previews: [
      {src:'images/digitals/cb2-burgundy-bossy-c.jpg', alt:'Sample coloring page: three women in the same zip-front top and pleated Bermuda shorts'},
      {src:'images/digitals/cb2-merlot-dinner-c.jpg', alt:'Sample coloring page: three women in fur-collar coats over ruched dresses'},
      {src:'images/digitals/cb2-powder-blue-c.jpg', alt:'Sample coloring page: three women in zip tops and wide-leg jeans'},
      {src:'images/digitals/cb2-b1-c.jpg', alt:'Blurred coloring page from the book', locked:true},
      {src:'images/digitals/cb2-b2-c.jpg', alt:'Blurred coloring page from the book', locked:true}
    ],
    short: 'A fashion coloring book where every look is worn by three women, so you can color it your way.',
    headline: 'Wherever she\u2019s going, <em>color the look</em>',
    lead: 'Every outfit in this fashion coloring book is worn by three women, so you can see how one look changes from woman to woman, then color it in your own palette.',
    includes: [
      'Fashion looks to color, each one worn by three women',
      'Chapters for the office, dinner, the weekend and getaways',
      'Shoes, bags, jewelry and accessories to color on their own pages',
      'A PDF you can print or color on a tablet'
    ],
    steps: [
      ['Get your PDF', 'Your coloring book is ready to download as soon as you check out.'],
      ['Print it or open it on a tablet', 'Whichever way you like to color.'],
      ['Pick a look and color', 'Share your pages and tag @herstylevault.official.']
    ],
    faqs: [
      ['How do I get it?', 'Right after you pay, you land on a page with a download button. Keep that page\u2019s link and you can download it again anytime. If you ever lose it, email me. Printed copies are coming soon.'],
      ['Do I have to print it?', 'No. It is a PDF, so you can print it at home or color it on a tablet.'],
      ['Is it for personal use?', 'Yes. It is for personal use only, not for resale, reproduction or distribution.'],
      ['Is there another edition?', 'Yes. Edition 001, Fashion & Cocktails, pairs classic drinks with fashion illustrations. You can get both together on the Locker Room page.']
    ],
    buyLabel: 'Choose Your Copy',
    options: [
      {
        key: 'digital', peek: ["Instant PDF download", "Print it or color on a tablet", "Every look worn by three women"], label: 'Digital', name: 'Coloring Book: Wherever She\u2019s Going, Digital PDF', badge: 'PDF', price: '$12.99', priceNote: 'one-time',
        coverImage: 'images/digitals/coloring-edition-002-cover-v2.jpg', coverName: 'Edition 002 cover',
        status: 'live',
        headline: 'Pick a look, grab your markers, <em>and color it your way</em>',
        lead: 'A fashion coloring book where every outfit is worn by three women, so you can see how one look changes from woman to woman, then color it in your own palette. Instant download, ready to print or color on a tablet.',
        includes: [
          'Fashion looks to color, each one worn by three women',
          'Chapters for the office, dinner, the weekend and getaways',
          'Shoes, bags, jewelry and accessories to color on their own pages',
          'A PDF you can print or color on a tablet'
        ],
        cta: { label: 'Buy Now', href: 'https://buy.stripe.com/9B64gA2Nv6GC6DO9SV7kc0d' },
        meta: 'Instant delivery \u00b7 One-time payment'
      },
      {
        key: 'paper', peek: ["Softcover, printed to order", "Every look worn by three women", "Shipped to your door"], label: 'Paper Copy', name: 'Coloring Book: Wherever She\u2019s Going, Paper Copy', badge: 'Softcover', price: '$27.99', priceNote: 'shipped to you',
        coverImage: 'images/digitals/coloring-002-paperback-v2.jpg', coverName: 'Paper copy mockup',
        status: 'coming-soon', soonNote: 'Coming soon',
        headline: 'Pick a look, grab your markers, <em>and hold it in your hands</em>',
        lead: 'The same fashion coloring book as a softcover paper copy, printed to order and shipped to you. Each look is on its own sheet with a blank back, so markers do not bleed through.',
        includes: [
          'The full coloring book, printed as a softcover paper copy',
          'Fashion looks to color, each one worn by three women',
          'Chapters for the office, dinner, the weekend and getaways',
          'Shoes, bags, jewelry and accessories to color on their own pages'
        ],
        cta: { label: 'Coming Soon', href: 'STRIPE_LINK_HERE' },
        meta: 'Book shipped to you'
      },
      {
        key: 'hard', peek: ["Hardcover, printed to order", "Sturdier, longer-lasting cover", "Shipped to your door"], label: 'Hard Copy', name: 'Coloring Book: Wherever She\u2019s Going, Hard Copy', badge: 'Hardcover', price: '$42.99', priceNote: 'shipped to you',
        coverImage: 'images/digitals/coloring-002-hardback-v2.jpg', coverName: 'Hard copy mockup',
        status: 'coming-soon', soonNote: 'Coming soon',
        headline: 'Pick a look, grab your markers, <em>and keep it for good</em>',
        lead: 'The same fashion coloring book as a hardcover, with a sturdier, longer-lasting cover, printed to order and shipped to you. The pages inside are the same as the paper copy.',
        includes: [
          'The full coloring book, printed as a hardcover',
          'Fashion looks to color, each one worn by three women',
          'Chapters for the office, dinner, the weekend and getaways',
          'Shoes, bags, jewelry and accessories to color on their own pages'
        ],
        cta: { label: 'Coming Soon', href: 'STRIPE_LINK_HERE' },
        meta: 'Book shipped to you'
      },
      {
        key: 'bundle', peek: ["Instant PDF to start today", "Softcover shipped to you", "Color today, hold it later"], label: 'Digital + Paper', name: 'Coloring Book: Wherever She\u2019s Going, Digital PDF + Paper Copy', badge: 'Best value', price: '$32.99', priceNote: 'shipped to you',
        coverImage: 'images/digitals/coloring-002-duo-v2.jpg', coverName: 'Digital PDF and softcover',
        status: 'coming-soon', soonNote: 'Coming soon',
        headline: 'Color today, <em>and hold it in your hands</em>',
        lead: 'Start coloring right away with the instant digital download, then hold the printed softcover when it arrives. The same book, both ways.',
        includes: [
          'The instant digital PDF',
          'The softcover paper copy, printed to order and shipped to you',
          'Fashion looks to color, each one worn by three women',
          'Chapters for the office, dinner, the weekend and getaways'
        ],
        cta: { label: 'Coming Soon', href: 'STRIPE_LINK_HERE' },
        meta: 'PDF instantly, book shipped to you'
      }
    ],
    cta: { label: 'Coming Soon', href: 'STRIPE_LINK_HERE' },
    meta: 'Instant delivery \u00b7 One-time payment'
  }
  ,{
    slug: 'coloring-book-both-editions',
    flow: true, flowFrom: 'From $12.99', /* the Locker Room: pick a book, then pick a copy */
    editionTabs: ['coloring-book', 'coloring-book-edition-002'], /* tabs on the page to preview each book on its own */
    seriesBlock: {
      numbered: false, two: true,
      eyebrow: 'Two books',
      title: 'Pick your <em>book</em>',
      intro: 'Each book is an instant digital PDF you can print or color on a tablet. Printed copies are coming soon. Want both? Choose Both Editions.',
      steps: [
        { href: 'digital-coloring-book.html', name: 'Fashion & Cocktails', price: '$14.99', text: 'Edition 001. Classic drinks, fashion illustrations and cocktail lore.' },
        { href: 'digital-coloring-book-edition-002.html', name: 'Wherever She\u2019s Going', price: '$12.99', text: 'Edition 002. Every look worn by three women.' }
      ]
    },
    chooseTitle: 'Get both editions', chooseSub: 'Both books in one order. The digital pair is ready now. Hardcovers are coming soon.',
    seoName: 'The Coloring Books: Locker Room', seoTitle: 'Coloring Books: Locker Room, Editions 001 + 002 | HerStyleVault', seoDesc: 'The Locker Room: HerStyleVault coloring books. Get Fashion & Cocktails (Edition 001) and Wherever She\u2019s Going (Edition 002) together as instant PDFs you can print or color on a tablet.',
    name: 'The Coloring Books: Locker Room',
    eyebrow: 'Locker Room \u00b7 Wind Down',
    category: 'windown', status: 'live', coverTone: 'stone',
    soonNote: 'Coming soon',
    soonCta: { label: 'Be the First to Know', href: 'contact.html?topic=Digital%20products&note=Please%20let%20me%20know%20when%20both%20coloring%20book%20editions%20are%20ready.' },
    coverImage: 'images/digitals/coloring-both-cover-v3.jpg',
    cardCover: 'images/digitals/coloring-series-cover-v3.jpg', /* the Locker Room collection cover, with room for new editions */
    previews: [
      {src:'images/digitals/cb-olive-martini-c.jpg', alt:'Sample page from Fashion & Cocktails, Edition 001: The Olive Martini scene'},
      {src:'images/digitals/cb2-burgundy-bossy-c.jpg', alt:'Sample page from Wherever She\u2019s Going, Edition 002: three women in the same zip-front top and pleated Bermuda shorts'},
      {src:'images/digitals/cb-heels-c.jpg', alt:'Sample page from Fashion & Cocktails, Edition 001: a pair of statement heels'},
      {src:'images/digitals/cb2-merlot-dinner-c.jpg', alt:'Sample page from Wherever She\u2019s Going, Edition 002: three women in fur-collar coats over ruched dresses'}
    ],
    short: 'The Locker Room collection: Fashion & Cocktails (Edition 001) and Wherever She\u2019s Going (Edition 002). Wind down with color.',
    headline: 'Wind down with color, <em>two editions</em>',
    lead: 'The Locker Room is the HerStyleVault coloring book collection. Edition 001, Fashion & Cocktails, pairs classic drinks with fashion illustrations. Edition 002, Wherever She\u2019s Going, puts every look on three women. Get both in one order, as instant PDFs or as hardcovers shipped to you.',
    includes: ['Edition 001, Fashion & Cocktails: seven cocktail chapters with fashion illustrations','Edition 002, Wherever She\u2019s Going: fashion looks, each one worn by three women','Digital PDFs you can print or color on a tablet'],
    steps: [
      ['Pick digital or hardcover', 'Both books come in the same order.'],
      ['Check out once', 'No account and no subscription.'],
      ['Start coloring', 'Download right away, or wait for your books to arrive.']
    ],
    faqs: [
      ['How do I get them?', 'Right after you pay, you land on a page with a download button for each book. Keep that page\u2019s link and you can download them again anytime. Hardcovers are coming soon.'],
      ['Is it for personal use?', 'Yes. It is for personal use only, not for resale, reproduction or distribution.']
    ],
    buyLabel: 'Choose Your Book',
    options: [
      {
        key: 'digital', peek: ["Both books as instant PDFs", "Cocktails and fashion looks", "Print them or color on a tablet"], label: 'Both Digital', name: 'The Coloring Books: Locker Room, Editions 001 + 002, Digital PDFs', badge: 'PDF', price: '$27.98', priceNote: 'one-time',
        coverImage: 'images/digitals/coloring-both-cover-v3.jpg', coverName: 'Editions 001 and 002',
        status: 'live',
        headline: 'Wind down with color, <em>two editions</em>',
        lead: 'The Locker Room is the HerStyleVault coloring book collection. Edition 001, Fashion & Cocktails, pairs classic drinks with fashion illustrations. Edition 002, Wherever She\u2019s Going, puts every look on three women. Both arrive as instant PDF downloads you can print or color on a tablet.',
        includes: [
          'Edition 001, Fashion & Cocktails: seven cocktail chapters with fashion illustrations',
          'Edition 002, Wherever She\u2019s Going: fashion looks, each one worn by three women',
          'Both as PDFs you can print or color on a tablet'
        ],
        cta: { label: 'Buy Now', href: 'https://buy.stripe.com/00weVe73Le94bY86GJ7kc0e' },
        meta: 'Instant delivery \u00b7 One-time payment'
      },
      {
        key: 'hard', peek: ["Two hardcover books", "Printed to order", "Shipped to your door"], label: 'Both Hardcovers', name: 'The Coloring Books: Locker Room, Editions 001 + 002, Hard Copies', badge: 'Hardcover', price: '$87.98', priceNote: 'shipped to you',
        coverImage: 'images/digitals/coloring-both-cover-v3.jpg', coverName: 'Both hardcovers',
        status: 'coming-soon', soonNote: 'Coming soon',
        headline: 'Both books, <em>hardcover</em>',
        lead: 'Both coloring books as sturdy hardcovers, printed to order and shipped to you.',
        includes: [
          'Edition 001 as a hardcover',
          'Edition 002 as a hardcover',
          'Shipped to your door'
        ],
        cta: { label: 'Coming Soon', href: 'STRIPE_LINK_HERE' },
        meta: 'Books shipped to you'
      }
    ],
    cta: { label: 'Coming Soon', href: 'STRIPE_LINK_HERE' },
    meta: 'Instant delivery \u00b7 One-time payment'
  }
];

/* fill the {$starter} / {$blueprint} / {$signature} price tokens used in the report text */
(function fill(o){
  if (typeof o === 'string' || o == null || typeof HSV_TIERS === 'undefined') return;
  Object.keys(o).forEach(function(k){
    var v = o[k];
    if (typeof v === 'string') o[k] = v.replace(/\{\$(starter|blueprint|signature)\}/g, function(m, t){ return HSV_TIERS.money(t); });
    else if (v && typeof v === 'object') fill(v);
  });
})(DIGITALS);

/* ---------- Catalog helpers ---------- */
var DIGITAL_CATEGORIES = {
  reports: { label: 'Style Reports', eyebrow: 'Style Report' },
  guides:  { label: 'Guides',        eyebrow: 'Guide' },
  windown: { label: 'Wind Down',     eyebrow: 'Wind Down' }
};
/* each product has its own page (digital-<slug>.html) so it can be found and shared; run scripts/build_product_pages.js after editing this file */
/* "Sample page from Fashion & Cocktails, Edition 001: ..." becomes "Edition 001 · Fashion & Cocktails", the label on a preview page */
function digitalBookTag(alt){ var m = /^Sample page from (.+?), (Edition \d+)/.exec(String(alt || '')); return m ? m[2] + ' \u00b7 ' + m[1] : ''; }
function digitalUrl(p){ return 'digital-' + p.slug + '.html'; }
function digitalCat(p){ return DIGITAL_CATEGORIES[p.category] || { label: 'Digital', eyebrow: 'Digital' }; }
function digitalSoon(p){ return p.status === 'coming-soon' || !!(p.cta && /STRIPE_LINK_HERE/.test(p.cta.href || '')); }
/* a product merged with one of its options (price, cover, previews, link and status of that option) */
function digitalView(p, i){
  var v = {}, o = (p.options && p.options[i || 0]) || {};
  Object.keys(p).forEach(function(k){ v[k] = p[k]; });
  Object.keys(o).forEach(function(k){ if (o[k] !== '' && o[k] != null) v[k] = o[k]; });
  if (p.options && !o.status) v.status = p.status;
  return v;
}
/* "Pairs well together": for each product option, two others that go with it. Keys are 'slug|option key'. */
var DIGITAL_PAIRS = {
  'wardrobe-detox-bundle|guide': [['wardrobe-detox-bundle','checklist'], ['wardrobe-detox-bundle','workbook']],
  'wardrobe-detox-bundle|checklist': [['wardrobe-detox-bundle','guide'], ['wardrobe-detox-bundle','workbook']],
  'wardrobe-detox-bundle|workbook': [['wardrobe-detox-bundle','planner'], ['wardrobe-detox-bundle','checklist']],
  'wardrobe-detox-bundle|planner': [['wardrobe-detox-bundle','workbook'], ['wardrobe-detox-bundle','guide']],
  'wardrobe-detox-bundle|complete': [['coloring-book','digital'], ['signature-style-report','blueprint']],
  'signature-style-report|starter': [['wardrobe-detox-bundle','workbook'], ['wardrobe-detox-bundle','planner']],
  'signature-style-report|blueprint': [['wardrobe-detox-bundle','workbook'], ['wardrobe-detox-bundle','planner']],
  'signature-style-report|signature': [['wardrobe-detox-bundle','workbook'], ['wardrobe-detox-bundle','planner']],
  'coloring-book|digital': [['signature-style-report','starter'], ['wardrobe-detox-bundle','checklist']],
  'coloring-book|paper': [['signature-style-report','starter'], ['wardrobe-detox-bundle','checklist']],
  'coloring-book|hard': [['signature-style-report','starter'], ['wardrobe-detox-bundle','checklist']],
  'coloring-book|bundle': [['signature-style-report','starter'], ['wardrobe-detox-bundle','checklist']],
  'coloring-book|digital2': [['coloring-book-edition-002','digital']],
  'coloring-book-edition-002|digital': [['coloring-book','digital'], ['signature-style-report','starter']]
};
function digitalPairs(p, key){
  var list = DIGITAL_PAIRS[p.slug + '|' + key] || [], out = [];
  list.forEach(function(pr){
    var prod = DIGITALS.filter(function(x){ return x.slug === pr[0]; })[0]; if (!prod || !prod.options) return;
    var idx = -1; prod.options.forEach(function(o, i){ if (o.key === pr[1]) idx = i; }); if (idx < 0) return;
    var v = digitalView(prod, idx); if (digitalSoon(v)) return;
    out.push({ name: v.name || prod.options[idx].label, price: v.price || '', img: v.coverImage || prod.coverImage || '', url: digitalUrl(prod) + '?opt=' + pr[1], badge: v.badge || '' });
  });
  return out;
}

/* everything that should appear on the site (live + coming soon); legacy live:false and status:'hidden' are skipped */
function visibleDigitals(){ return DIGITALS.filter(function(d){ return d.live !== false && d.status !== 'hidden'; }); }
function listedDigitals(){ return visibleDigitals().filter(function(d){ return !d.unlisted; }); }
var liveDigitals = visibleDigitals; /* older name, kept so nothing breaks */
function digitalAttr(t){ return String(t == null ? '' : t).replace(/<[^>]*>/g,'').replace(/&/g,'&amp;').replace(/"/g,'&quot;'); }

/* 4:5 cover: the product's own coverImage, or a generated editorial mockup (hairline frame, Cormorant type) */
function digitalCover(p, first){
  if (p.coverImage) return '<div class="vd-cover has-img"><img src="' + digitalAttr(p.coverImage) + '" alt="' + digitalAttr(p.coverName || p.name) + ' cover" ' + (first ? 'fetchpriority="high"' : 'loading="lazy"') + '></div>';
  var tone = p.coverTone || (p.category === 'guides' ? 'noir' : 'stone');
  return '<div class="vd-cover tone-' + (tone === 'noir' ? 'noir' : 'stone') + '" role="img" aria-label="' + digitalAttr(p.coverName || p.name) + ' cover">' +
    '<span class="vc-eyebrow">' + digitalCat(p).eyebrow + '</span>' +
    '<span class="vc-mid"><strong class="vc-title">' + (p.coverName || p.name) + '</strong><i class="vc-rule"></i>' + (p.coverSub ? '<span class="vc-sub">' + p.coverSub + '</span>' : '') + '</span>' +
    '<span class="vc-brand">HerStyleVault</span></div>';
}

/* shop-grid card: cover (opens the details page), title, short text, prices, a buy button and a small Details link.
   A product with options shows one button that opens a "which one?" chooser. */
/* live items to point to while something is coming soon */
function digitalLiveLinks(except){
  return listedDigitals().filter(function(d){ return d !== except && (d.chooseOnPage || !(d.options ? digitalSoon(digitalView(d, 0)) && digitalSoon(digitalView(d, 1)) : digitalSoon(d))); }).map(function(d){ return '<a href="' + digitalUrl(d) + '">' + digitalAttr(d.name.replace(/^The /, '')) + '</a>'; }).join(' &middot; ');
}
function digitalCard(p){
  var url = digitalUrl(p), opts = p.options, v0 = digitalView(p, 0);
  var allSoon = !!opts && !p.chooseOnPage && opts.every(function(o, i){ return digitalSoon(digitalView(p, i)); });
  var cover = '<a class="vd-media" href="' + url + '" aria-label="Details: ' + digitalAttr(p.name) + '">' + digitalCover(p.pick ? p : (p.cardCover ? { coverImage: p.cardCover, name: p.name, category: p.category } : (opts ? v0 : p))) + '</a>';
  var prices = '', buy;
  if (allSoon) {
    buy = '<span class="btn btn-primary is-disabled" aria-disabled="true">Coming Soon</span>' + (digitalLiveLinks(p) ? '<p class="vd-now">Want something now? ' + digitalLiveLinks(p) + '</p>' : '');
  } else if (opts) {
    var from = p.flowFrom || vdmFromPrice(p);
    if (from && from !== 'Coming soon') prices = '<p class="vd-prices"><span class="price">' + from + '</span></p>';
    buy = '<button type="button" class="btn btn-primary vd-buy" data-vd-choose="' + digitalAttr(p.slug) + '" aria-haspopup="dialog">' + (p.buyLabel || 'Buy Now') + '</button>';
  } else {
    var soon = digitalSoon(p);
    prices = p.price ? '<p class="vd-prices"><span class="price">' + p.price + (p.priceNote ? ' <small>' + p.priceNote + '</small>' : '') + '</span></p>' : '';
    buy = soon ? '<span class="btn btn-primary is-disabled" aria-disabled="true">Coming Soon</span>'
               : '<a class="btn btn-primary vd-buy" href="' + (p.cta && p.cta.href) + '">' + (p.buyLabel || (p.cta && p.cta.label) || 'Buy Now') + '</a>';
  }
  return '<div class="vd-card">' + cover + '<div class="vd-body"><div class="vd-toprow"><p class="vd-eyebrow">' + (p.eyebrow || digitalCat(p).eyebrow) + '</p><a class="vd-peek" href="' + url + '">See more <i aria-hidden="true">\u2192</i></a></div>' +
    '<h3 class="card-title">' + p.name + '</h3><p class="vd-desc">' + (p.short || '') + '</p>' + prices +
    '<div class="vd-actions">' + buy + '</div></div></div>';
}
/* The coloring books are a two-step flow: pick a book, then pick a copy. Step one is these cards; step two is the usual pop-up for that book. */
var DIGITAL_CHOOSERS = {
  'coloring-book-both-editions': {
    chooseEyebrow: 'The Locker Room \u00b7 Digital Coloring Books', chooseTitle: 'Which coloring book?', chooseSub: 'Pick a book, then choose your copy.',
    groups: [
      { slug: 'coloring-book', label: 'Edition 001', title: 'Fashion & Cocktails', blurb: 'Classic drinks, fashion illustrations and cocktail lore.', cover: 'images/digitals/coloring-book-cover-v2.jpg' },
      { slug: 'coloring-book-edition-002', label: 'Edition 002', title: 'Wherever She\u2019s Going', blurb: 'Every look worn by three women.', cover: 'images/digitals/coloring-edition-002-cover-v2.jpg' },
      { slug: 'coloring-book-both-editions', label: 'Both Editions', title: 'The Locker Room', blurb: 'Get both books in one order.', cover: 'images/digitals/coloring-both-cover-v3.jpg' }
    ]
  }
};
/* "Which one?" pop-up: opens from a card's Buy Now. One tab per version, a mini flip-through of its pages, the price, Buy and More details. */
var vdm = null, vdmFrom = null;
function vdmBuild(){
  var d = document.createElement('div'); d.className = 'vdm'; d.hidden = true; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'vdmT');
  d.innerHTML = '<div class="vdm-back" data-vdm-close></div><div class="vdm-box" tabindex="-1"><button type="button" class="vdm-x" data-vdm-close aria-label="Close">&times;</button>' +
    '<p class="vdm-eye" id="vdmE"></p><h2 class="vdm-t" id="vdmT"></h2><p class="vdm-sub" id="vdmS"></p>' +
    '<div class="vdm-groups" id="vdmGroups" hidden></div>' +
    '<button type="button" class="vdm-backlink" id="vdmBack" hidden>&larr; All coloring books</button>' +
    '<div class="vdm-tabs" id="vdmTabs" role="group"></div><p class="vdm-note" id="vdmNote" hidden></p>' +
    '<div class="vdm-pane"><div class="vdm-media"><div class="vdm-stage" id="vdmStage"></div><div class="vdm-nav"><button type="button" id="vdmPrev" aria-label="Previous page">&larr;</button><span id="vdmCount"></span><button type="button" id="vdmNext" aria-label="Next page">&rarr;</button></div></div>' +
    '<div class="vdm-info" id="vdmInfo"></div></div></div>';
  document.body.appendChild(d); return d;
}
function plainText(t){ return String(t || '').replace(/<[^>]*>/g, ''); }
function vdmFindDigital(slug){ return DIGITALS.filter(function(x){ return x.slug === slug; })[0]; }
function vdmFromPrice(p){ var n = []; (p.options || []).forEach(function(o, i){ var v = digitalView(p, i); if (!digitalSoon(v)) { var m = String(v.price || '').match(/[\d.]+/); if (m) n.push(parseFloat(m[0])); } }); return n.length ? 'From $' + Math.min.apply(null, n).toFixed(2).replace(/\.00$/, '') : 'Coming soon'; }
/* step one of the coloring flow: pick a book */
function vdmGroups(c, from){
  if (!vdm) vdm = vdmBuild();
  vdmFrom = from; var q = function(i){ return vdm.querySelector(i); };
  q('#vdmE').textContent = c.chooseEyebrow || ''; q('#vdmT').textContent = c.chooseTitle || 'Which one?'; q('#vdmS').textContent = c.chooseSub || '';
  q('#vdmTabs').hidden = true; q('#vdmNote').hidden = true; q('#vdmBack').hidden = true; q('.vdm-pane').hidden = true;
  var g = q('#vdmGroups'); g.hidden = false;
  g.innerHTML = c.groups.map(function(x, i){ var p = vdmFindDigital(x.slug) || {};
    return '<button type="button" class="vdm-group" data-g="' + i + '"><span class="vdm-gimg"><img src="' + digitalAttr(x.cover) + '" alt=""></span><span class="vdm-gtx"><i>' + x.label + '</i><b>' + x.title + '</b><small>' + x.blurb + '</small><em>' + vdmFromPrice(p) + ' <span aria-hidden="true">&rarr;</span></em></span></button>'; }).join('');
  g.onclick = function(e){ var b = e.target.closest('.vdm-group'); if (!b) return; var p = vdmFindDigital(c.groups[+b.getAttribute('data-g')].slug); if (p) vdmOpen(p, from, null, function(){ vdmGroups(c, from); }); };
  vdm.hidden = false; document.documentElement.classList.add('vdm-open'); q('.vdm-box').scrollTop = 0; q('.vdm-x').focus();
}
function vdmOpen(p, from, optKey, back){
  if (!vdm) vdm = vdmBuild();
  var q = function(i){ return vdm.querySelector(i); };
  q('#vdmGroups').hidden = true; q('.vdm-pane').hidden = false; q('#vdmTabs').hidden = false; q('#vdmNote').hidden = true; q('#vdmBack').hidden = true;
  vdmFrom = from;
  var allOpts = p.options || [], noteText = '';
  if (back) { /* inside the coloring flow: only show the copies you can get today */
    var live = allOpts.filter(function(o, i){ return !digitalSoon(digitalView(p, i)); });
    if (live.length && live.length < allOpts.length) { p = Object.assign({}, p, { options: live }); noteText = 'Printed copies are coming soon.'; }
  }
  var opts = p.options || [], cur = -1, slides = [], at = 0;
  var url = digitalUrl(p);
  q('#vdmE').textContent = back ? (p.eyebrow || '') : (p.chooseEyebrow || p.eyebrow || '');
  q('#vdmT').textContent = back ? 'Choose your copy' : (p.chooseTitle || 'Which one would you like?');
  q('#vdmS').textContent = back ? plainText(p.name) + '. Flip through a few pages, then pick.' : (p.chooseSub || 'Flip through the pages, then pick the one for you.');
  if (back) { var bk = q('#vdmBack'); bk.hidden = false; bk.onclick = back; }
  if (noteText) { var nt = q('#vdmNote'); nt.textContent = noteText; nt.hidden = false; }
  if (opts.length < 2) q('#vdmTabs').hidden = true;
  function slide(n){
    at = Math.max(0, Math.min(slides.length - 1, n));
    Array.prototype.forEach.call(q('#vdmStage').children, function(w, k){ w.hidden = k !== at; });
    q('#vdmCount').textContent = slides.length > 1 ? (at + 1) + ' / ' + slides.length : '';
    q('#vdmPrev').disabled = at === 0; q('#vdmNext').disabled = at >= slides.length - 1;
    q('#vdmPrev').parentNode.style.visibility = slides.length > 1 ? 'visible' : 'hidden';
  }
  function pick(i){
    cur = i; var o = opts[i], v = digitalView(p, i), soon = digitalSoon(v);
    Array.prototype.forEach.call(q('#vdmTabs').children, function(b, k){ b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); });
    slides = [{ html: digitalCover(v) }].concat((v.previews || []).map(function(x){ return { img: x.src, alt: x.alt || '', locked: !!x.locked }; }));
    q('#vdmStage').innerHTML = slides.map(function(sl, k){
      return '<div class="vdm-slide' + (sl.img && !/detox-app-|detox-how-to-buy/.test(sl.img) ? ' wm' : '') + '"' + (k ? ' hidden' : '') + '>' + (sl.html || ('<img src="' + digitalAttr(sl.img) + '" alt="' + digitalAttr(sl.alt) + '" loading="lazy">')) + ((sl.img && p.slug === 'coloring-book-both-editions' && digitalBookTag(sl.alt)) ? '<span class="dg-booktag">' + digitalAttr(digitalBookTag(sl.alt)) + '</span>' : '') + (sl.locked ? '<span class="vdm-lock"><b>Preview only</b>The full page unlocks after you buy</span>' : '') + '</div>';
    }).join('');
    var bullets = (v.peek || v.includes || []).slice(0, 4).map(function(t){ return '<li>' + digitalAttr(t) + '</li>'; }).join('');
    var buy;
    if (soon) buy = '<span class="btn btn-primary is-disabled" aria-disabled="true">Coming soon</span>';
    else if (p.chooseOnPage) buy = (window.HSV_TIERS && HSV_TIERS.valid(o.key) && !HSV_TIERS.live(o.key)) ? '<span class="btn btn-primary is-disabled" aria-disabled="true">Opens soon</span>' : '<a class="btn btn-primary" href="color-style-analysis.html?tier=' + o.key + '">Start my report</a>';
    else buy = '<a class="btn btn-primary" href="' + v.cta.href + '">Buy now</a>';
    q('#vdmInfo').innerHTML = (v.badge ? '<em class="vdm-badge">' + digitalAttr(v.badge) + '</em>' : '') + '<h3 class="vdm-name">' + (v.name || o.label) + '</h3>' +
      (v.price ? '<p class="vdm-price">' + v.price + (v.priceNote ? ' <small>' + v.priceNote + '</small>' : '') + '</p>' : '') +
      (o.blurb ? '<p class="vdm-blurb">' + digitalAttr(o.blurb) + '</p>' : '') + (bullets ? '<ul class="vdm-list">' + bullets + '</ul>' : '') +
      '<div class="vdm-acts">' + buy + '<a class="btn btn-secondary" href="' + (o.url || (url + '?opt=' + o.key)) + '">More details</a></div>';
    slide(0);
  }
  q('#vdmTabs').setAttribute('aria-label', p.chooseTitle || 'Choose a version');
  q('#vdmTabs').innerHTML = opts.map(function(o, i){ var v = digitalView(p, i); return '<button type="button" class="vdm-tab" data-i="' + i + '" aria-pressed="false"><b>' + digitalAttr(o.label) + '</b>' + (v.price ? '<i>' + v.price + '</i>' : '') + '</button>'; }).join('');
  q('#vdmTabs').onclick = function(e){ var b = e.target.closest('.vdm-tab'); if (b) pick(+b.getAttribute('data-i')); };
  q('#vdmPrev').onclick = function(){ slide(at - 1); }; q('#vdmNext').onclick = function(){ slide(at + 1); };
  var x0 = null, st = q('#vdmStage');
  st.ontouchstart = function(e){ x0 = e.touches[0].clientX; };
  st.ontouchend = function(e){ if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) slide(at + (dx < 0 ? 1 : -1)); x0 = null; };
  var first = 0; if (optKey) opts.forEach(function(o, k){ if (o.key === optKey) first = k; });
  vdm.hidden = false; document.documentElement.classList.add('vdm-open');
  pick(first); vdm.querySelector('.vdm-box').scrollTop = 0; vdm.querySelector('.vdm-x').focus();
}
function vdmClose(){
  if (!vdm || vdm.hidden) return; vdm.hidden = true; document.documentElement.classList.remove('vdm-open');
  if (vdmFrom && vdmFrom.focus) { try { vdmFrom.focus(); } catch (e) {} }
}
document.addEventListener('click', function(e){
  var t = e.target; if (!t.closest) return;
  var b = t.closest('[data-vd-choose]');
  if (b) { var key = b.getAttribute('data-vd-choose'), fl = DIGITAL_CHOOSERS[key]; if (fl) { e.preventDefault(); vdmGroups(fl, b); return; } var p = vdmFindDigital(key); if (p) { e.preventDefault(); vdmOpen(p, b, b.getAttribute('data-vd-opt')); } return; }
  if (t.closest('[data-vdm-close]')) vdmClose();
});
document.addEventListener('keydown', function(e){
  if (!vdm || vdm.hidden) return;
  if (e.key === 'Escape') { vdmClose(); return; }
  if (e.key === 'ArrowRight') { var n = vdm.querySelector('#vdmNext'); if (n && !n.disabled) n.click(); }
  else if (e.key === 'ArrowLeft') { var pv = vdm.querySelector('#vdmPrev'); if (pv && !pv.disabled) pv.click(); }
  else if (e.key === 'Tab') { /* keep focus inside the pop-up */
    var f = Array.prototype.filter.call(vdm.querySelectorAll('button, a[href]'), function(x){ return !x.disabled && x.offsetParent !== null; });
    if (!f.length) return; var i0 = f.indexOf(document.activeElement);
    if (e.shiftKey && i0 <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i0 === f.length - 1) { e.preventDefault(); f[0].focus(); }
  }
});

/* compact card for "More From Vault Digitals": small cover, title, price, hover "Discover" */
function digitalMini(p){
  var soon = p.options ? digitalSoon(digitalView(p, 0)) && digitalSoon(digitalView(p, 1)) : digitalSoon(p);
  var inner = '<div class="vd-thumb">' + digitalCover(p.cardCover ? { coverImage: p.cardCover, name: p.name, category: p.category } : (p.options ? digitalView(p, 0) : p)) + '<span class="vd-hover" aria-hidden="true">Discover</span></div>' +
    '<div class="vd-mini-body"><p class="vd-eyebrow">' + (p.eyebrow || digitalCat(p).eyebrow) + '</p><h3 class="card-title">' + p.name + '</h3>' +
    '<p class="vd-mini-meta">' + (digitalView(p, 0).price ? '<span class="price">' + digitalView(p, 0).price + '</span>' : '') + (soon ? '<span class="vd-badge">Coming Soon</span>' : '<span class="vd-go">Discover \u2192</span>') + '</p></div>';
  return '<a class="vd-mini' + (soon ? ' is-soon' : '') + '" href="' + digitalUrl(p) + '">' + inner + '</a>';
}

/* Cut-off descriptions open when tapped (shared helper in site.js, no label) */
function digitalMore(root){ if (window.hsvTapMore) window.hsvTapMore(root); }

/* preview pages: no right-click, drag or long-press save */
document.addEventListener('contextmenu', function(e){ if (e.target && e.target.closest && e.target.closest('.dg-stage, .vdm-stage, .vdm-slide, .ph-row')) e.preventDefault(); });
document.addEventListener('dragstart', function(e){ if (e.target && e.target.closest && e.target.closest('.dg-stage, .vdm-stage')) e.preventDefault(); });
