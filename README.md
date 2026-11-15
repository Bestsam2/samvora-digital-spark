# Samvora Digital Spark

Build a complete, high-end multi-page digital agency website for "The Samvora", a digital growth partner. Use React + TypeScript + Tailwind with React Router (client-side routing, scroll-to-top on route change, 404 page).

## Positioning
The Samvora is a digital growth partner for ambitious businesses. Services: Website Development, Shopify & E-commerce, Branding, SEO, CRO (conversion rate optimization), Paid Marketing, Content Creation, AI Automation. Tone: confident, plain-spoken, credible. No hype, no fake numbers.

## Visual identity (wholly original, premium editorial)
- Colors (define as CSS variables / Tailwind tokens): deep brown #241C19 (primary dark / text / dark sections), warm ivory #F8F6F0 (main background), lime accent #C9F36B (CTAs, highlights, small markers only, used sparingly), muted taupe #A99C91 (secondary text, borders, dividers). Ensure WCAG AA contrast: never put taupe text on ivory for body copy (use it for borders/labels at large sizes only); lime only on dark brown or as button backgrounds with brown text.
- Typography: an editorial serif for oversized display headlines (e.g. "Fraunces" or "Instrument Serif") paired with a clean grotesk for body/UI (e.g. "Inter Tight" or "Manrope"). Very large, tight-leading headlines (clamp-based fluid sizes), small uppercase eyebrow labels with letter-spacing, numbered section markers (01, 02...).
- Layout: asymmetric grids, generous whitespace, alternating ivory and deep-brown sections, thin taupe hairline dividers, large section numbers. Restrained, smooth animations only: fade/slide-up on scroll (IntersectionObserver), subtle hover lifts, underline reveals. Respect prefers-reduced-motion. No decorative clutter: credibility and conversion first.
- Polished mobile layouts: mobile nav drawer with focus trap and Escape to close, stacked sections, thumb-friendly CTAs, sticky mobile "Get a free audit" bar.

## Content rules (important)
Do NOT fabricate results, clients, testimonials, logos, statistics, or endorsements. Put all such content in a single editable data file (src/content/site.ts) with clearly marked placeholders, e.g. stat value "[00]+" label "[Projects delivered — edit]", testimonial quote "[Client testimonial placeholder — replace with a real, approved quote]", project names "[Project name]", team names "[Team member name]", "[Role]", social links "#". Render placeholders in a visually tidy way (not broken). Include a code comment at top of site.ts explaining what to edit. Company contact info also placeholders: "[hello@yourdomain.com]", "[+000 000 0000]", "[City, Country]".

## Reusable components (src/components)
Header (sticky, transparent-to-solid on scroll, active link state), Footer (sitemap, services, social placeholders, newsletter-free; © year), Button (primary lime / secondary outline / dark variants, as link or button), SectionHeading (eyebrow + number + headline + intro), ServiceCard (interactive: hover/focus expands to reveal deliverables list and "Explore" link; keyboard accessible), ProjectCard + ProjectGallery (filterable by category: All, Websites, Shopify, Branding, Growth), ProcessSteps, StatBlock, TestimonialCard, TeamCard, FAQAccordion (accessible, aria-expanded), CTASection, ProblemCard, InsightCard, PageHero, Reveal (scroll animation wrapper), SEO component that sets document title, meta description, Open Graph and canonical per page (use react-helmet-async or equivalent).

## Pages
1. Home ("/"): 
   - Hero: oversized headline, e.g. "Digital growth, built to convert." with subline about websites, stores, brands and marketing systems that turn attention into revenue. CTAs: "Get a free growth audit" (primary) and "See our work".
   - Placeholder trust strip (stat blocks, editable).
   - Selected project showcase (3-4 asymmetric project cards with image placeholders using tasteful brown/taupe gradient blocks with project category label).
   - Services grid using interactive ServiceCards (all 8 services).
   - Client problems section: "Sound familiar?" with problem cards (traffic but no sales, outdated site, invisible on Google and AI search, ad spend without return, inconsistent brand, manual busywork) each paired with how The Samvora solves it.
   - Process: 4 steps — Audit, Strategy, Build, Optimise.
   - Trust indicators: how we work principles (one accountable team, transparent reporting, no lock-in contracts, measurable goals) + placeholder testimonials.
   - Team introduction: founder/team placeholder cards with a short ethos statement.
   - FAQs (6-8 realistic questions: who you work with, timelines, pricing approach, Shopify experience, what the free audit includes, do you work internationally, ongoing support).
   - Final CTA (dark brown section, lime button) to the free audit.
