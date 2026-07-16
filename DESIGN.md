# Design Spec — Bayside Safety Rails (baysidesafetyrails.com.au)

Source analyzed: https://baysidesafetyrails.com.au/ — all top-level pages crawled via the nav menu.

## 1. Site purpose & concept

A B2B lead-gen brochure site for a Melbourne (Cheltenham, VIC) height-safety / scaffolding hire & installation company. Straightforward WordPress business site — no fancy animation, the "design" here is about **information architecture, consistent page templates, and trust signals (address/phone/hours in the header + footer on every page)**, not motion.

## 2. Tech stack (observed)

- **WordPress**, theme slug **"compactor"**.
- **WPBakery Page Builder** (`js_composer` scripts) — not Elementor. Page sections are built from WPBakery rows/columns; the "Our Process" accordion is a WPBakery/Ultimate-style FAQ toggle list.
- **WooCommerce** — cart icon with count in header (currently unused/empty, "Products For Sale" nav item is a dead `#` link with no products live yet).
- **Contact Form 7** — powers the contact form.
- **RevSlider** (Revolution Slider) present in scripts but not visibly used as a hero slider on the pages crawled — homepage hero is a static full-width image banner, not a slider.
- Fonts loaded via Google Fonts: **Khula** (headings) + **Open Sans** (body).

For a clone: plain HTML/CSS/JS (or any modern framework) is more than sufficient — no need to replicate WordPress/WPBakery, just the visual template and content structure.

## 3. Global layout (present on every page)

### Top utility bar
Thin white bar above the main nav with 3 items, each icon + label:
- 📍 Our Address — "9 Ambrose Avenue, Cheltenham VIC, 3192"
- 🕓 Work Time — "Mon-Fri from 8am to 4.30pm"
- 📞 Contact Us Today — "(03) 70099240 | info@baysidesafetyrails.com.au"

### Main nav bar
- Left: **BSR** wordmark logo (serif/script "BSR" + small "BAYSIDE SAFETY RAILS" caption underneath).
- Center-left: horizontal menu — `Home · Products For Hire (dropdown ▾) · Products For Sale · Our Process · About us · Contact Us`.
  - **Products For Hire** has a dropdown with 5 items: Kwikstage Scaffold, Two Plank Walkway, Pitched Platform Scaffold, Handrails Fall Protection, Aluminium Stairs Hire.
  - **Products For Sale** currently links to `#` (empty/placeholder — no dropdown, no page yet).
- Right: WooCommerce cart icon with a red item-count badge ("0").
- Nav text: navy blue (`#040E56`-ish), bold, uppercase-ish sentence case.

### Page header banner (every inner page)
Full-width dark asphalt/road-textured background band containing just the page's H1 in white (e.g. "Kwikstage Scaffold", "Our Process", "About us", "Contact Byside Safety Rails" [note: typo "Byside" on the Contact page title, not "Bayside" — copy exactly if replicating faithfully, or fix as a bug]). Under the texture band is a **double horizontal yellow stripe** (like a road line) — a recurring motif that ties to the "safety/construction" theme.

### Footer (identical on every page)
Dark navy (`#0a0f2c`-ish) full-width footer, two columns:
- **About Company** — boilerplate paragraph: "Bayside Safety Rails is a renowned safety rails company based in Cheltenham, Victoria. Our team of licensed scaffolding installers is entrusted with carrying out the installation and providing a hangover certificate upon completion." *(likely a typo for "handover certificate")*
- **Contact Information** — address, "Custom Support: (03) 70099240", working hours, email (styled yellow/gold link).
- Bottom bar: centered copyright — "© 2023 Bayside Safety Rails All rights reserved."

## 4. Design tokens

