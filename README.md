# OontZ Theme — built on Dawn 15.4.1

A custom Shopify theme for theoontz.com, scaffolded from Shopify's Dawn reference theme and rebuilt around the OontZ brand story: 37 years of Cambridge SoundWorks heritage, 142,000+ five-star Amazon reviews, and a 3-Step Happiness Guarantee.

## Content backbone (researched, citation-ready)

- **Heritage:** Cambridge SoundWorks was co-founded in 1988 by Henry Kloss + Tom DeVesto in Cambridge, MA. Kloss also co-founded Acoustic Research (1954), KLH (1957), Advent Corporation (1967), Kloss Video (1977), and Tivoli Audio (2000).
- **Hall of Fame:** Henry Kloss inducted into the Consumer Electronics Hall of Fame in 2000 — inaugural class alongside Nikola Tesla, Alexander Graham Bell, Ray Dolby, and Sony's Akio Morita.
- **Inventions:** Kloss co-invented the acoustic suspension loudspeaker (AR-1, 1952), pioneered the hi-fi cassette deck, and won an Emmy for the Advent VideoBeam 1000 projection TV.
- **OontZ launch:** 2013 (Angle series). Angle 3 launched 2016.
- **Reviews:** OontZ Angle 3 has 142,000+ five-star ratings on Amazon. OontZ Angle 3 Plus has ~189,000 customer reviews. Angle 3 and Angle Solo are consistently in Amazon's best-seller lists for portable Bluetooth speakers.

## What's customized vs. stock Dawn

- **Brand colors:** Ink `#0A0E1A` (primary), Sunset orange `#FF6A2C` (accent), schemes 3/5 dark, scheme 4 orange
- **Typography:** Archivo (headings) + Inter (body) — modern audio-tech aesthetic
- **Layout:** 1400px page width, 12px card radius, 6px button radius, soft card shadows
- **Sticky mobile add-to-cart** baked into CSS (directly fixes the mobile cart-add problem found in the audit)
- **Strikethrough sale pricing** that actually renders correctly
- **Homepage (`templates/index.json`):**
  1. Announcement bar — "142,000+ five-star reviews · #1 Amazon Best Seller · Free shipping"
  2. Hero — "The most-reviewed Bluetooth speaker on Amazon"
  3. Social proof bar — 4 big stats (142K / #1 / 37 years / Hall of Fame)
  4. Best Sellers grid (ratings + quick-add enabled)
  5. Heritage section — Henry Kloss + Cambridge SoundWorks story
  6. Why OontZ — 4 differentiators vs JBL/Bose
  7. Featured Angle 3 Pro
  8. Reviews proof section (with hook for Judge.me/Yotpo)
  9. Browse by lifestyle
  10. Sound demo video
  11. 3-Step Happiness Guarantee strip
  12. Email signup (10% off)
- **About page (`templates/page.about.json`):** Hero + 8-step timeline (1954 AR → today) + values + by-the-numbers proof strip + CTA
- **Guarantee page (`templates/page.guarantee.json`):** Hero + 3-step happiness guarantee + what's covered + trust close
- **Comparison page (`templates/page.compare.json`):** Side-by-side specs across Solo / Angle 3 / Ultra / Pro / 3XL Ultra

## To deploy as a preview theme (unpublished — safe)

Install Shopify CLI on your machine, then from this folder:

```bash
# one-time
npm install -g @shopify/cli @shopify/theme

# from /Users/danielz/Documents/Claude/Projects/Oontz/oontz-theme
shopify theme push --unpublished --store theoontz.com --theme "OontZ - New Design (Preview)"
```

This uploads it as an unpublished theme. Preview from Shopify admin -> Online Store -> Themes -> "Preview" next to the new theme. The live site is not affected until you click Publish.

## Local development (live reload)

```bash
shopify theme dev --store theoontz.com
```

This serves the theme at http://127.0.0.1:9292 with hot reload.

## Required follow-up work (do in Shopify admin after pushing)

1. Upload a real Oontz logo via theme editor (Settings -> Logo)
2. Create Shopify pages with handles `about`, `compare`, `guarantee` — the templates auto-bind
3. Create use-case collections (Outdoor, Pool & Beach, Earbuds) and wire into "Shop by Lifestyle"
4. Install a reviews app (Judge.me free tier or Yotpo) and add the app block to PDP + homepage reviews section
5. Upload hero image for the homepage banner
6. Clean up product titles per the audit (the redesign exposes how bloated they are)
7. Update Main menu navigation: drop legal links from "Help", add "Compare", "About", "Guarantee"
8. Refresh meta description and OG image in Online Store -> Preferences

## Phase 2 (not in this scaffold)

- Custom PDP template with comparison strip, sticky CTA, FAQ accordion
- Metafield-wired collection facets (watts, IPX, battery, range)
- Reviews app block integration (replaces placeholder)
- Bundle product configuration for AOV lift