2. Services ("/services"): overview + a detailed section per service (anchor IDs), each with what's included, who it's for, outcomes focus (no fake numbers), and CTA. Sticky in-page service index on desktop.
3. Our Work ("/work"): filterable ProjectGallery of placeholder case studies; each card links to a case-study detail page ("/work/:slug") with template sections: Challenge, Approach, What we delivered, Results (placeholder: "[Add verified results]"), and next project link.
4. Solutions ("/solutions"): solutions by goal (Launch a new brand, Grow an online store, Get found on Google & AI search, Turn traffic into leads/sales, Automate operations) and by business type (e-commerce brands, service businesses, startups, local businesses), each mapping to services.
5. About ("/about"): story, mission, values, team placeholders, how we work, CTA.
6. Insights ("/insights"): blog index with category filter and placeholder article cards; article detail template ("/insights/:slug") with readable typography.
7. Free Growth Audit ("/audit"): conversion-focused funnel page. Left: what the audit covers (8 areas: website UX, speed & technical health, SEO, AI search visibility, conversion paths, brand consistency, paid & content opportunities, automation opportunities), how it works (submit → we review by hand → personalised findings delivered by email → optional call), what you get. Right/below: multi-step form (3 steps with progress indicator):
   - Step 1 About you: full name, work email, company name, website URL (validated URL), country.
   - Step 2 Your business: business type (select), monthly revenue range (select incl. "Prefer not to say"), services of interest (multi-select chips), main goal (radio), current biggest challenge (textarea, min 20 chars).
   - Step 3 Project qualification: budget range (select), timeline (select), decision-maker (yes/no/shared), how did you hear about us, consent checkbox (required).
   - Use react-hook-form + zod validation, inline accessible error messages (aria-invalid, aria-describedby), focus first invalid field, disabled submit while sending, loading spinner, success state screen ("Your audit request is in" with next steps), and error state with retry. Save progress between steps.
   - Simple lead-qualification logic: compute a qualification tier from budget + timeline + decision-maker; qualified leads see an "Book a strategy call" scheduling block on the success screen; others see "We'll email your findings".
   - Integration-ready scheduling: a SchedulingEmbed component that reads a configurable booking URL from site.ts (e.g. Calendly/Cal.com placeholder), renders an iframe when set, and a styled fallback with "Add your booking link" note when empty.
   - Form submission goes through a single service module (src/lib/submitLead.ts) with a clearly documented endpoint placeholder (env var VITE_LEAD_ENDPOINT); if not set, simulate a successful submission after a short delay and log payload. Include a honeypot field for spam.
8. Contact ("/contact"): contact form (name, email, company, budget, message) with the same validation and submission states, contact details placeholders, social links placeholders, response-time note, and the SchedulingEmbed.

## Accessibility, SEO & performance
Semantic HTML (header, nav, main, section with aria-labelledby, article, footer), one h1 per page, skip-to-content link, visible focus styles (lime outline on dark, brown outline on light), alt text, labelled form controls, sufficient contrast. Per-page SEO titles and meta descriptions, Open Graph tags, favicon, robots.txt, sitemap.xml listing all routes, JSON-LD Organization schema with placeholders. Lazy-load route pages (React.lazy + Suspense), lazy images, no heavy libraries, fonts with display=swap.

Make every nav link and CTA functional. Prioritise credibility and conversions over decoration.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://samvora-digital-spark.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/049b60c5-e385-402c-ba58-39e98852b895).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