- **Headings font**: Khula, bold (700), navy color `rgb(4, 14, 86)` ≈ `#040E56`.
- **Body font**: Open Sans, regular, gray color `rgb(88, 91, 104)` ≈ `#585B68`.
- **Primary/brand navy**: `#040E56` / footer navy `#0A0F2C` (two closely related dark navy tones — headings vs. footer bg).
- **Accent color**: gold/yellow `#F7C600`-ish (used for the double stripe under page headers, underline accents behind heading keywords, CTA buttons, section highlight blocks, form submit button).
- **Neutral backgrounds**: white content sections, light-gray alternating blocks.
- Large **ghost/watermark text** behind section headings (e.g. giant faint "PROCESS", "WALKWAY", "KWIKSTAGE" text behind the real heading) — a recurring decorative device across templates: an oversized, low-opacity duplicate of the heading word sits behind/above the actual navy heading, left-aligned, cropped off-screen to the left.

## 5. Page-by-page breakdown

### Home (`/`)
1. **Hero band** — full-width construction photo (blue sky, timber roof framing) with dark gradient overlay; left-aligned text: "WELCOME TO BAYSIDE SAFETY RAILS" (small label) → "HEIGHT SAFETY SERVICES" (big serif/bold headline) → subcopy → yellow "Contact Us" button. Static image, not a carousel.
2. **"Premium Height Safety Providers" intro section** — ghost watermark "PREMIUM" behind navy heading "HEIGHT SAFETY PROVIDERS" (yellow underline on "HEIGHT SAFETY"), 3 paragraphs of copy left, a small 2-image carousel (dot pagination, 2 dots) on the right showing job-site photos, "Read More" outlined button below the text.
3. **"Our Best Specialization" — 5-card grid**: Kwikstage Scaffold, Two Plank Walkway, Pitched Platform Scaffold, Handrails Fall Protection, Aluminium Stairs Hire. Each card: bold navy title, short description, "Read More" link with yellow underline hover accent. Ghost watermark "OUR BEST" behind the section heading.
4. **"Our Process" promo split** — navy panel (left) with underlined "Process" heading + copy + yellow "Find More" button, paired with a construction photo (right).
5. **CTA strip** — dark navy full-width bar: "Don't compromise on the safety of your workers." + outlined "Call Us For A Quote" button, right-aligned.
6. Footer.

### Product pages (all 5 follow **one identical template** — only image/heading/copy differ)
`/kwikstage-scaffold/`, `/two-plank-walkway/`, `/pitched-platform-scaffold/`, `/handrails-fall-protection/`, `/aluminium-stairs-hire/`
1. Header banner with page H1 + yellow double-stripe.
2. Ghost watermark word (truncated product name) behind a navy H2 (shortened product name, e.g. "KWIKSTAGE SCAFFOLD", "TWO PLANK", "PITCHED PLATFORM", "HANDRAILS", "ALUMINIUM STAIRS").
3. Two-column content: **left = single product photo with a small dot-pagination carousel** (1–2 images), **right = 1–2 paragraphs** of descriptive sales copy ending in a call to contact/get a quote. Some pages end with a "Get a Quote" link.
4. Footer.

No pricing, no spec sheets/PDF downloads, no image galleries beyond the single small carousel — copy is quite similar/templated across all 5 (same sentence structures: "Welcome to Bayside Safety Rails, your trusted provider of high-quality X solutions for the construction industry in Victoria...").

### Our Process (`/our-process/`)
1. Header banner "Our Process" + stripe.
2. Ghost watermark "PROCESS" behind navy H2 "Easy to Follow Process" (yellow underline under "Easy").
3. **Accordion/FAQ list** (WPBakery toggle component), 7 rows, first one open by default in a **solid yellow bar** ("I'm Unsure About the Process?" with its answer paragraph visible), the remaining 6 collapsed with a "+" icon on the right, thin yellow border boxes:
   - Initial Enquiry and Drawing Submission
   - Thorough Assessment and Precise Measurements
   - Transparent Quotation
   - Quote Approval and Invoice Generation
   - Scheduling Installation
   - Comprehensive Scope in the Quote
4. **Split promo block** — photo (left) + yellow panel (right) with ghost watermark text ("WE ARE THE BEST IN THE BUSINESS." both real and duplicated as watermark), bold black heading, paragraph, signed "Bayside Safety Rail Team", white "Find More" button linking to `contact-us-2`.
5. Footer.

