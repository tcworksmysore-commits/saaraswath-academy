# Saaraswath website: STATUS / build brief

Goal: the best IAS/KAS academy website in Karnataka, built to **generate leads**. Budget: zero (only a domain later).
Project: `E:\WEB SITES\SAARASWATH-ACADEMY-main\SAARASWATH-ACADEMY-main` (Vite + React 18 + react-router, plain CSS).

## Done (phase 0, 2026-11-25)
- GitHub account **tcworksmysore-commits**; repo `tcworksmysore-commits/saaraswath-academy` (public).
  Remote: `https://tcworksmysore-commits@github.com/...` (this PC also has another cached GitHub login: nagalingeshwara1963-design; don't use it).
  Push needs the interactive sign-in; if a push fails with "terminal prompts disabled", run it with `run_in_terminal`.
- `.github/workflows/deploy.yml` builds `client/` and deploys to GitHub Pages on each push to main.
  **Pages source must be set to "GitHub Actions"** (repo Settings → Pages). Live URL: https://tcworksmysore-commits.github.io/saaraswath-academy/
- vite base = `/saaraswath-academy/` (override with env `VITE_BASE=/`). SPA 404 redirect: `client/public/404.html` (pathSegmentsToKeep=1).
- **Planned domain: saaraswathmysore.in** (already printed on their YouTube; NOT registered yet). When bought: VITE_BASE=/,
  pathSegmentsToKeep=0, add `client/public/CNAME`, fix sitemap.xml/robots.txt/canonical/og URLs (they currently say saaraswathacademy.com, which is wrong).

## Real contact data (use everywhere; constants.js is the single source)
- Phones: 7619415566 (also WhatsApp), 7348845454, 7619615566
- Display email: srisaaraswath@gmail.com (keep). **Lead alerts go to saaraswath.mysore@gmail.com.**
- Address: No. 608, 1st Floor, P & T Block, Near Gnanaganga PU College, Panchamantra Road, Kuvempunagar, Mysuru 570023
- Maps: https://maps.app.goo.gl/HsmnvRnqMMPBs4c49
- Instagram https://instagram.com/saaraswath.mysore · Facebook https://facebook.com/SaaraswathAcademyMysore
- YouTube https://www.youtube.com/@Saaraswath.Mysore · Telegram https://t.me/saaraswath
- Founder: Dr. Vasanth Kumar N; founded 2019. Courses: UPSC CSE, KPSC KAS, PSI/PC, 3-yr degree foundation, Kannada literature optional.

## Phase 1 done (2026-11-25)
- Leads: `services/enquiryService.js` POSTs (no-cors, form-encoded) to `LEAD_URL` (= env `VITE_LEAD_URL`, set as a repo
  Actions variable or hard-code in constants.js). `google-apps-script/Code.gs` + `SETUP.md` written; **user must deploy it and send the /exec URL**.
  Until then forms show success but only console.warn the lead (no data lost to localStorage any more, but none delivered either).
- One form for the whole site: `components/common/LeadForm.jsx` (short/full/brochure). `Enquire.jsx` = global modal
  (`openEnquiry({course, variant})`) + mobile bottom bar (Call/WhatsApp/Enquire) + desktop WhatsApp button. Brochure links are gated.
- New design layer `styles/site.css` (bright navy+gold); new Navbar (top strip w/ 3 phones + socials), Footer, Home, Contact (Maps embed).
  Old home components / old forms / MobileMenu / api.js / validators deleted.
- Images → WebP (38.4 → 6.2 MB), brochure 36 → 5.4 MB. SEO: meta, canonical, JSON-LD EducationalOrganization+LocalBusiness, sitemap, robots.
- History was restarted slim (old 60 MB commits kept locally on branch `backup-before-slim`).

Live and checked on mobile 2026-11-25: https://tcworksmysore-commits.github.io/saaraswath-academy/ (pushes work; slow link → push big files in small commits).

## Phase 2 (user request 2026-11-25, verbatim gist): "landing pages for all the courses and many more; everything very nice,
aimed at leads and convincing a visitor this is the best academy; NO bold statements, simple, humble, nicer, more convincing;
best SEO; very nice articles + recent updates; should top Google; whoever clicks should become a student; do whatever it takes."
1. **Pre-render every route to static HTML** (SEO blocker: on GitHub Pages deep links are served with HTTP 404 via 404.html). E.g. a
   post-build script rendering each route (react-dom/server + StaticRouter, or vite-plugin-prerender style) into dist/<route>/index.html
   with its own <title>, description, canonical, JSON-LD (Course, FAQPage, BreadcrumbList, Article). Keep 404.html only for unknown paths.
2. **Course landing pages** (one per course + local-intent pages: "IAS coaching in Mysuru", "KAS coaching in Mysuru", "PSI coaching Mysuru",
   "UPSC foundation for degree students", Kannada optional), each: humble hero + form above fold, who it's for, syllabus/what you get,
   batch/timing/mode, mentor, results, FAQ, fee CTA ("Get fee details"), WhatsApp. Tone: calm, specific, honest; no superlatives/claims
   ("best", "top", "guaranteed", "360-degree", "high selection rate", "All-India benchmarking" in constants.js must go).
3. **Articles / updates section** (/articles, markdown or JS data): strategy guides, KPSC/UPSC exam notifications & dates, syllabus,
   booklists, Karnataka current affairs. Accurate facts only (verify dates/notifications on official sites upsc.gov.in / kpsc.kar.nic.in);
   each article ends with a soft counselling CTA. Plan an easy way for the academy to add posts later.
4. Restyle the inner pages (UPSC, KAS, About, Courses, Faculty, Achievements, Gallery, Admissions) to site.css; rewrite boastful copy.
5. /study-materials: lists fake "official question papers" (all download the brochure) with made-up counts → fix or remove.
6. Local SEO checklist for the user: Google Business Profile (link the site, posts, reviews), Search Console + sitemap submit, Bing.
7. Build, check mobile + desktop, push in small commits, verify live. Lead URL still pending from the user (SETUP.md).

## Phase 2 done (2026-11-25)
- **Pre-render:** `npm run build` = vite build + SSR build of `src/entry-server.jsx` + `scripts/prerender.mjs`, which writes
  `dist/<route>.html` and `dist/<route>/index.html` for every route in `ROUTES` (entry-server.jsx), injects title/description/
  canonical/og + JSON-LD (Breadcrumb, Course, FAQPage, Article) from `<SEO>` (headStore), writes `sitemap.xml` and a noindex `404.html`.
  main.jsx hydrates. New route → add it to App.jsx AND to ROUTES.
- **Landing pages** from `src/data/courses.js` (template `pages/CourseLanding.jsx`): /ias-coaching-in-mysuru, /kas-coaching-in-mysuru,
  /psi-coaching-in-mysuru, /upsc-foundation-course-for-degree-students, /kannada-literature-optional-coaching. Old /upsc, /kas,
  /courses/<id> render the same page with canonical → landing.
- **Articles** in `src/data/articles.js` (markdown body; how-to-add note at top), /articles + /articles/<slug>. 7 posts. Exam facts came
  from news reports (upsc.gov.in 403, kpsc site unreachable to the bot); articles say "confirm on official site". Fact sheet:
  side-session notes `exam_facts.md`. KAS 2026 = 319 posts, prelims 15 Nov 2026; UPSC CSE 2027: notif 13 Jan, prelims 23 May, mains 20 Aug 2027.
- Inner pages rewritten on site.css (shared blocks in `components/common/Blocks.jsx`); boastful copy removed; "demo class" promises
  removed (user chose free counselling call as the offer); timings shown generically (user choice). /study-materials → /free-resources
  (official links only). Old components/services deleted.
- `LOCAL_SEO_CHECKLIST.md` for the user (GBP, reviews, Search Console, Bing, citations).
- Still pending from the user: Apps Script lead URL (SETUP.md), Search Console verification tag, domain, verified results/review count.

## Phase 3 design polish done (2026-11-25)
User choices: hero = photo collage (place photo + founder portrait), serif display headings (Fraunces), generic
"How a batch runs" strip, desktop slim sticky CTA bar after the hero.
- New `components/common/Visual.jsx` (PhotoStack, Photo/PHOTOS, Timeline, Flow, FacultyRow, Testimonial, GalleryStrip,
  StickyCta, MoreLink) + `styles/polish.css` (loaded after site.css). Light photos in `public/images/web/` (720/420 WebP,
  faculty avatars `av-*.webp` 128px).
- Course landings: collage hero, varied icons per card, exam-stage timeline, navy "how a batch runs" strip, framed mentor,
  teaching-team avatars, testimonial (+ achievers), gallery strip, sticky CTA (desktop).
- Home: collage hero (academy front), team + gallery section. `PageHero` takes `photo` (framed tilted card) on all inner
  pages incl. Contact; Admissions steps = vertical timeline; card hovers, floating gallery cards, footer gold rule.
- Fixed: header was not sticky (overflow-x: hidden on html/body) → `overflow-x: clip`.
- Motion: CSS only (load rise + scroll reveal where `animation-timeline` is supported); reduced-motion turns it off.
- Checked 375 + 1280, built pages hydrate with no console errors, no horizontal scroll.

## Phase 4 design round 2 done (2026-11-25)
User feedback: "tilted image not good… refer the best website in this category". Research note (Vision, Drishti, Vajiram,
Insights, NEXT IAS, ForumIAS): side-session notes `design_round2_findings.md`. User choices: big photo + mentor card hero,
all 4 upgrades, inner heroes text-left/photo-right, **clean sans headings** (Fraunces removed; `--font-display` = Plus Jakarta Sans 800).
- No tilt anywhere: PhotoStack = one straight framed photo, location pill top-right, mentor pill card (founder face + name)
  over the lower-left corner; `.ph-pic`, `.f-portrait`, `.gthumb`, gallery `.pic` all straight.
- New in Visual.jsx: `ExamTiles` (Home, under hero), `ResultsStrip` (achievers as portrait cards, moved right after the exam
  tiles), `CallbackCard` (mid-page on Home + every course landing, reuses LeadForm), `VideoCard`/`VideoPair` (poster first,
  video loads only on tap).
- Course landings: "Right for you if / You may want to wait if" (`waitIf` in data/courses.js), call-back card, videos in "Where you will study".
- Videos from the user's promo reels (`E:\Naveen things\Edits`): `public/videos/campus-tour.mp4` (6.9 MB, 480p) and
  `mentor-talk.mp4` (3.6 MB, Sri Narasimha Murthy) + WebP posters. Also on /gallery. The third reel (Navodaya/Sainik
  school entrance, "SINCE 2016", Oct 12 date) was NOT used: not a listed course, and it conflicts with "since 2019".
- Founding year confirmed by the user: **2019** (the "SINCE 2016" in the Navodaya reel is not used on the site).

## Phase 5 plan (audit 2026-11-25, `WEBSITE_AUDIT.md`; user: "you decide best")
User feedback on Phase 4: "not nice fonts and design, the previous was better" (hero: heavy 800 Jakarta, gold highlighter strip,
gaps before "," and ".", tiny faint Kannada line). User answers: look = Claude chooses a premium one; build order = Claude decides;
fees = honest line, no numbers; results cards = keep as they are (do not change names/honorifics/cards).
**5a (next chat, Opus for design):**
1. Premium type: Fraunces (600, normal tracking) for display headings + Plus Jakarta Sans body; plain accent colour, no highlighter;
   fix the punctuation gaps; Kannada hero line 18-20px, darker. Check 375 + 1280, show the user a screenshot.
2. Form + CTA trust (audit 1.1-1.3, 2.2, 2.4): main CTA "Get a call back"; "what happens next" 3 steps; privacy line "One call from
   76194 15566. No marketing SMS, number never shared"; How to reach you (Call/WhatsApp/Visit) + best time; **while LEAD_URL is
   empty, the form opens WhatsApp with the details prefilled** so no lead is lost. Fees FAQ/CTA = honest line ("Fees depend on batch
   and mode; we tell you the exact fee on the first call, no visit needed").
3. Mobile hero: two buttons above the fold, smaller photo. Speed: preload hero img + fetchpriority, self-host fonts, favicon
   413 KB -> <10 KB, 1200x630 og share images + summary_large_image, 4 missing alts.
4. Build, check, push small commits, verify live.
**5b later:** Kannada /kn/ pages + hreflang; content engine (exam calendar 2027, monthly Karnataka CA, KAS syllabus/booklist PDFs).
Academy to-dos (Apps Script URL, domain, GBP, reviews, photos, hours, batch dates): list in WEBSITE_AUDIT.md.

## Phase 5a done (2026-11-25, commits a944ec5, 866cb87, 9785094)
- **Type:** `--font-display` = Fraunces 600 (headings, course/article h3, footer h4, sticky bar), body Plus Jakarta Sans.
  Fonts are self-hosted via `@fontsource/*` (imported in `main.jsx`, latin + Kannada subsets only); the Google Fonts links are gone.
  Hero `em` = plain accent colour `--accent-ink` #9a6a00 (no highlighter, no padding, so no gap before "," or "."). Kannada hero line 19px (18px phone), navy.
- **Form (`LeadForm.jsx`):** button "Get a call back"; chips "How should we reach you?" (Call / WhatsApp only / I will visit) and
  "Best time" (Morning / Evening / Weekend), sent inside `message` (so `Code.gs` columns are unchanged); 3-step "what happens next"
  under the form and on the thank-you screen; privacy line "One call from 76194 15566. No marketing SMS, and your number is never
  shared." + Privacy link. **While `LEAD_URL` is empty, submit opens WhatsApp with all details prefilled** and the thank-you screen
  asks the visitor to tap Send. Once the Apps Script URL is set, it posts to the sheet and WhatsApp is only an optional button.
- **CTA wording:** "Get a call back" (form/modal/header/menu/bands/sticky bar) + "WhatsApp us"; "Get fee details" kept. Fee FAQ
  everywhere: "Fees depend on the batch and mode. We tell you the exact fee on the first call, so no visit is needed." No numbers.
- **Phone hero:** `HeroCtaM` (Visual.jsx) shows "Get a call back" (#enquire) + "WhatsApp us" under the lead text below 960px;
  hero photo 16:9 on phones. Both buttons sit above the fold at 375x812.
- **Speed/share:** SEO takes `preload` (hero photo key) and `image` (og name); prerender writes a `<link rel=preload as=image
  imagesrcset fetchpriority=high>` and the per-page og:image; eager `<Photo>` has fetchpriority=high. favicon.ico 413 KB -> 5 KB,
  `apple-touch-icon.png` 180px. Share images `public/images/og/{home,ias,kas,psi,foundation,optional}.jpg` (1200x630, made by
  `client/scripts/make_og.py`, rerun it if titles/photos change), `summary_large_image`. Alt text on logos + video posters.
- Results/achiever cards untouched. Checked 375 + 1280 on the built site: no console errors, no horizontal scroll, form WhatsApp
  fallback tested (prefilled text correct).
- Not done (next): navbar/footer logo still loads the 98 KB `academy-logo-tight.webp` at 44px (make a 96px version); inner-page
  heroes do not preload their photo yet.

## Phase 5b-order done (2026-11-25, commit 86abfe3)
User: "the teachers should come after the students... then the courses". User choices: founder + all 10 teachers; Home only
(course landings unchanged); merge the academy videos/photos/YouTube into one section.
- Home order now: hero -> exam tiles -> results (`ResultsStrip`, cards untouched) -> **Your teachers** -> courses -> why Saaraswath
  -> call-back card -> inside the academy (2 videos + photo strip + gallery/YouTube/Telegram buttons) -> articles -> FAQ -> CTA band.
- New `Teachers` in Visual.jsx (CSS `.mentor`, `.tgrid`, `.tcard` in polish.css): large founder "Your mentor" card (photo, title,
  existing experience + bio lines, call-back button) + "Subject teachers" portrait cards (name, subject, role; no years), 2 per row on
  phones, 5 on desktop. The old founder section, `FacultyRow` strip on Home and the big YouTube player block are gone (`FacultyRow`
  is still used on course landings).
- `images/faculty/sri-sandhya-g-s.webp`: bottom 15% cropped to remove a passport name/date stamp (shows on /faculty too).
- Checked 375 + 1280 on the built site: no console errors, no horizontal scroll.

## Phase 5c done (2026-11-25, commits fdcbd66, b484291)
User: "the teachers, slidable single bar... circle pop... do other things also nicely". Choices: founder card stays above;
swipe + arrows (no auto-slide); name + subject under each circle; polish = "you decide".
- **Teacher row (`TeacherRow` in Visual.jsx, CSS `.trow-wrap/.trow/.tcir` in polish.css):** one scroll-snap row, touch/trackpad
  native, mouse drag, 44px prev/next arrows from 860px (hidden at the ends), edge fade, gold ring, lift on hover, staggered pop-in
  the first time it scrolls into view (skipped if already in view or prefers-reduced-motion). Circles 104px phone / 132px desktop.
- **Circle crops:** `client/scripts/make_circles.py` makes 320px `public/images/web/tc-<faculty file>.webp` (per-photo crop
  overrides in `FIX`; no face detector in this OpenCV build). Rerun it when a faculty photo changes. Also used by `FacultyRow`
  (course landings) and the /faculty cards (now round, ringed, Fraunces names, subject colour `--accent-ink` for contrast).
- **Polish:** 40px+ tap areas on breadcrumbs, footer links/brochure button, form fine print, contact links (negative margins, no
  layout shift); why-cards, form title and "Prefer to talk first?" now Fraunces; header/footer logo -> `academy-logo-120.webp` (5 KB).
- The f64d007 Pages deploy had failed at `deploy-pages` (build fine, transient); the 5c push redeployed everything.
- Checked 375 + 1280 on the built site (home, courses, IAS/KAS landings, faculty, about, contact, articles): no console errors,
  no horizontal scroll. Not done: inner-page heroes still do not preload their photo.

## Phase 5d done (2026-11-25, commits 4cdfaa3, 494bd11, bfc2aef)
User: "this beard guy, too down, fix it ... do the best seo optimization as possible". Answers: keep github.io (no domain yet),
no Search Console code yet, no GBP link/hours (never guess hours), Kannada phrase in descriptions (no /kn/ pages).
- **Raghu circle:** `FIX['sri-raghu-m-raj.webp'] = (0.505, 0.325, 0.5)`; face now centred and the same size as the other 9.
- **Schema:** index.html has `WebSite` + `EducationalOrganization/LocalBusiness` with `@id` `<site>/#org` (NAP, founder `#founder`,
  knowsLanguage en/kn, photo images; `priceRange` removed). SEO.jsx: `founderLd()` (Person, on /about + /faculty), Course with
  Place+PostalAddress location and instructor, Article with og image 1200x630 + inLanguage, `ORG` refs carry the `@id`.
- **Head:** per-page twitter:title/description/image and og:type (`type="article"` on articles); 404 has no canonical/og:url;
  titles auto-shorten to <= 65 chars (brand suffix "| Saaraswath Academy Mysuru", then "| Saaraswath Academy", then none).
- **CWV:** `PageHero` registers its photo in `headStore.preload` during pre-render (with its own sizes), so every inner hero is
  preloaded with fetchpriority=high. SEO `preload` is now `{k, sizes}` internally (pages still pass the key string).
- **Copy:** local-intent titles/descriptions on all pages (Kuvempunagar, Mysuru); Kannada lines (from the on-page `kn` text) in the
  Home + 5 landing descriptions. Landing title first segments unchanged (they are reused as link labels).
- **Headings:** LeadForm title + thank-you and footer column titles are `h2` (CSS selectors moved, sizes unchanged); /articles cards
  are `h2.h3`. Audit: every route has one h1, no level skips, no img without alt, all JSON-LD parses.
- **Links:** /faculty has "Courses they teach" chips to the 5 landings; faculty photos have descriptive alts.
- **sitemap:** lastmod = article date; /articles = newest article; other pages = build date.
- Left as is (rules): "Best time" form chip; one achiever quote says "top rank" (results cards are not to be changed).
- Audit script used: side-session notes `seo_audit.mjs` (`node seo_audit.mjs client/dist`).
- User to-dos for SEO: verify Search Console (HTML tag) and submit sitemap.xml; create/claim the Google Business Profile with the
  same NAP and link the site; then send the GBP link + real hours to add to the schema.

## Phase 6 done (2026-12-14, commits 85a6d85, 750eecf, 21aa2ef)
- **Visiting faculty** (`VISITING_FACULTY` in constants.js): Sri Hariprasad (26 yrs, S&T + Current Affairs), Smt Gayathri (35 yrs,
  Polity, Economy, Communication), Sri Mahanthesh G J (M.Sc, B.Ed, KSET; 10 yrs, General Science). Photos = user-supplied edits
  (Downloads "Warm Portrait with Yellow Shirt.png", "Elegant Blue Saree Portrait.png") cut out to white bg with rembg (isnet-general-use).
  Shown in the Home teacher row (tag "Visiting faculty") and a "Visiting faculty" section on /faculty.
- Sri Narasimha Murthy first in INITIAL_FACULTY (= second after the founder), role "Mentor and Coordinator" (`lead` tag in the row).
- `LoopRow` (Visual.jsx): endless gliding row (items rendered twice, scroll wraps), pauses on hover/touch, swipe/drag/arrows.
  Used for Home teachers and Home results (`ResultsStrip loop`).
- Hero chip "Mentorship by Dr. Vasanth Kumar N and team"; header logo 58px / name 23px (phone button hidden < 1340px so the menu fits);
  floating "Home" button (bottom-left) on course landings; form: name letters only, phone digits only.
- Contact: "Follow us" centred; `.soc a` padding fix (icons were pushed off-centre); map embed now points at the address (the old
  query showed Google's "Sri Saaraswath Library" listing).
- Articles: 5 PIB-based current-affairs posts (107th Amendment/delimitation, HDI 0.700, BBNJ, Sagarmala 2.0, early-Dec roundup) +
  4 guides (using PIB, answer writing, timetable, newspaper). pib.gov.in blocks bots: read it in Chrome (PressReleasePage.aspx?PRID=...).
  Markdown.jsx now supports `1.` lists and `*italic*`.
- Idea for later: a monthly current-affairs post from PIB Backgrounders (same format) keeps the articles fresh for Google.

## Phase 7 brief (user 2026-12-14): full professional redesign for leads. SHOW LOCALLY, NO PUSH until the user approves.
User (gist): "rethink the whole layout and structure, the best professional way; lead generating in every possible way; see other
websites in this niche and others, take their best features; discuss with me what brings leads." Answers already given:
1. **Sri Pooja** card (INITIAL_ACHIEVERS a1, `center` field exists): show "Studied at Saaraswath Study Centre, Mysuru" under her
   name. Other result cards unchanged.
2. **Timed pop-up** ~25 s after landing, once per visitor (localStorage, e.g. 7 days): offer "Free UPSC/KAS booklist + a call from
   a mentor" (name, phone, course) → sends the lead, then shows/downloads the booklist. Never on top of an open form; easy close.
3. **Extra lead tools:** exit-intent pop-up (desktop, different offer, once per session) + sticky call-back bar on phones;
   **free downloads behind the form** (KAS/UPSC syllabus, booklist, previous papers: official/verified content only, no fake counts).
   NOT chosen: eligibility checker, WhatsApp/Telegram CA group capture.
4. **Leads backend: Claude does it in the user's Chrome** (Claude in Chrome only, never the built-in browser), signed in to
   saaraswath.mysore@gmail.com: new Google Sheet "Saaraswath Leads" → Apps Script = this repo's `google-apps-script/Code.gs` merged
   with Srutisagar's daily summary (`E:\WEB SITES\Srutisagar Enhanced learning\apps-script\Code.gs`: `dailySummary` + trigger at
   8 PM IST) + instant alert per lead. The USER clicks Google's Authorize/Allow and Deploy; Claude never approves for them. Put the
   /exec URL in constants.js `LEAD_URL`; test one lead end to end (sheet row + alert mail), then delete the test row with the user's OK.
Steps: (a) research 6-10 top sites (IAS: Vision, Drishti, Vajiram, NEXT IAS, Shankar, Insights + Karnataka academies + 2-3
best lead-gen sites in other niches), note best features (side note, short); (b) propose the new sitemap/home structure + a list
of lead ideas to the user in ONE batch of questions before building; (c) build, check 375 + 1280, no console errors;
(d) show the user locally in Chrome (`npx vite preview` in client/, URL /saaraswath-academy/); push only after their yes.
Keep the house rules above: humble copy, no superlatives, no fake numbers, fee line without numbers, results cards untouched.
**Phase 7 answers (2026-12-14, research note: side-session-notes `phase7_research.md`):** user: "only take good features, psychologically
design the site, strictly". Home = decision path: hero (selection faces + Google rating + call back / free booklist) -> pick your exam
-> results -> mentor + teachers -> how we teach -> free downloads -> visit the study centre -> FAQ + form. Google badge "4.8 on Google,
144 reviews" (seen 2026-12-14) linking to reviews: YES. Batches: no dates, "ask for the next batch date". Extras: book a free
study-centre visit (day + morning/evening) + 3-tap path chooser quiz. NOT: demo class, parent section.

## Phase 7 build (2026-12-14): built + checked locally, NOT committed/pushed (waiting for the user's yes)
- Home.jsx rebuilt in the decision-path order (hero proof row = `GoogleBadge` + `HeroFaces`; exam tiles + `PathQuiz`; results +
  "Talk to their mentor"; teachers; how we teach + "ask the next batch date" strip; `DownloadCards` + free guides; `#visit` with
  visit form + videos + gallery; FAQ (2 new Qs) + call-back card). New: `components/common/Leads.jsx`, `styles/leads.css`, `data/downloads.js`.
- LeadForm: variants `download` (prop `dl`: id / item / 'booklist' = by course) and `visit` (next 6 days + morning/evening),
  prop `note` (quiz answers); `markLead()` sets localStorage `sa-lead`. Enquire.jsx: modal takes title/sub/kicker; `LeadPopups`
  (25 s booklist offer, once / 7 days, `sa-pop-t`; desktop exit offer = book a visit, once / session; never over a form/modal or after a lead).
- Booklist PDFs `public/downloads/{upsc,kas}-booklist.pdf` from `client/scripts/make_booklists.mjs` (headless Edge). Papers/syllabus = official links only.
- Sri Pooja: `studied` field shown on the results card + /achievements. Google rating in constants `ACADEMY_INFO.google` (update by hand).
- /free-resources has the download cards on top. Checked 1280 + 375: no console errors, no horizontal scroll, quiz + pop-up work.
- Next: user approves -> commit + push; then step 4 (Leads sheet + Apps Script, user signed in to saaraswath.mysore@gmail.com).
- Open question to confirm: visit days include Sunday (academy hours unknown).
- **7b (same day, user: "think like an aspirant; 'get a call back' irritating -> 'apply for your seat', smaller"):** main CTA everywhere =
  "Apply for your seat" (header, menu, phone bar "Apply", sticky bar, bands, founder, landings); short LeadForm = compact apply card
  (name, mobile, course; message "Applied for a seat"; fine print "Free to apply · No payment now · Limited seats in each batch" +
  "Have a question? Call · WhatsApp"); Contact `full` form = "Send my enquiry". User-approved fact: "Limited seats in each batch" (no number).
  Home: "What you get at Saaraswath" (6 concrete items, replaces Why), Kannada sub-lines under section heads, after-results "They started
  where you are now". Calmer look: hero near-white, no cream sections, gold only on Apply buttons. Top strip "Admissions open · Limited seats".
  Apps Script alert (step 4) should title apply leads "New seat application".
- **7c visual pass:** removed sticky hero form (overlapped the ticks); desktop hero balanced (photo 16:10 without mentor chip; Google
  badge + faces under the form on desktop `.proof-d`, in the intro on phones `.proof-m`); exam tiles 2-col beside the quiz; Home
  downloads = 4 cards (brochure elsewhere); results on a deep navy band (`.sec-navy`, `.b-ghost`); closing apply card (`.cbk`, all
  pages) deep navy. Checked 1536 + 375, no console errors, no horizontal scroll.
- **7d phone pass (user: "pictures too big on mobile, plan all of mobile"):** leads.css `@media (max-width: 599.98px)` block: hero
  building photo hidden on phones (it is in Visit us), booklist + call side by side; exam tiles icon + name only; result cards 136px
  (2.5 visible); founder photo round 124px, text centred; tighter feature / download / visit / cta cards; section padding 44px.
  Home on phones 13.6k -> 12.1k px tall. Desktop unchanged.

## Phase 7 LIVE (2026-12-14, commits 1f408e9 site, cdb20fd Code.gs). Verified live: new home, quiz, navy results, Pooja line.
**Leads sheet: PAUSED at Google authorization (user: "we will do that later").** Until done, forms still open WhatsApp prefilled.
- Sheet "Saaraswath Leads" (saaraswath.mysore@gmail.com): https://docs.google.com/spreadsheets/d/12THLuyZIxDy5n88eADXF1bToTbKPZSEeWaA4JbCmSos/edit
- Apps Script project "Saaraswath Leads" (bound to it), new Code.gs pasted + saved (Type column: Seat application / Visit booking /
  Free download / Enquiry; HTML alert with Call + WhatsApp buttons; `dailySummary` at 20:00 IST via `setupDailySummary`).
- Blocker: running `setup` needs the owner's Google consent; Google sends an "Is it you?" prompt to the CLIENT's phone, so do it
  when the client is present. Steps left: (1) Run `setup` -> Review permissions -> account -> Advanced -> Go to Saaraswath Leads ->
  Allow (USER clicks); (2) Run `setupDailySummary`; (3) Deploy > New deployment > Web app, Execute as Me, Access Anyone (USER clicks
  Deploy/Authorize); (4) put the /exec URL in constants.js `LEAD_URL` fallback, build, push; (5) test one lead (sheet row + alert
  mail), delete the test row with the user's OK.
- **Google Maps listing (checked 2026-12-14):** "Saaraswath IAS KAS Academy & Study Centre" (4.8, 144 reviews, listed hours close 1 AM)
  is already claimed by ANOTHER Google account (no "Own this business?" link); saaraswath.mysore@gmail.com manages 0 businesses.
  Listing has NO website. Fix: the owner account (maybe srisaaraswath@gmail.com) adds saaraswath.mysore@gmail.com as Owner in
  Business Profile > Menu > Business Profile settings > People and access; or send Google's "Request access" (needs user OK).
  Then add the website link + check hours.
  **Access request SENT 2026-12-14** (user's yes) from saaraswath.mysore@gmail.com: Management access, relationship Owner,
  contact "Sri Saaraswath Academy", 7619415566, email shared with owner. Current owner = ra…@gmail.com. If no reply by
  **17 Dec 2026**, go back to business.google.com (same listing > Request access page) to claim it ourselves (Google may verify by
  phone/SMS/video). Once in: add website link, check hours (listing says closes 1 AM), then promote to Owner if needed.

## Older phase 2 notes
- Inner pages (UPSC, KAS, About, Courses, Faculty, Achievements, Gallery, Admissions) still use the older dark-hero inline-style design; restyle to site.css.
- /study-materials page (unlinked now) lists "official question papers" that all download the brochure, with made-up download counts: fix or remove.
- Add a verified selections count / Google reviews when the academy provides them.

## Phase 1 brief (original)
1. **Leads (top priority):** `services/enquiryService.js` saves only to localStorage, so leads go NOWHERE right now. Replace it with a POST
   (`no-cors`, form-encoded) to a Google Apps Script web app, whose URL goes in `VITE_LEAD_URL` / constants. Write `google-apps-script/Code.gs`:
   doPost → append a row (time, name, phone, email, course, mode, message, page, source/UTM) to the sheet "Leads"; MailApp
   email to saaraswath.mysore@gmail.com; honeypot field + basic phone validation. Add a status column (New/Called/Joined) with dropdown.
   Write `google-apps-script/SETUP.md`: 5-click steps for the user while signed in to saaraswath.mysore@gmail.com
   (new sheet → Extensions → Apps Script → paste → Deploy as web app, "Anyone" → copy URL). The user does this step.
   Show a success screen with WhatsApp follow-up offered, never forced.
2. **Contact everywhere:** sticky mobile bottom bar (Call · WhatsApp · Enquire), floating WhatsApp on desktop, header phone,
   footer with all socials (lucide has no brand icons; use inline SVGs), click-to-call links for all 3 numbers, Maps embed on Contact.
3. **Design overhaul:** research top IAS academies (Vajiram, Vision IAS, Shankar IAS, Insights IAS, Drishti, plus Karnataka ones) and beat them:
   bright, premium, trustworthy; strong hero with a clear offer + enquiry form above the fold; results/achievers proof, founder,
   free demo class / counselling CTA, brochure download behind a lead form (optional), course pages with fees/batch/mode CTA,
   FAQ, testimonials, YouTube embeds (latest videos), Kannada+English friendly. Mobile-first; most visitors use phones.
4. **Speed:** images total 36.6 MB, brochure PDF 35 MB. Convert images to WebP (≤200 KB each), compress the PDF (<5 MB),
   lazy-load, aim for Lighthouse ≥90. Remove dead backend bits (api.js admin token, MONGODB/JWT .env.example).
5. SEO: local "IAS coaching Mysore" / "KAS coaching Mysuru", schema.org EducationalOrganization + LocalBusiness, fix the domain in meta.
6. Test (`npm run build`, browser pane at mobile + desktop), commit, push, verify the live URL.
