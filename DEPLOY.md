# Deploy the New OontZ Theme — Step by Step

This guide gets your new theme onto theoontz.com as an unpublished preview, so you can browse the full site with the new design before deciding to go live. **Your current live site is not touched** until you explicitly publish.

---

## Prerequisites (one-time, ~5 min)

You need Node.js 18+ and Shopify CLI installed on your Mac.

```bash
# Check node — should be 18 or higher
node --version

# If you don't have it, install via Homebrew:
brew install node

# Install Shopify CLI globally
npm install -g @shopify/cli @shopify/theme

# Verify
shopify version
```

---

## Step 1 — Push the theme as an unpublished preview

From Terminal:

```bash
cd "/Users/danielz/Documents/Claude/Projects/Oontz/oontz-theme"
shopify theme push --unpublished --store theoontz.com --theme "OontZ - New Design"
```

You'll get a browser prompt to log in to your Shopify store. After login, the CLI uploads every file. Takes about 60 seconds.

When it finishes you'll see a URL like:
```
View your theme: https://theoontz.com?preview_theme_id=123456
```

That URL shows the new theme to you and only you, on the real site, with the real catalog. Live shoppers see the old theme.

---

## Step 2 — Configure the parts that need a human (~15 min)

Once the theme is uploaded, in Shopify admin -> Online Store -> Themes, click **Customize** on the new theme.

1. **Logo:** Settings -> Logo -> upload a clean Oontz logo PNG (the current site has a broken logo asset)
2. **Hero image:** Home page -> Hero section -> upload an image (lifestyle shot of the Angle 3 in use, ideally pool/outdoor)
3. **Create 3 Shopify pages** (Online Store -> Pages -> Add page):
   - Title "About", handle `about`, theme template **about** -> renders at /pages/about
   - Title "Compare", handle `compare`, theme template **compare** -> renders at /pages/compare
   - Title "Guarantee", handle `guarantee`, theme template **guarantee** -> renders at /pages/guarantee
4. **Best Sellers collection:** confirm the "Best Sellers" collection (handle: angle-3-products) has your 6 hero SKUs in the right order
5. **Lifestyle collections:** create (if missing) Outdoor, Pool & Beach, Earbuds collections, then wire them into the "Shop by Lifestyle" section of the homepage
6. **Navigation:** Online Store -> Navigation -> Main menu -> remove legal links from "Help", add "Compare", "About", "Guarantee" linking to the new pages

---

## Step 3 — Install a reviews app (~5 min)

The biggest single conversion lift after the redesign is reviews on the PDP and product cards.

1. Shopify App Store -> install **Judge.me** (free tier works) OR **Yotpo**
2. Follow their setup wizard
3. In the new theme's editor, drop the reviews app block into the PDP and homepage where the "Reviews placeholder" is

---

## Step 4 — Preview, iterate, and publish

1. Browse the preview URL from Step 1 on desktop and mobile
2. Check PDPs for the top 3 sellers: Angle 3, Angle 3 Pro, Angle 3 Ultra
3. Walk through cart and checkout (use a test order in Shopify with Bogus Gateway)
4. When ready: Online Store -> Themes -> next to "OontZ - New Design" -> Actions -> Publish

---

## Rollback

If something breaks after publishing, the old theme is still in your theme library. Just go to Themes -> Actions -> Publish on the old one. Zero data loss.

---

## Pushing future updates

When you (or I) change files in `/Users/danielz/Documents/Claude/Projects/Oontz/oontz-theme/`, push them back to the same theme:

```bash
cd "/Users/danielz/Documents/Claude/Projects/Oontz/oontz-theme"
shopify theme push --theme "OontZ - New Design"
```

For interactive editing with live reload:

```bash
shopify theme dev --store theoontz.com
```