### About us (`/about/`)
1. Header banner "About us" + stripe.
2. Intro split — navy H2 "We are **Energetic** Company" (yellow highlight/underline behind "Energetic"), descriptive paragraph left; product photo right with a yellow rectangle offset behind/below it as a graphic accent (photo overlaps a solid yellow block — a recurring layered-shape motif).
3. **3-column value props**: "Precision", "Safety", "Success" — bold navy mini-headings + short paragraph each, no icons.
4. **Split dark/yellow banner** — left half dark photo overlay with white heading "Committed to keep people healthy & safe" + copy + yellow "Contact Us" button; right half solid yellow block with ghost watermark "WE ARE THE BEST" behind black heading "WE ARE THE BEST IN THE BUSINESS." + paragraph (same content block pattern reused from Our Process page).
5. Footer.

### Contact Us (`/contact-us/`)
1. Header banner "Contact Byside Safety Rails" *(typo in live title — decide whether to replicate or silently fix to "Bayside" in the clone)* + stripe.
2. Ghost watermark "QUOTE" behind navy H2 "Get In Touch" (yellow underline), intro paragraph.
3. **3-column contact info strip** with circular yellow icon badges: @ Email Address, ☎ Phone Number, 📍 Our Address.
4. **Two-column bottom block**: left = embedded Google Map (iframe, shown as an empty gray box in this crawl — likely blocked/lazy-loaded), right = white card contact form (Contact Form 7): Email, Phone, "Select a Product" dropdown, Company Name, yellow "Submit" button outlined in black.
5. Footer.

## 6. Recurring visual motifs to replicate

- **Double yellow stripe** under every page-header banner (road-line motif tying to construction/safety branding).
- **Oversized ghost/watermark word** behind section H2s — same word or a truncation of it, huge (~5–8x the real heading size), very low opacity navy/gray, left-bleeding off the viewport edge, positioned just above/behind the real heading.
- **Yellow underline/highlight** behind one emphasized word inside headings (e.g. "**Energetic**", "**Easy**", "HEIGHT SAFETY").
- **Yellow solid-color panels** used as full section backgrounds (CTA/promo blocks) and as offset decorative rectangles behind photos.
- Buttons: two styles — solid yellow fill with black text, or outlined (transparent bg, dark border/text) — both uppercase-ish, small, rectangular (no rounded corners).
- Circular yellow icon badges for contact details (email/phone/address).
- Small dot-pagination photo carousels (1–2 images) used repeatedly instead of full galleries.

## 7. Content/IA summary (site map)

```
Home (/)
Products For Hire (dropdown, no own page)
  ├─ Kwikstage Scaffold (/kwikstage-scaffold/)
  ├─ Two Plank Walkway (/two-plank-walkway/)
  ├─ Pitched Platform Scaffold (/pitched-platform-scaffold/)
  ├─ Handrails Fall Protection (/handrails-fall-protection/)
  └─ Aluminium Stairs Hire (/aluminium-stairs-hire/)
Products For Sale (placeholder "#", not yet built)
Our Process (/our-process/)
About us (/about/)
Contact Us (/contact-us/)
```

## 8. Clone implementation checklist

- [ ] Global top utility bar (address/hours/phone) + main nav with hover dropdown for "Products For Hire"
- [ ] Reusable "page header banner" component: dark textured bg + H1 + double yellow stripe
- [ ] Reusable "ghost watermark heading" component (large low-opacity word behind real H2)
- [ ] Reusable product-page template (photo carousel left/right + copy) driven by simple data (5 entries)
- [ ] Accordion component for Our Process (1 open-by-default styled as solid yellow bar, rest collapsed with + icon, yellow-bordered rows)
- [ ] Contact form (Email, Phone, product Select, Company Name, Submit) + map embed + 3-icon info strip
- [ ] Footer (About Company blurb + Contact Information column) reused on all pages
- [ ] Fonts: Khula (headings, 700) + Open Sans (body) via Google Fonts
- [ ] Colors: navy `#040E56` headings / `#0A0F2C` footer, gold `#F7C600`-ish accent, gray body text `#585B68`
- [ ] No page-transition/scroll animation observed — keep motion minimal (hover states only) to stay faithful to the source
