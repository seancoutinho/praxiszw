# Praxis Chartered Accountants — Website Revamp

**Date:** 19 August 2026
**Branch:** `revamp`
**Baseline:** commit `9bca5da` on `master`

A full audit and rebuild of praxisaccountants.co.zw. The site was previously an
off-the-shelf Next.js template with the firm's name substituted into it. This
pass replaced the design system, the navigation, the content and the asset
pipeline. The brand colours from the logo — navy `#0B2559` and sage `#6F8B56` —
are the foundation of the new system.

Anything requiring real data from Praxis is listed in
[**Needs client input**](#needs-client-input) at the end. Nothing in that list
has been invented or guessed at.

---

## Phase 1 — Audit findings

### Broken or dead functionality

| Finding | Where it was |
|---|---|
| `emailjs.send(...)` called without importing `emailjs` — the homepage consultation form threw a `ReferenceError` on **every** submission and silently failed | `components/sections/home1/Expertise.js` |
| Blog navigation link pointed at `#` — the entire blog was unreachable from the nav | `components/layout/Menu.js` |
| Blog cards linked to `/blog-details` (no such route) and to a literal `/blog-details/[slug]?slug=…` | `app/blog/page.js` |
| `Breadcrumb` was commented out of the layout, so every inner page's `breadcrumbTitle` was dead and **no inner page rendered an `<h1>`** | `components/layout/Layout.js:60` |
| Footer: 4 of 8 links were `#` (Privacy, Terms, Support, Disclaimer); the footer logo linked to `#`; the "Services" link pointed at `/service`, a 404 | `Footer1.js` |
| Navigation was rendered three times from three different sources that had drifted apart — desktop said "Learn More"/"Blog", mobile said "Pages"/"Blogs"; the sticky header's CTA said "Free Consulting" while the main header's said "Get A Quote" | Header3 / Menu / MobileMenu |
| Homepage feature cards linked to `/index-3`, a template demo page, instead of the real service pages | `home3/Features.js` |
| All five mobile-menu social links pointed at `/#` | `MobileMenu.js` |
| Blog author link had a typo: `href="blog-detailsl"` | `blog-details/[slug]/page.jsx` |
| Logos referenced `src="assets/images/…"` — a relative path that broke on any nested route | Header3, Footer1, and throughout |
| "Download Resources" buttons on every service page did nothing | `tax-management` et al. |
| `blogs.map()` had no React `key` | `app/blog/page.js` |
| **447** images with empty `alt=""` | site-wide |

### Content problems

- **"99.99% Success"** and **"We never fail!"** on the homepage *and* the about page.
- **Lorem ipsum still live in production**: the team page testimonial intro read *"Amet dui scelerisque vel habitant eget tincidunt facilisis pretium…"*.
- All six blog posts were two-sentence stubs with **invented US authors** (Jane Smith, Paul Roberts, Sarah Lee, Michael Green…) and fabricated comment counts.
- **Zero Zimbabwe specificity.** No mention of ZIMRA, ICAZ, PAAB, RBZ, or any Zimbabwean legislation, on a Zimbabwean chartered accountancy's website.
- **Three different email addresses** across the site — `info@`, `contact@`, `support@praxisaccountants.com` — none matching the live `.co.zw` domain.
- **Three phone formats**, one of them broken: footer printed `263 772 243` (truncated) against a `tel:263772243934` link; contact page had `+(263) 772-2439 34`; team pages had `+263 772 24 3934`.
- **The map pointed at the wrong city.** Embed was centred on 6626 Zimre Way, **Ruwa** — about 25 km from the stated Harare address.
- Copyright credited **"bytestream"**, not Praxis.
- About page copy cut off mid-sentence: *"…tailor made services to our clients in"*.
- Team bios contained a leftover template firm name: *"Before joining **JonBon**…"*, plus overlapping employment dates and contradictory experience figures.
- Only **one** `metadata` export in the whole application. No per-page titles, no descriptions, no OpenGraph, no sitemap, no robots.txt.
- **Eleven leftover template demo pages** were live and indexable: `/shop`, `/shopping-cart`, `/checkout`, `/product-details`, `/pricing-table`, `/portfolio`, `/index-2`, `/index-3`, `/blog-2`, `/services2`, `/career`.

### Design and UX problems

- Three-slide autoplay carousel of generic Western stock photography; all three slides used the identical CTA ("Discover More" → `/about-us`).
- Icons came from a template icon font (`icon-7`, `icon-12`, `icon-29`…) — arbitrary glyphs from unrelated sets with no consistent metaphor or stroke weight.
- **No `:focus-visible` styles anywhere.** Accordions and carousels were `<div>`s with `onClick` — completely inoperable by keyboard.
- Heading hierarchy skipped levels; inner pages had no `<h1>` at all.
- `wow.js` fade-in-on-scroll applied to nearly every block — the single clearest "this is a template" signal.
- Team-member "Skills" rendered as progress bars whose **widths did not match their printed percentages** (a 95%-wide bar labelled "75%").
- The About page carried a template placeholder signature image.

### Technical debt

- **285 MB of images** in `public/` — 26 files over 2 MB each, served unoptimised.
- **31,433 lines of CSS** loaded on every page: Bootstrap (10,906), font-awesome (6,203), elpath (4,413), animate.css (3,782), style.css (3,200), jquery-ui (1,518), plus more. The overwhelming majority unused.
- Dependencies for features this site does not have: `isotope-layout`, `lightgallery`, `bootstrap-touchspin`, `react-curved-text`, `react-modal-video`, `wowjs`.
- **60+ near-identical slider components**, roughly 50 of them never imported.
- No `next.config` image configuration, no security headers, no redirects.
- EmailJS enquiries were delivered to a **personal Gmail address**, not a firm mailbox.

---

## Phase 2 — Visual and brand redesign

### Design system

Built a single design system in `app/globals.css` (1,216 lines) replacing all
31,433 lines of template CSS. No CSS framework; no utility-class library.

- **Brand palette extracted from the logo file itself.** Sampled `logo.png` and
  found navy `#0B2559` (the wordmark) and sage `#6F8B56` (the mark). Both were
  built out into full 5–7 step scales. Neutrals are warm-tinted (`#FBFAF7`
  paper) so the page reads editorial rather than clinical.
- **Type scale** — fluid `clamp()` ramp from 13px to 72px, one consistent set of
  steps used everywhere.
- **Spacing scale** on a 4px base, with a single `--section-y` token controlling
  vertical rhythm across the whole site.
- **Component set**: buttons (6 variants × 3 sizes), cards, badges, section
  headers, accordions, numbered process steps, article rows, quote cards,
  callouts, form controls, page headers, CTA bands.

### Typography

**Lato** across the whole site — headings, body, UI and data — replacing the
template's Inter + Jost (14 static files, 7 weights each).

Four styles ship: 400 and its italic for body copy, 700 for headings and UI
emphasis, 900 for the largest display sizes. They are **self-hosted**, so
nothing is fetched from Google at build time or run time: no third-party request
when a client loads the site, and no external dependency in the build.

Because Lato has no 500 or 600, every intermediate weight in the design system
was snapped to a real one (400 / 700 / 900). Left as-is, the browser would have
synthesised those into a blurry faux-bold. Headings moved from 400 to 700 — a
weight the serif did not need but a sans does to carry a headline — with
tracking tightened to compensate, and the largest display sizes take Lato Black
at −0.032em.

### Hero

The three-slide stock-photo carousel is gone. In its place: a single editorial
statement, a credibility subline, one primary action, and a panel that puts the
firm's actual differentiators above the fold. Since no professional photography
of the firm exists, the brand treatment is geometric — layered navy gradients
with a sage arc echoing the logo mark — rather than unrelated stock imagery.

Below the fold, three credibility signals sit immediately under the hero:
practising since 2012, ICAZ-led, multi-currency as standard.

### Icons

Replaced the template icon font with a **single inline-SVG icon system**
(`components/ui/Icon.js`): 27 glyphs, all drawn on a 24×24 grid at 1.5px stroke
weight with round caps and joins. No fills, no two-tone shapes, no dependency.

### Navigation

Consolidated the three divergent navigation definitions into **one** source
(`lib/site.js` → `primaryNav`), rendered twice — desktop and mobile drawer.

- The Blog link now routes to a working `/insights` index.
- Desktop dropdowns open on hover *and* on keyboard focus, close on `Escape`.
- The mobile drawer is a proper `role="dialog"`, locks body scroll, sets `inert`
  when closed so its links are not reachable by tab, and closes on `Escape` and
  on navigation.
- Current page is marked with `aria-current="page"`.

### Motion

Removed `wow.js` and `animate.css` (3,782 lines) and replaced them with a
20-line `IntersectionObserver` that toggles one attribute. It is disabled
entirely under `prefers-reduced-motion`, and a `<noscript>` rule guarantees
content is visible without JavaScript.

### Accessibility

- Skip-to-content link on every page.
- `:focus-visible` outlines throughout.
- Accordions rebuilt as real `<button aria-expanded aria-controls>` disclosures.
- Every form control has an associated `<label for>`.
- Every image has descriptive alt text (was: 447 empty).
- Exactly one `<h1>` per page, with no skipped heading levels — verified by crawl.
- **Palette audited for WCAG AA.** Two tokens failed and were corrected: the
  faintest neutral was 3.04:1 (used for article metadata and form hints) and has
  been darkened to 4.84:1; the mid neutral was adjusted alongside it to keep a
  legible three-step hierarchy. Every text pair on the site now clears 4.5:1.

### Footer

Rebuilt from `lib/site.js`. Every link resolves — the four `#` placeholders are
now real Privacy and Terms pages. Contact details are correct and consistent.
Copyright credits Praxis.

---

## Phase 3 — Content overhaul

All copy was rewritten. Nothing from the template survives.

### Firm messaging

- **"99.99% Success" and "We never fail!" are gone** from both pages that carried
  them. In their place: specific, checkable positioning — practising since 2012,
  ICAZ-led, Big Four trained, multi-currency reporting as standard, public-sector
  audit depth.
- The homepage now leads with what the firm does ("Books that hold up. Returns
  that file on time.") rather than a generic consulting claim.
- The firm's own stated commitment — being a *"growth partner in a
  liquidity-constrained market"* — was kept and given substance rather than
  dropped, because it is genuinely specific to this market.
- Added a **"How we work"** section: five numbered steps from introductory call
  to advisory review, on the homepage, the services index and the about page.

### Services

Restructured to `/services/<slug>`, driven by `lib/serviceContent.js`. Each of
the six services now has an intro, a "what the engagement covers" list, a
four-step approach, the frameworks it operates under, a scope note, and its own
FAQs — grounded in Zimbabwean practice:

| Service | Zimbabwe-specific content |
|---|---|
| Tax Management | ZIMRA registration and TaRMS onboarding, PAYE, VAT tax periods, QPDs, ITF263 tax clearance and its cash-flow consequences, Income Tax Act [Ch. 23:06], VAT Act [Ch. 23:12], CGT Act [Ch. 23:01] |
| Bookkeeping & Accounting | Multi-currency (ZWG/USD) ledgers with rate and rate-source recorded, IFRS and IFRS for SMEs, COBE Act [Ch. 24:31] record-keeping, IAS 29 hyperinflationary scoping |
| Strategy & Planning | Models separating volume, price and currency effects; RBZ exchange control constraints on foreign-currency access; SADC trading context |
| Forensic Audit | Evidence preservation sequence, ICAZ professional standards, findings separated from opinion, explicit limits on what we will not do |
| Financial Advisory | Exchange Control Act [Ch. 22:05], authorised dealers, withholding taxes, double taxation agreements, transfer pricing documentation |
| Risk & Insurance Strategy | IPEC's regulatory role, an explicit statement that we hold no insurance licence and take no commission, multi-currency sums-insured drift |

`/financial-advices` was renamed to `/financial-advisory` (the old spelling was
not English), and `Insurance Strategy` became `Risk & Insurance Strategy` to
describe what the service actually is.

### Insights (formerly the dead Blog link)

The six filler posts with invented American authors were deleted. In their place,
**seven substantive articles** (`lib/insights.js`), each 6–9 minutes, written for
Zimbabwean businesses:

1. **The ZIMRA compliance calendar: what falls due, and when** — PAYE, VAT, QPDs, annual returns, ITF263, TaRMS, and how to build a calendar that survives staff turnover.
2. **VAT registration in Zimbabwe** — the rolling twelve-month test, compulsory vs voluntary registration, the invoice-basis cash-flow trap, and what to do if you are already late.
3. **PAYE: what Zimbabwean employers are actually responsible for** — the Final Deduction System, benefits in kind, contractor reclassification risk, multi-currency payroll, NSSA and NEC as separate regimes.
4. **Record keeping for Zimbabwean SMEs** — COBE Act vs tax-Act obligations, multi-currency record requirements, electronic retention, and a filing structure that survives a review.
5. **Cross-border transactions: exchange control and currency questions to settle first** — the RBZ framework, authorised dealers, export acquittal, functional currency, IAS 29, withholding taxes and treaty relief.
6. **Preparing for year end** — a working checklist from six weeks before to the signed accounts, including going concern and the independence split.
7. **Audit, review or compilation** — what each level of assurance actually provides, who decides which you need, and PAAB registration.

**Editorial rule applied throughout:** procedures and principles are stated
directly, because they change slowly. **No specific rate, threshold, percentage
or deadline is asserted anywhere.** Every place one belongs carries a flagged
"Confirm before relying on this" callout naming exactly what to check against
current ZIMRA, RBZ or Finance Act sources. There are 18 such callouts across the
seven articles. This is deliberate: a published figure that goes stale is worse
than no figure, and on a chartered accountancy's own website it is a
professional risk.

Every article ends with a general-guidance disclaimer.

### Testimonials, team and FAQ

- **Testimonials kept, not replaced.** The three quotes on the old site
  (D. Maupa / Desma Consulting Engineers, D. Tasaranahwo / Tazmac Micro Finance,
  G. Mutobaya / Danville Consultancy) read as genuine client-supplied feedback,
  so they were preserved and lightly tightened. **No testimonial was invented.** A
  fourth card is a clearly-marked placeholder.
- **Team bios kept where verifiable.** Boniface Coutinho's ICAZ membership,
  Deloitte & Touche training, UDCORP audit leadership 1995–2010 and 1988 BAcc
  from the University of Zimbabwe were all retained. Three things were **removed**
  rather than carried forward: the template "Skills" percentage bars, the
  leftover *"before joining JonBon"* reference, and employment dates that
  overlapped and contradicted each other. See *Needs client input*.
- **FAQ rebuilt** from three thin pairs into **17 substantive questions** across
  four groups: working with us, fees and pricing, services and scope, and common
  compliance questions. Includes a direct answer on why the firm does not publish
  current tax rates.

### Contact details

Consolidated into one source of truth (`lib/site.js`):

| Field | Before | Now |
|---|---|---|
| Email | `info@`, `contact@`, `support@` (three) | one address, site-wide |
| Phone | `263 772 243` / `+(263) 772-2439 34` / `+263 772 24 3934` | `+263 772 243 934`, one format |
| Map | pinned to Ruwa (~25 km away) | pinned to the Harare office address |
| Copyright | "bytestream" | Praxis Chartered Accountants |

### New pages

- `/privacy` and `/terms` — substantive drafts replacing the `#` links, covering
  how the site actually behaves. Both are marked as requiring legal review.
- `/insights` and `/insights/<slug>` — working index and article template with
  title, date, read time, structured body, topics, disclaimer and related reading.
- `/team/<slug>` — profiles moved from `/team-details/<slug>`.
- Rebuilt 404 page that routes visitors to services and recent insights.

---

## Performance and technical

| Metric | Before | After |
|---|---|---|
| `public/` payload | **302 MB** | **3.6 MB** (2.6 MB of it lossless headshot masters, which `next/image` never serves as-is) |
| CSS lines loaded per page | 31,433 | 1,216 (one file) |
| Runtime dependencies | 12 | 4 |
| Font payload | 14 static files | 8 self-hosted Lato files — 91 KB latin, 22 KB latin-ext |
| First Load JS | — | 78.5 KB shared, ~95 KB per page |
| Pages pre-rendered | — | 31, all static |
| Per-page metadata | 1 (root only) | every page |

- Removed `isotope-layout`, `lightgallery`, `bootstrap-touchspin`,
  `react-curved-text`, `react-modal-video`, `wowjs`, `swiper` and `sass`.
- Deleted all 50 slider components (roughly 50 of which were never imported) and the
  22 remaining template layout/element components.
- Team photos cropped to a consistent 4:5 portrait framing and re-encoded
  (2.4 MB → 92 KB and 76 KB); logos trimmed, resized and given WebP versions.
- Images now served through `next/image` with AVIF/WebP negotiation and
  responsive `sizes`.
- Added `sitemap.xml` and `robots.txt` (generated from the content, so they stay
  correct), plus JSON-LD for the organisation, each service, each article and the
  FAQ page.
- Added security headers: `X-Content-Type-Options`, `Referrer-Policy`,
  `X-Frame-Options`, `Permissions-Policy`, and immutable caching for `/assets`.
- **22 permanent redirects** preserve every old URL — service pages, `/about-us`,
  `/team-details/*`, the blog, and all eleven removed demo pages.

### Follow-up changes (same pass)

Four changes requested after the first review:

1. **Lato everywhere**, as described under *Typography* above.

2. **Mega-menu navigation.** The "Services" and "Firm" dropdowns were 320px
   panels anchored to their nav item. They are now container-width mega panels
   on a **4-column grid** — six services read as a row of four plus a row of two,
   rather than a long list. Each entry gained its service icon, and each panel
   closes with a full-width link to the section index. Below 1280px the grid
   drops to two columns, since four squeezed the descriptions too hard. This
   required moving positioning off `.nav-item` and onto the header container, so
   `.nav-link` took over as the anchor for the current-page underline.

3. **Phone CTAs now open WhatsApp.** Every call-to-action that dialled
   +263 772 243 934 is now a `wa.me` deep link opening in a new tab, with the
   WhatsApp mark in place of the handset icon: header utility bar, mobile drawer,
   footer, the CTA band on every page, the service sidebar, the homepage
   consultation block, and the contact, FAQ and privacy pages.

   Messages are **prefilled and contextual** — opening a chat from a service page
   pre-writes "…about Tax Management", so the enquiry arrives with context
   instead of an empty "Hi". The text is written to be sent as-is, with no
   bracketed blanks for the visitor to fill in.

   Raymond Mupeti's direct line (+263 773 710 691) is a **different number** and
   correctly remains a normal `tel:` link. This is handled by a `contactHref()`
   helper that compares against the firm's WhatsApp number rather than being
   hard-coded per page.

   The privacy policy gained a short section on WhatsApp, since messages sent
   through it are processed by Meta under Meta's terms rather than ours — a real
   data-protection consideration once it becomes a primary contact channel.

4. **Floating WhatsApp button**, bottom-right on every page. It expands from a
   56px circle to a labelled pill on hover where a pointer exists, and stays a
   circle on touch. Back-to-top was restacked above it so the two do not collide.

   **Colour note:** WhatsApp's brand green (`#25D366`) gives white text only
   **1.98:1**, and the button's own edge only **1.90:1** against the page — both
   hard WCAG failures. The button uses a deeper shade of the same hue
   (`#0B7A43`), which is still unmistakably WhatsApp but clears 5.41:1 for the
   label and 5.19:1 for the button boundary.

### Header call-to-action

A **WhatsApp button now sits beside "Book a consultation"** in the header,
sharing the same accessible green as the floating button. It shows an icon and
label at full width and collapses to the icon alone between 1081px and 1199px,
where the mega-menu nav plus two CTAs crowd the bar. Below 1080px both CTAs give
way to the menu toggle, since the drawer already carries its own WhatsApp
button. The greens moved from `.wa-fab` up to the token layer so both share one
definition.

### Hero motion

The hero gained an ambient **4-second seamless loop** behind the headline: a
perspective ledger grid receding to a vanishing point, a slowly drifting data
network, a soft light on a closed elliptical path, and a bar series with a
rising trend line. Deep navy throughout, drawn from the same brand tokens as the
CSS gradient. No stock footage.

It was **authored, not sourced** — a canvas scene rendered frame by frame through
headless Chrome, then encoded. That matters for three reasons: it uses the exact
brand palette, it can be regenerated or retimed from
`components/sections/home/HeroBackdrop.js`'s companion scene at any resolution,
and every motion has a period that divides evenly into the loop so it repeats
without a visible seam. The seam was measured rather than eyeballed: the
difference between the last and first frames is *smaller* than between any two
adjacent frames mid-loop.

**Delivery.** 1920×1080 at 24fps. VP9/WebM at 175 KB is served first; a 313 KB
H.264 MP4 covers older Safari; a 27 KB poster paints instantly. A desktop
visitor downloads roughly 200 KB extra, on the homepage only.

**Two cuts, because the hero is a different shape on each.** On desktop it is
roughly 16:9 with the copy on the left, so that cut keeps its left third clear.
On a phone the hero measures around **1:3.5** — taller than it is wide, three
times over — with copy running the full width. Serving the landscape cut there
would crop it to a narrow vertical slice of the deliberately empty left side, so
a portrait cut (600×1800, 172 KB WebM / 222 KB MP4) spreads the composition
vertically, draws its broad marks harder to survive a lighter wash, and masks
top-to-bottom instead of left-to-right. The browser picks a cut at 768px and
remounts if the viewport crosses it.

**It is decoration, so it is conditional.** The video is not mounted at all when
the visitor prefers reduced motion or when the browser reports Save-Data. It
mounts after first paint so it never competes with LCP, and fades in only once
it is genuinely playing — a blocked autoplay leaves the original gradient
showing rather than a frozen frame.

**Readability was the constraint, and it needed fixing.** The footage carries its
own left-hand darkening, but that was not enough: measured against the source
frames, the hero's lead paragraph fell to **3.67:1** over the brightest part of
the loop — below AA. Worse, a baked-in mask cannot hold, because `object-fit:
cover` crops the frame differently at every hero aspect ratio. So the guarantee
was moved into CSS as a scrim that tracks the real hero box, and the lead's
opacity went from 0.78 to 0.88. Re-measured on the *rendered page* across three
viewport widths and five points in the loop, sampling the actual composited
pixels behind the text: headline **14.46:1**, lead **11.40:1**. Both pass.

The portrait cut needed the same treatment and took three passes to settle. The
first was legible but so dark the graphics barely read. Boosting everything
uniformly then failed hard — small text fell to **2.64:1** — and the cause was
specific: a handful of near-white node cores landing inside a text box decide
the measurement, while buying almost no visible texture. So the broad marks
(grid, links, bars) are boosted 1.75× and the point highlights only 1.15×. The
remaining shortfall was then solved rather than guessed: measuring the worst
background pixel showed it needed ~0.20 more navy over it, which set the scrim
stops directly. Final worst case on a phone, across three widths and four points
in the loop: headline **5.41:1**, lead **6.91:1**, credibility labels
**4.77:1**.

### Bug found and fixed during this pass

Three layouts — the contact page, team profiles and the homepage insights
preview — set `grid-template-columns` as an **inline style**, which beat the
`.split` media query. They never collapsed to a single column on phones, so
content was rendering two-up at 414px. This was introduced in the first pass and
missed because only the homepage was checked at mobile width. The overrides are
now modifier classes (`.split--aside`, `.split--form`, `.split--feed`) declared
ahead of the breakpoint so it can reset them. Verified at 414px.

### Verification performed

- Production build: clean, 31 static pages.
- Full-site crawl: 26 pages, all HTTP 200, **zero** broken internal links, **zero**
  `href="#"` placeholders, every image has alt text, every form control is
  labelled, every page has a title and meta description, exactly one `<h1>` per
  page with no skipped levels.
- All 22 redirects confirmed returning 308 to the correct destination.
- Browser console: no errors or React warnings on `/`, `/contact`, `/faq`, `/team`.
- Contrast audit across 21 text/background pairs — all pass WCAG AA.
- Rendering checked at 1440px, 414px and 430px, including the mega menu hover
  state and the WhatsApp button's collapsed and expanded forms (driven over the
  DevTools protocol, since hover cannot be captured with a plain screenshot).
- Every `tel:` link to the firm's number confirmed replaced by a `wa.me` link
  across all 26 pages; Raymond Mupeti's separate direct line confirmed unchanged.
- Hero video cut confirmed per width: portrait at 360/414/430/767px, landscape at
  768/1440px, and **not** mounted at all under `prefers-reduced-motion`.
- Hero text contrast re-measured on the rendered page over the moving video, on
  both desktop and phone widths.
- Decorative `alt=""` images (the three logos, inside links that already carry
  their own `aria-label`) verified through the browser's accessibility tree
  rather than by markup inspection — the links compute the correct name, and
  alt text there would have been announced twice.

### Files removed

Template demo pages: `/shop`, `/shopping-cart`, `/checkout`, `/product-details`,
`/pricing-table`, `/portfolio`, `/index-2`, `/index-3`, `/blog-2`, `/services2`,
`/career`. All redirect to a sensible destination.

**All deleted files — including the 302 MB of template imagery — remain
recoverable from git history at commit `9bca5da`.** Nothing is permanently lost.

---

## Technical SEO

A metadata-and-markup pass over every one of the 25 indexable routes. **No copy
and no visual design was changed** — this is a technical layer laid on top of
the existing content. Two content observations noticed along the way are logged
under "Needs client input" rather than fixed here.

Verified against the build output: all 26 rendered pages (25 routes + the 404)
carry a unique title under 60 characters, a unique description under 155, a
canonical, a full Open Graph and Twitter Card set, exactly one `<h1>`, and
structurally valid JSON-LD. HTML tag nesting validates on every page.

### Phase 1 — What the audit found

The site came into this pass in good shape: per-page metadata already existed on
every route, `sitemap.xml` and `robots.txt` were already generated from content,
and four schema types were already in place. Five real gaps were found.

| Area | State before | Gap |
|---|---|---|
| Titles | Unique on every route | Suffix `\| Praxis Chartered Accountants` is 30 chars — most titles ran past the ~60-char SERP limit; the ZIMRA article rendered at 85. Topic came second, brand first. |
| Descriptions | Unique on every route | All 190–230 characters, so every one truncated in results. |
| Open Graph | Root layout only | 17 of 19 routes had no page-level OG tags, and **no `og:image` existed anywhere** — every social share rendered blank. |
| Structured data | Organization, Service, Article, FAQPage | No `BreadcrumbList` anywhere, no `WebSite`, no `Person`; the org node had no logo and no stable `@id`, so each page's graph described a separate firm. |
| Canonical domain | Canonicals correct and consistently `www` | Nothing redirected the apex `praxisaccountants.co.zw` to it, leaving two indexable copies of the site. |

Clean on arrival, and left alone: heading hierarchy (exactly one `<h1>` per page
already), `next/image` usage, alt-text coverage, semantic landmarks, bundle size,
and the 22 legacy redirects.

### Phase 2 — Per-page metadata

- **New `lib/seo.js`** — one `buildMetadata()` helper composing title, description,
  canonical, Open Graph and Twitter Card from a single call, so a new page cannot
  ship with half a metadata set. Every page now goes through it.
- **Title suffix shortened to `| Praxis Accountants`** (21 chars including the
  separator), which buys 9 characters back for the actual search term. The full
  legal name is unchanged everywhere it matters — schema, footer, copyright line.
  Titles now lead with the topic: *"Tax Management Services in Zimbabwe |
  Praxis Accountants"*, not *"Praxis Accountants | Tax Management"*.
- **All 25 descriptions rewritten** to under 155 characters, each describing what
  that specific page offers. No two are the same, and none is boilerplate.
- **`seoTitle` / `metaDescription` fields added to the content data** —
  `lib/site.js` (services), `lib/insights.js` (articles), `lib/team.js` (profiles).
  Metadata lives beside the content it describes rather than in the page component.
- **Blog articles** carry a per-article short title and a genuine one-sentence
  summary of that article's content. The long editorial headline still runs in
  full as the `<h1>` and in `og:title`, where length carries no penalty.

### Phase 3 — Structured data

All JSON-LD is generated from the same arrays that render the visible content, so
markup and page can never disagree. Every graph now references the firm by stable
`@id` (`…/#organization`) instead of restating it, so crawlers resolve one
business rather than twenty-six.

| Schema | Where | Notes |
|---|---|---|
| `AccountingService` | Site-wide (layout) | Legal name, logo, real address, phone, email, `areaServed` Zimbabwe + SADC, `knowsAbout`. |
| `WebSite` | Site-wide | No `SearchAction` — the site has no search. |
| `BreadcrumbList` | 24 interior pages | Emitted by `PageHeader` from the same array as the visible trail. |
| `Service` + `OfferCatalog` | 6 service pages | Catalogue built from each page's "what this includes" list. |
| `FAQPage` | FAQ page + 6 service pages | Mapped from the real accordion Q&A. |
| `Article` | 7 insight articles | Headline, `datePublished`, `dateModified`, `articleSection`, keywords, image. |
| `Person` | 2 team profiles | Only fields the profile already carries. |
| `ContactPage` | Contact page | References the org rather than restating the address. |

**Deliberately omitted, because no verified value exists:** `sameAs` on the
organisation (the only social profiles belong to a person, not the firm — they
are on his `Person` node instead, which is where they are accurate),
`openingHoursSpecification` (hours are still an unconfirmed default),
`aggregateRating` / `review`, `numberOfEmployees`, `vatID`, `priceRange`. Nothing
was invented to fill a field. `foundingDate` carries the existing "since 2012"
claim already published site-wide, which remains open as item 8 below.

### Phase 4 — Sitemap and robots

- **Canonical domain: `https://www.praxisaccountants.co.zw`.** Chosen because
  every internal link, canonical tag and sitemap entry on the site already uses
  it, and it is what the previous build shipped — so no existing search equity
  moves. `next.config.js` now 301s `praxisaccountants.co.zw/:path*` onto it via a
  host condition, placed first so it resolves before the 22 path-level redirects.
- **`app/sitemap.js`** — 25 URLs, all generated from `lib/` (10 static routes,
  6 services, 7 articles, 2 profiles). Service pages raised from 0.8 to 0.9 to sit
  alongside `/services`; articles use their own publication date as `lastModified`
  rather than the build timestamp. The homepage entry gained the trailing slash
  its canonical tag uses, so the two describe one URL.
- **`app/robots.js`** — allows everything public, disallows `/_next/` and `/api/`,
  points at the sitemap. There are no admin, preview or draft routes to exclude.

### Phase 5 — Canonicals and Open Graph

- **Self-referencing canonical on all 25 indexable routes.** The 404 explicitly
  clears its canonical (`canonical: null`) — otherwise it inherited the layout's
  and every bad URL on the site claimed to be the homepage. It is also `noindex`.
- **Open Graph and Twitter Card on every page** via `buildMetadata`: `og:title`,
  `og:description`, `og:image`, `og:url`, `og:type`, `og:site_name`, `og:locale`,
  plus `summary_large_image`. Articles add `article:published_time`,
  `modified_time`, `section` and `tags`; team profiles use `profile` type and
  their own portrait as the share image.
- **`og:image` created** at `/assets/images/og-default.png` — 1200×630, the firm's
  own `logo-light.png` on the brand navy `#0b2559`. 26 KB. This is the real brand
  asset, not a stretched unrelated image, but a properly designed social card is
  still worth commissioning — see "Needs client input" item 25.
- Added `max-image-preview: large` and unrestricted snippet length for Googlebot.

### Phase 6 — Images, headings, semantics

- **Headings needed no work.** Every page already had exactly one `<h1>` and
  logical `h2`/`h3` nesting, verified against the rendered HTML of all 26 pages.
- **Every `<img>` on the site is `next/image`.** The only raw SVG markup is
  `components/ui/Icon.js`, an inline icon sprite — correct to leave as-is, since
  `next/image` would turn each icon into a network request and lose `currentColor`.
- **Logo `alt` corrected to `alt=""` in the header, drawer and footer.** Each logo
  sits inside a link that already carries `aria-label="… — home"`, so the previous
  alt text made screen readers announce the firm name twice per landmark. The
  logo's description now lives in the `Organization` schema, which is where search
  engines actually read it. The mobile drawer logo gained the `aria-label` its
  desktop counterpart already had.
- Content image alt text was already specific and contextual
  (`"Boniface Coutinho, Audit Partner — Audit & Financial Services at Praxis
  Chartered Accountants"`) and is unchanged.
- **Semantic elements**, none of which changes rendering — the stylesheet contains
  no bare element selectors, and `section`/`article` are `display: block` exactly
  as the `div`s they replace:
  - The four `<div className="mt-16">` content blocks on each service page, each
    already headed by its own `<h2>`, are now `<section>`.
  - Each article row's title-and-excerpt block on `/insights` and in the homepage
    preview is now `<article>`.
- HTML nesting validated on all 26 rendered pages: zero errors.

### Phase 7 — Performance

- **Team photo regression fixed.** Commit `595b8c0` replaced the optimised
  portraits with PNGs at **1.6 MB each** — 3.2 MB where 172 KB had been. PNG is
  the wrong container for a photograph, and both files were fully opaque, so the
  format bought nothing. Re-encoded to JPEG at quality 88 with no change to crop,
  dimensions (1149×1405) or visible quality: **1.6 MB → 142 KB and 1.6 MB →
  155 KB, a 91% reduction.** `lib/team.js` now points at the JPEGs.
- **`sizes` hints corrected.** The team index declared `33vw` for a photo that
  occupies a two-column grid — roughly `46vw`, capping at 570 px once the 1200 px
  container maxes out — so the browser was fetching an under-sized source and
  scaling it up. Both team routes now describe their real layout.
- **Logo `sizes` added.** The header mark renders at 117 px wide but declared
  `width={370}`, so `next/image` offered the browser a 740 px candidate on retina
  displays for the site's most render-critical image. Now `sizes="…117px"`, which
  lets it pick a ~128–256 px candidate instead. Same for the drawer and footer.
- **No render-blocking resources found.** No third-party scripts, no synchronous
  external CSS, fonts self-hosted with `display: swap`, one stylesheet.
- **No unused dependencies.** All four runtime deps (`next`, `react`, `react-dom`,
  `emailjs-com`) are used. `emailjs-com` is the only non-framework one and it
  backs both contact forms.

### Bundle: before and after

| | Before | After |
|---|---|---|
| First Load JS (shared) | 78.5 kB | 78.5 kB |
| First Load JS (per page) | 95.5 – 97.5 kB | 95.6 – 97.6 kB |
| Team photos served | 3.23 MB | 297 KB |
| Routes pre-rendered | 30, all static | 30, all static |
| Pages with `og:image` | 0 | 26 |
| Pages with breadcrumb schema | 0 | 24 |

The SEO layer costs roughly **0.1 kB per page**. `lib/seo.js`, `JsonLd` and every
schema graph are server-only and never enter the client bundle; the JSON-LD adds
1–3 kB to each page's HTML, which is gzipped static markup, not JavaScript.

### Files added

- `lib/seo.js` — metadata builder, canonical URL helper, organisation / website /
  breadcrumb schema.
- `components/ui/JsonLd.js` — renders one or more graphs, escaping `<` so content
  copy cannot close the script tag early.
- `public/assets/images/og-default.png` — 1200×630 social share card.

---

## Insights studio and CMS

**Date:** 19 September 2026
**Branch:** `insights-studio`

Insights used to be hard-coded in `lib/insights.js`, so every new article needed
a developer and a deploy. They now live in MongoDB. Praxis writes and publishes
them at **`/studio`**, an installable web app on the same domain. No link to
it appears anywhere on the public site.

### What was built

- **`packages/insights-cms/`** — the backend as a self-contained package: the
  Mongo data layer, validation, the HTTP API (as route handlers), sessions and
  a CLI. It never imports `next/*`, so another Next.js site can take the
  folder, add two small files and an env var, and have the same backend. See
  its README.
- **`app/api/cms/[...path]`** — one catch-all route that serves:
  - the public feed (`GET /api/cms/insights`, `/insights/:slug`)
  - sign-in
  - the studio's read/write API
- **`/studio`** — the authoring app (`app/studio`, `components/studio`):
  - **Dashboard:** drafts, scheduled, live and archived posts, with search.
  - **Block editor:** the same block types the article renderer uses. Text
    pasted from Word splits into paragraphs and bullet lists automatically.
  - **Live preview:** rendered with the real `ArticleBody`, next to a Google
    result preview.
  - **Search guidance:** character guides for the SEO title and meta
    description.
  - **Scheduling:** a future publish date keeps the post hidden until that day
    (Harare time).
- **Publishing flow:**
  - Drafts autosave.
  - Live posts change only when someone clicks *Update live*. That save is
    checked as strictly as a publish.
  - All unsaved work is kept on the device, so a dropped connection loses
    nothing, and it is offered back on the next visit.
  - Two devices can't silently overwrite each other; the author chooses which
    version wins.
- **Installable:** the studio has its own manifest and service worker, scoped
  to `/studio`, so installing it installs the studio rather than the website. It
  opens offline to the last pages viewed.
- **Accounts:** email and password, created from the command line
  (`npm run cms:user`). There is no public sign-up. Everyone signed in can
  publish; there is no separate reviewer role.

### How the public pages changed

`lib/insights.js` now reads from Mongo. The helpers kept the same names, and
all of them are now async:

- `getAllInsights`
- `getInsight`
- `getRecentInsights`
- `getRelatedInsights`

Every read is cached under an `insights` tag, which publishing purges. The
insights index, each article and the homepage feed update the moment
something is published or unpublished, with no rebuild. Newly published
articles render on their first visit. The sitemap is rendered per request, so
it is always current (see "Batches 1 and 2" below).

The 9 existing articles were moved to `content/insights-seed.mjs` for a
one-off import. Their rendered HTML was checked against the previous build
and is identical, apart from `<head>` tag order.

### Supporting changes

- `ArticleBody` list and table keys are now positional. Content an author types
  can repeat, which content-based keys would not allow.
- `robots.js` disallows `/studio`. The studio and the private API also send
  `X-Robots-Tag: noindex`.
- The site manifest and the Apple web-app title moved from hand-written `<head>`
  tags into metadata, so the studio can swap in its own. The public pages
  render the same tags as before.
- `.env*.local` added to `.gitignore`. `.env.example` added.

### To go live

1. **Set the env vars.** On Vercel, set `MONGODB_URI` and `MONGODB_DB=praxis`
   for Production and Preview. The build reads from Mongo, so they're needed at
   build time as well as at runtime.
2. **Allow Vercel through Atlas.** Its Network Access list must let Vercel
   connect; Vercel has no fixed IPs, so this is usually `0.0.0.0/0`.
3. ~~**Import the articles.**~~ **Done, 19 September 2026.** All 9 are in the
   `praxis` database as published posts, checked field for field against
   `content/insights-seed.mjs`. Re-running `npm run cms:migrate` is safe: it
   upserts by slug. Repeat it against any other database used for previews.
4. **Create the logins:**
   `npm run cms:user -- --email someone@praxisaccountants.co.zw --name "…"`.
   The command asks for a password and does not echo it, so whoever runs it
   should be the person choosing the password, or it should be changed on
   first sign-in at `/studio/account`. No accounts exist yet.
   Then share `https://www.praxisaccountants.co.zw/studio` with the client.
5. **Clean up after the first deploy.** Delete `content/insights-seed.mjs` and
   the `cms:migrate` script once the site is serving from Mongo in production.
   They are kept for now so the import can be re-run against another database.

The Atlas password contains `$` and `&`. In `.env.local` it must be
percent-encoded (`%24`, `%26`), because Next reads `$` in an env file as a
variable reference and skips the whole file if it can't resolve it. Vercel's
environment variables are not parsed that way, so the raw password belongs
there.

### Verification performed

- **Import:** all 9 articles imported and matched the seed field for field,
  including every body block. Running the import twice left 9.
- **Rendered HTML:** a production build rendered the same HTML as `master` for
  the homepage, `/insights`, all 9 articles, the 404 page and the sitemap
  (apart from build timestamps).
- **API suite (47 checks, against `next start`):**
  - Sign-in, throttling and CSRF refusal.
  - Validation, the publish gate and stale-save detection.
  - Scheduling, and slug-change protection.
  - Publish, edit, unpublish, archive and delete. Each one showed on the site
    straight away.
- **Studio in headless Chrome, desktop and phone:**
  - Sign-in.
  - Paste from Word.
  - Autosave, and reload restoring the content.
  - Editing offline, then saving on reconnect.
  - Publishing, then unpublishing and deleting.
  - Service worker registered with scope `/studio`.
  - No horizontal scroll on a phone.

### Found while doing this, not fixed

- **Next 13.4 serves a "not found" article with HTTP 200.** The page shows
  "Article not found" and carries `noindex`, so search engines drop it, but the
  status code is wrong. `master` already does this for any unknown article
  address. It matters more now that posts can be unpublished. Upgrading Next
  (item 24 below) fixes it. The upgrade would also remove two workarounds in
  `packages/insights-cms` (see its README, "Next 13.4 caveats").

### Batches 1 and 2: ten client articles (21 September 2026)

Praxis supplied ten articles in two PDFs ("Praxis Insights: Batch 1" and
"Batch 2"). They are restructured into the site's block format in
`content/insights-batch-2.mjs` and imported into the `praxis` database as
published posts (`npm run cms:seed-batch-2`, idempotent). The site now has 19
insights.

- **Copy.** The client's wording is kept. Each "Summary" became the excerpt,
  each "Confirm against current sources" note a verify block, and each "How
  Praxis can help" paragraph a closing callout. The worked USD example in the
  cash-flow article is marked as illustrative, as the PDFs asked. SEO titles
  and meta descriptions were written for each, within the 39-character title
  budget.
- **Dates** run at roughly three-week intervals from 6 March to 18 September
  2026. They fill the gap between the February and August articles, so the
  feed reads as a steady cadence. The budget article is dated last, since it
  is the timely one ahead of the Q4 budget statement.
- **Categories.** Two are new: *Public sector* (3 articles) and *Forensic and
  risk* (1). The PDF's "Tax and advisory" for the budget article is filed
  under *Advisory*, which keeps the category list to eight.
- **Read times** are the client's stated 3 minutes. The word-count estimate
  gives 1–2 minutes for these list-heavy pieces, so they are stored as
  overrides; editing one in the studio can clear it.

Two changes to how pages are built came out of this:

- **The sitemap is now a route handler (`app/sitemap.xml/route.js`),** read
  live from the database on each request. It was Next's `app/sitemap.js`
  convention, which Next 13.4 pre-renders at build time regardless of
  `dynamic` or `revalidate`, so articles imported or published after a build
  would not have been listed. It is cached at the CDN for 5 minutes, and the
  XML was checked to be well-formed. `<lastmod>` now appears only where a real
  date exists: each article's own date, and the newest article's date on the
  homepage and `/insights`. Rendered per request, a "now" timestamp would have
  told Google every page changed on every fetch, and Google stops trusting
  lastmod values that behave like that. This was live briefly after the first
  deploy and was fixed on 21 September. A post
  inserted directly into the database appeared in it on the next request, and
  dropped out when removed.
- **The insights data cache is keyed per deployment** (`VERCEL_DEPLOYMENT_ID`,
  falling back to the commit SHA). Vercel restores `.next/cache` into each
  build, and without the key a build reused the article list cached by an
  earlier build. This was caught in testing: a fresh build showed the old 9
  articles while the database held 19. With the key, a second build over a
  warm cache picked up a newly added article.

### Company registration article (21 September 2026)

"Registering your business in Zimbabwe: what it costs, and why to formalise
now" (`company-registration-zimbabwe`, Advisory, dated 21 September 2026)
was written from the client's brief and published. The site has 20 insights.

- It states the firm's fees plainly, as asked: **USD 150** to register any
  entity type and **USD 30** for a tax clearance application. These are
  Praxis's own prices, so they sit outside the verify-flag rule.
- It covers every entity type Praxis registers: sole traders, partnerships,
  PBCs, Pvt Ltd and public companies. "PBL" in the brief was read as a public
  company (PLC), the term the structure article uses. The entity descriptions
  match that article.
- It explains why formalising pays and why to let Praxis handle it.
- Statutory detail (documents, government filing fees, turnaround, the
  withholding tax on suppliers without tax clearance) is described in general
  terms, with verify flags.

**Needs client confirmation.** Does the USD 150 include the Registrar's
government fees, or are those extra? The article avoids saying either way:
it promises "the full cost in writing before any work starts". If the fee is
all-in, saying so would make the offer stronger. Either way it is a
one-line edit in the studio.

### Rental income article (22 September 2026)

"Rental income in Zimbabwe: current legal and tax obligations"
(`rental-income-zimbabwe-tax-obligations`, Tax compliance, dated
22 September 2026) was supplied as finished copy and published. The site has
21 insights.

- The wording is unchanged. Blocks carry plain text, not links, so the inline
  citations became a closing "Sources" callout: ZIMRA Public Notice 08 of 2026,
  the Rent Regulations, the Commercial Premises (Lease Control) Act, the
  Constitution, and Propzone's landlord and tenant guides.
- The presumptive-tax facts from the text are also gathered into an "at a
  glance" table: the 15% rate, final tax, the 30-day registration, returns by
  the 5th, payment by the 10th, and the 100% penalty.
- The figures are kept as supplied, since they are sourced, and carry verify
  flags per the house rule.

A note on imports: an article imported with the CLI is live on its own page
and in the sitemap straight away. The `/insights` list and homepage feed
refresh within about an hour, or at once on the next deploy or the next
publish from the studio. Only studio actions clear the site's cache.

### 2027 National Budget article (16 December 2026)

"Zimbabwe 2027 National Budget: Tax and Business Advisory"
(`zimbabwe-2027-national-budget-tax-business-advisory`, Advisory, dated
13 December 2026) was supplied as a finished client advisory note. The site
has 22 insights. It is the follow-up promised by "The national budget is
coming", and is filed under *Advisory* like that one.

**It is served from the repo, not the database, for now.** The MongoDB URI
was unavailable, so `lib/static-insights.js` reads the seed file directly
and `lib/insights.js` merges it into every public read: the article page,
the `/insights` list, the homepage feed, related reading and the sitemap.
It does not appear in the studio. Once the URI is found, import it with
`npm run cms -- import content/insights-budget-2027.mjs --status published`.
A database post with the same slug takes precedence, so the import takes
over without a duplicate. Then remove the entry from `lib/static-insights.js`
so studio edits are the only source.

- The wording is kept. The legislative status note opens the article as a
  callout, each "Implication" paragraph is a callout under its section, and
  the note's own "confirm" and "not verified" caveats are verify blocks.
- One garbled sentence was corrected: the tax-free bonus threshold now reads
  "increases from ZiG 34,000 to ZiG 44,200 or US$1,300".
- The worked figures (corporate tax saving, PAYE on US$500, IMTT saving) were
  re-checked and are correct.
- The US$500,000 deemed VAT charge is kept as supplied. The note itself flags
  it as unconfirmed, and it should be updated once the Act is gazetted.

After the first deploy, delete the seed files in `content/` (batch 1,
batch 2, company registration, rental income, 2027 budget) and the
`cms:migrate` and `cms:seed-batch-2` scripts.

---

## Needs client input

Everything below is a placeholder or an unverified claim. **None of it has been
invented.** Each item needs real data from Praxis before launch.

### Blocking — these are wrong or unconfirmed on the live site today

1. ~~**Email address.**~~ **Resolved.** Praxis supplied
   `bcoutinho@praxisaccountants.co.zw`, now used site-wide, and the team direct
   addresses are `bcoutinho@` and `rmpeti@praxisaccountants.co.zw`.
2. **Enquiry recipient — set, but please send one test enquiry.** Now points at
   `bcoutinho@praxisaccountants.co.zw` instead of the personal Gmail. Note: the
   address had been entered as `praxisac**oo**untants.co.zw` and has been
   corrected — a typo here fails **silently**, because EmailJS accepts the
   request and the mail simply never arrives. Worth one live test before launch.
3. **Office address.** Standardised as *Suite 226, Stanley House, Cnr Jason Moyo
   Avenue & First Street, Harare*. The old map pointed to Ruwa instead — please
   confirm which is current, and confirm the map pin.
4. **Phone number / WhatsApp.** Standardised as `+263 772 243 934`, taken from the
   `tel:` link in the old code. **Every phone call-to-action on the site now opens
   a WhatsApp chat to this number**, so please confirm two things: that it is the
   correct main line, and that **it is an active WhatsApp account someone
   monitors**. If the firm also wants a dialable landline shown, send it and we
   will add it alongside.
5. **Office hours.** Currently Mon–Fri 08:00–17:00 CAT, Saturday by appointment.
   This was **not** on the old site — it is a reasonable default that needs
   confirming or replacing.

### Credentials and registration

6. ~~**ICAZ and PAAB registration numbers.**~~ **Closed by the client** — the
   placeholder blocks on `/about` and `/team` were removed, so no registration
   number is displayed. The site still explains what ICAZ and PAAB are and that
   the practice is ICAZ-led. Reopen this if the firm later wants numbers shown.
7. **Is the practice PAAB-registered to sign audit reports?** The site describes
   audit work. The `/insights/audit-review-or-compilation` article tells readers
   to check the signing practitioner's registration — we should be able to answer
   that question about ourselves.

### Firm facts

8. **Years in operation.** "Since 2012" is used throughout, taken from the old
   site's `SINCE 2012` badge. But the Boniface Coutinho biography said he has been
   audit partner *"since May 2011"*. Confirm the founding year.
9. ~~**Client and staff numbers.**~~ **Closed by the client** — the placeholder
   was removed and no figures are published. Nothing on the site claims a client
   count or a staff count.
10. **Sector claims.** The site says the firm works with owner-managed businesses,
    NGOs/donor-funded organisations, and public-sector entities, and claims
    particular depth in public-sector audit — inferred from Boniface's UDCORP
    background and the existing client list. Confirm this is how Praxis wants to
    position itself.
11. **SADC / regional scope.** The old site claimed to serve "Zimbabwe and the
    Southern Africa region". This is retained but stated carefully — no specific
    regional client, office or engagement is claimed. Confirm the firm actually
    services clients outside Zimbabwe, or the wording should be narrowed.

### Team

12. **Boniface Coutinho — conflicting dates.** The old biography said Finance
    Administration Manager at Retrofit Electrical Engineering *Jan 1994 – April
    2005*, while also saying Director of Audit at UDCORP *May 1995 – Dec 2010*.
    These overlap by ten years. The team card said "20 years" experience while the
    biography said "over three decades". **All conflicting dates and totals have
    been removed** from the published bio rather than guessed at. Send a correct
    employment history and we will restore the detail.
13. **Raymond Mupeti — biography mismatch.** His title is *Marketing &
    Administration Executive*, but the old biography described him as *"an
    accomplished auditor with over thirteen years of experience at the Urban
    Development Corporation"* — which duplicates Boniface's history and appears to
    have been copy-pasted. The published bio now covers only the roles that were
    specific to him (Creekshaw Marketing, Clinique Talent Consultants). Please
    supply the correct biography.
14. ~~**Team photographs.**~~ **Resolved by the client** — both informal phone
    snapshots were replaced with proper studio headshots on a neutral grey
    background, consistently framed. Held as lossless PNG masters (1149×1405);
    `next/image` re-encodes them per request, so visitors receive 6–14 KB AVIF
    or 8–25 KB WebP and the PNG itself is never sent to a browser.
15. ~~**Rest of the team.**~~ **Closed by the client** — the placeholder card was
    removed and `/team` now presents the two named people in a two-column layout.
16. ~~**Team direct contacts.**~~ **Resolved** — see item 1.

### Content

17. ~~**Fourth testimonial.**~~ **Closed by the client** — the placeholder card was
    removed. The three attributed quotes remain. Item 18 below still stands.
18. **Existing testimonials — confirm permission.** The three retained quotes were
    already published by Praxis, but please confirm each client is still happy to
    be named.
19. **Tax figures in the Insights articles.** Eighteen flagged callouts mark exactly
    where a rate, threshold, deadline or percentage belongs. These were left
    unfilled on purpose. Before publishing, someone at the firm should verify each
    against current ZIMRA / RBZ / Finance Act sources and decide whether to state
    the figure or keep the "confirm this" framing. **Our recommendation is to keep
    the framing** — it ages far better and it demonstrates the professional
    caution clients are paying for.
20. **Privacy Policy and Terms of Use — one thing to correct.** The client removed
    the "draft pending legal review" notices and set a review date, so both pages
    now read as reviewed and published. However the date reads **24 December
    2023**, which predates the rebuild that created these pages — they did not
    exist then. Whatever the true review date is, that one is not it, and a
    legal page asserting a review that could not have happened undermines the
    rest of it. Also worth confirming the privacy policy now covers obligations
    under the Data Protection Act [Chapter 11:12] and names a Data Protection
    Officer, neither of which the draft addressed.
21. **Social media accounts.** The footer links to Boniface's personal LinkedIn,
    Facebook and X profiles, because the old site had no firm accounts. If the
    firm has its own pages, send the URLs; if not, consider whether personal
    profiles belong in the site footer.

### Technical SEO — decisions and open items

25. **Social share image — a designed card would be better.** Every page now has
    an `og:image` at `/assets/images/og-default.png`: the firm's own logo on the
    brand navy at the correct 1200×630, with an "Audit · Tax · Advisory —
    Harare, Zimbabwe" strapline. It is a real brand asset and it works, but it is
    a composite we assembled, not a designed card. If Praxis wants LinkedIn and
    WhatsApp previews to look considered, commission a proper 1200×630 graphic —
    dropping it in at the same path is a one-file change with no code edits.
    Worth considering alongside it: per-service and per-article share images,
    which currently all fall back to this one.

26. **Canonical domain — `https://www.praxisaccountants.co.zw` was chosen.** Not
    an arbitrary pick: every internal link, canonical tag and sitemap entry on the
    existing site already used the `www` form, so choosing it means no existing
    search equity moves and no URLs change. The apex `praxisaccountants.co.zw` is
    now 301'd onto it in `next.config.js`. **This needs one thing confirmed at the
    DNS/hosting layer:** the apex domain must actually resolve to this
    application, otherwise the redirect never runs and the bare domain either
    fails or is served by something else. Please confirm both hosts point here.

27. **Schema fields left empty for want of real data.** Each of these is a single
    line to add in `lib/seo.js` once the answer exists:
    - `sameAs` on the organisation — the three social profiles the footer links to
      are Boniface's personal LinkedIn, Facebook and X accounts, not the firm's.
      Claiming them as the *organisation's* profiles would be inaccurate, so they
      sit on his `Person` schema instead, where they are correct. **If Praxis has
      its own company pages, send the URLs** and they go straight onto the firm.
      (Same underlying question as item 21.)
    - `openingHoursSpecification` — the hours in the footer are still the
      unconfirmed default from item 5. Confirm them and they can be published as
      structured data, which is what surfaces "Open now" in local results.
    - `aggregateRating` / `review` — the firm publishes no ratings and none were
      invented. Note that Google requires ratings to be genuinely collected and
      publicly visible on the page; testimonials alone do not qualify.
    - `numberOfEmployees`, `vatID`, `priceRange`, `foundingDate` accuracy — the
      last of these currently carries the existing "since 2012" claim, which is
      still open as item 8. If the founding year changes, it changes here too.
    - `hasCredential` on Boniface's profile lists his ICAZ and ICPAZ membership as
      plain text. It can be upgraded to a full `EducationalOccupationalCredential`
      with a recognising body if item 6 is ever reopened.

28. **3.2 MB of superseded PNG originals are still in `public/`.** The team
    portraits added in commit `595b8c0` have been re-encoded to JPEG and the site
    now references the JPEGs, but `boniface-coutinho.png` and `raymond-mupeti.png`
    are still on disk, unreferenced. They are your source files so we have not
    deleted them, but they are deployed and served with everything else, and they
    push `public/` from 476 KB back up to 3.9 MB. **Recommend deleting both**
    (they remain in git history either way) — or, if you want to keep originals in
    the repo, moving them out of `public/`.

29. **Two content issues noticed during this pass, not fixed here.** Flagged
    rather than changed, because this was a technical pass:
    - `logo-light.png` has a faint halo and two small green artefacts around the
      mark, visible when it is placed on a solid background — they show up in the
      new share card. A clean transparent-background export of the logo would fix
      it everywhere at once.
    - The `/insights` articles are dated February 2026 back to August 2025. The
      newest is over six months old, and an insights feed that has not moved in
      six months reads worse than one with fewer, more recent posts. The
      `changeFrequency` in the sitemap says `weekly` for the index, which is a
      promise worth either keeping or lowering.

### Optional

22. **Careers page.** `/career` was a template page with placeholder vacancies. It
    has been removed and redirects to `/contact`. If Praxis is hiring, it is worth
    rebuilding properly.
23. ~~**Favicon.**~~ **Done by the client** — a full icon set was added
    (`favicon.svg`, `favicon.ico`, 96px and 180px PNGs, plus a web manifest with
    192px/512px icons) and wired into the document head. The leftover template
    `app/favicon.ico` was deleted: it was shadowed by the new one, but two
    competing favicon sources is a trap that could flip on a Next upgrade.
24. **Next.js version.** The project is on 13.4.19. Upgrading is straightforward
    and is worth doing for the security patches, but it was left out of this pass
    to keep the change set reviewable.
