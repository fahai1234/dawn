# Image Plan — OontZ Theme

The theme currently uses **real Shopify CDN product imagery** that's already in your store (verified 200 OK on every URL). That means it renders correctly the moment you push the theme — no broken image placeholders. Here's what's hardcoded and what to upgrade.

---

## What's already wired (no action needed)

| Section | Image (live Shopify CDN) | Notes |
|---|---|---|
| Hero background (faded) | `Image1.jpg` (3XL Ultra hero shot) | Dark gradient overlay, blurred, 28% opacity |
| Heritage card | `oontzprobluetoothspeaker.jpg` | Dark mode, mix-blend luminosity |
| Lifestyle — Pool | `PoolLifestylePro.jpg` | Live Shopify CDN |
| Lifestyle — Boat | `OTW_Angle-3-PRO_on-boat_hero-border.jpg` | Live Shopify CDN |
| Lifestyle — Home | `YogaLifestylePro.jpg` | Live Shopify CDN |
| Comparison page thumbnails | All 5 hero product shots from `cdn.shopify.com` | Live Shopify CDN |

These will render immediately on push. The hero, heritage, and lifestyle cards all use CSS gradients + product imagery + animations so the site looks **finished** the second you preview it — no "upload image here" empty boxes.

---

## What to upgrade (in priority order)

These are the images that would push the theme from 8/10 to 10/10. Pick whichever approach you prefer (generate, hire, or stock).

### 1. Custom hero background (highest impact)

**Current:** A blurred 3XL Ultra product shot as backdrop, dark navy gradient on top.
**Better:** A real lifestyle hero — speaker in a credible, aspirational scene.

**ChatGPT / Midjourney prompt:**
> Cinematic wide-angle photograph of an OontZ Angle 3 cylindrical Bluetooth speaker (matte black, hexagonal end caps, fabric grille) sitting on weathered wooden dock planks at golden hour. Soft sunlight reflecting off a calm lake in the blurred background. Beads of water on the speaker. Shallow depth of field, 35mm lens, Fuji film aesthetic, warm tones, ultra-realistic, 4K. Wide horizontal composition with empty space on the left third for headline text. Dark mood with rim lighting on the speaker.

Aspect: **2560 × 1440** (16:9) or **3000 × 1200** (wide banner)

After generating, upload via Shopify admin → Files, then in the homepage Hero section edit the `custom_liquid` block and replace the `background-image` URL.

### 2. Heritage "founder" visual

**Current:** Faded product shot in dark gradient with a Henry Kloss quote.
**Better:** A vintage-coded image evoking 1980s Cambridge audio engineering.

**ChatGPT / Midjourney prompt:**
> Vintage-style monochrome photograph in the style of a 1980s audio engineering magazine: an engineer's workbench in Cambridge Massachusetts circa 1988. A pair of bookshelf loudspeakers, an oscilloscope, soldering iron, sheets of speaker driver schematics. Warm tungsten lighting, slight film grain, dust motes in the air. Documentary photo aesthetic. Portrait orientation 4:5.

Aspect: **1600 × 2000** (4:5)

### 3. Lifestyle card — upgrade to in-house if possible

The three Shopify CDN lifestyle shots work but are 8 years old and low-resolution. If you can reshoot:

- **Pool/Beach:** OontZ floating in a pool inflatable, sunset lighting, hand reaching for it
- **Boat/Dock:** OontZ clipped to a marine railing, wake spray, GoPro aesthetic
- **Home/Travel:** OontZ on a desk next to MacBook and morning coffee, soft window light, lifestyle-tech aesthetic

If you'd rather generate:

> Sunset pool party photograph, OontZ Angle 3 cylindrical Bluetooth speaker on the edge of an infinity pool, water droplets, blurred figures laughing in background, warm orange and pink sky, cinematic, ultra-realistic, 4:5 portrait. Empty top half for headline overlay.

### 4. About page hero

**Current:** Solid dark color (color scheme 3 background).
**Better:** A montage or single iconic image — a vintage Cambridge SoundWorks Ensemble speaker next to a modern Angle 3, side by side, on a clean white surface. Shows the lineage at a glance.

**Prompt:**
> Studio product photograph: a vintage 1990s bookshelf loudspeaker (rectangular, wood-veneer cabinet, large round woofer, soft dome tweeter, brand name removed) sitting beside a modern matte-black cylindrical Bluetooth speaker on a polished concrete surface. Soft north-facing window light. Clean editorial composition. Wide aspect ratio 16:9. Photorealistic, sharp, magazine quality.

### 5. Logo

Your current site references `OontZ_by_CSW-100_236x.jpg` in Shopify Files — that's a real logo asset. **In the theme editor → Settings → Logo, point to that file.** The hero header will render the "OontZ by Cambridge SoundWorks" wordmark instantly. No new asset needed.

---

## Quick way to add a generated image to the theme

1. Generate with ChatGPT (Image Gen) or Midjourney or Krea
2. Save the file
3. Shopify admin → Content → Files → Upload
4. Copy the file's CDN URL (right-click the uploaded thumbnail)
5. Open `templates/index.json` in this folder
6. Find `background-image:url('...')` in the section you want to change
7. Paste the new URL, save, run `shopify theme push --theme=162517745900`

---

## What the homepage looks like right now (without any uploads)

- **Hero:** Dark navy gradient + blurred 3XL Ultra silhouette + pulsing orange dot + animated stats. Looks polished, not empty.
- **Stats bar:** Four big numbers in a clean grid with hover states.
- **Best sellers:** Dawn-native grid pulling real product images automatically from your Shopify catalog.
- **Heritage:** Split layout with a dark "founder card" containing a Henry Kloss quote + product silhouette, paired with timeline pills.
- **Why OontZ:** Four cards with inline SVG icons (gradient backgrounds), no images required.
- **Featured Angle 3 Pro:** Dawn-native, pulls product image automatically.
- **Lifestyle:** Three full-bleed image cards using the live Pool / Boat / Yoga shots from your existing Shopify CDN.
- **Reviews proof:** Massive "142,000+" headline with animated rating bars (CSS animations baked in).
- **Sound demo:** YouTube video embed.
- **Guarantee:** Dark gradient card with 3 numbered steps and 4 SVG trust badges.
- **Newsletter:** Dawn-native email capture.

All animations are pure CSS (pulse on hero dot, growing rating bars, hover lift on cards, image zoom on lifestyle hover) — no JavaScript dependencies.
