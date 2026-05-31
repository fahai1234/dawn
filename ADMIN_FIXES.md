# Admin-Side Fixes (outside the theme)

These are issues that can't be fixed by editing theme files. They need to be done in Shopify admin or the file editor.

## High priority

### 1. "console.log('236')" allegedly in the nav (NOT REPRODUCED)
ChatGPT audit claimed a visible `console.log("236")` item appears in the header. I curl-tested the live homepage and three product pages — **no such string exists in the rendered HTML**. The only "236" hits in source are inside CSS section IDs (e.g. `template--22361038651628__89da27c4`) and SVG path data, which are not user-visible. Most likely a hallucination from the AI audit. **No action needed unless you've personally seen the debug text appear in your browser** — if so, send a screenshot and I'll trace it.

### 2. Verify broken manual / PDF links
Per the ChatGPT audit, these manuals threw errors when its tool tried to open them:
- Angle 3 Gen 5 manual
- Ultra Gen 4 manual
- Pro Gen 2 manual
- Soundbar manual
- BudZ Ultra manual
- Any manual hosted on `static1.squarespace.com` (from the contact page)

**Action:** In Shopify admin → Content → Files, search each manual filename and confirm it's uploaded and accessible. Re-host any Squarespace-hosted PDFs in Shopify Files so they don't depend on a third-party CDN.

### 3. Fix the "About Us" page typo (live site only)
The current live About Us page contains "todays market" (missing apostrophe). The new theme ships with a fresh About page (`/pages/about`) so once you publish, the old page can be archived. Until then, edit the existing page in admin → Pages → About Us.

### 4. Memorial Day promo missing expiration
Live collection pages mention `MEMORIAL26` and `SAVE15` codes with no end date. **Action:** add "Ends Tuesday, May 27" or similar to the promo banner copy in admin → Discounts. Stale promo codes erode urgency and look unmaintained.

## Medium priority

### 5. Sold-out products in collection grids
The live Accessories collection shows multiple sold-out products mixed with in-stock (Adapter Gen 1, Budz Accessory Kit, Mounting Strap, Replacement Battery). Options:
- **Sort by availability** in admin → Collections → Accessories → Products → Sort: Best Selling, then manually pin in-stock first
- **Add "Notify me when back in stock"** — install Klaviyo Back in Stock or Shopify's built-in notification flow
- **Archive permanently out-of-stock** — Adapter Gen 1 has been zero inventory for months; consider archiving the product

### 6. Modernize support / pairing guides
The current pairing guide prominently shows Windows 7 and Windows 8 instructions. Update in admin → Online Store → Pages → pairing page:
- Add Windows 11 instructions
- Add current iOS / macOS / Android (refresh screenshots)
- Remove or de-emphasize Windows 7/8 (now 12+ years old)

### 7. Clean up product titles
Several products have Amazon-style stuffed titles. Edit each in admin → Products:

| Current | Recommended |
|---|---|
| Oontz Angle 3®(4th Gen)- Portable Bluetooth Speaker, 12W Stereo Sound, 24 hour playtime, Waterproof, Great Gift | **OontZ Angle 3 (4th Gen)** |
| OontZ® Angle 3 Ultra... Bluetooth Speaker | **OontZ Angle 3 Ultra** |
| Oontz® Angle 3XL (2nd Gen) | **OontZ Angle 3XL** |
| SoundWorks® - Oontz® Clip Bluetooth Speaker | **OontZ Clip** |
| SoundWorks® - Oontz Angle 3® Pro Soundbar | **OontZ Soundbar** |
| Replacement Battery for the OontZ Angle 3XL and OontZ Angle 3XL ULTRA | **Replacement Battery — Angle 3XL / 3XL Ultra** |

Move spec details (12W, 24-hour, etc.) into the body description or as the meta-title for SEO. Leave the H1 (product title) clean.

### 8. Clean up collection filter tags
The Speakers collection currently exposes 37 tag-based filters like "big Bluetooth speaker", "Coke Red", "Gifts for women", "Pro Boat". These are old SEO tags being used as facets. Action in admin → Products → bulk edit tags:
- Strip merchandising tags (gifts for X, big speaker, etc.)
- Replace facets with metafields: Watts, Battery Hours, IPX Rating, Range, Use Case
- New theme's filter system will pick up metafields automatically once you wire them via admin → Settings → Custom data → Products

### 9. Active review widget — Yotpo (already installed)
Confirmed via live PDP HTML: site loads Yotpo widget with app key `zBOS018g5K41CZfrYe9btq0EwljazhaPSt2Xyamt`. After publishing the new theme:
- Theme editor → Product template → Add block → "Yotpo: Reviews Widget"
- Theme editor → Homepage → in "Reviews proof" section, replace the placeholder with the Yotpo "Reviews Carousel" or "Star Rating" block
- Theme editor → Collection page → Product card → add Yotpo "Star Rating" badge

### 10. Create the 3 new Shopify pages
The new theme has page templates that need a matching Shopify page to render. In admin → Pages → Add page:
- Title **About**, handle `about`, theme template **about**
- Title **Compare**, handle `compare`, theme template **compare**  
- Title **Guarantee**, handle `guarantee`, theme template **guarantee**

## Low priority / nice to have

- **Add image alt text** to all product photos (descriptive — "OontZ Angle 3 at the pool" not the default product title repeated)
- **Search page** is currently bare — once published, add popular search suggestions via theme editor
- **Add FAQ structured data (JSON-LD)** to the new homepage FAQ section for SEO rich results
- **Set up Klaviyo Back in Stock** flow for the OOS accessories
