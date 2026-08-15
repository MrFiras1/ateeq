# Ateeq Mobile Store — Research and Implementation Plan

**Prepared:** 15 August 2026 · **Demo implementation updated:** 16 August 2026  
**Planning market assumption:** Saudi Arabia (confirm in Phase 0)  
**Primary device:** Mobile web (design baseline: 390 × 844 CSS px; support 320–430 px first)  
**Catalog focus:** Mobile phones, consumer electronics, and kids' toys  
**Repository:** Next.js 16.3.1, React 19.2.8, TypeScript, Tailwind CSS 4

## Implementation snapshot — interactive demo

The repository now contains a complete, navigable storefront demo rather than a single landing page. The implementation follows the research direction while intentionally keeping commercial systems out of scope until the Phase 0 business decisions are made.

### Implemented now

- A responsive global shell with the supplied Ateeq mark, desktop and mobile navigation, search entry points, delivery context, a five-item mobile bottom bar, footer, visible focus states, safe-area spacing, reduced-motion support, loading states, and feedback toasts.
- Home merchandising, department navigation, product rails, value/trust messaging, needs-based discovery, new arrivals, offers, and a toy age finder.
- Static department routes for `/category/mobiles`, `/category/electronics`, and `/category/toys`, with subcategory, brand, price, sort, grid-density, and mobile filter-sheet controls.
- Sixteen demo products across mobiles, electronics, and toys, plus statically generated product-detail pages with image selection, variants, swatches, age/safety notes, fulfillment choices, installment presentation, specifications, related products, wishlist, compare, and sticky mobile add-to-cart controls.
- Search, offers, brands, wishlist, cart, three-product comparison, three-step checkout, order confirmation, order tracking, account demonstration, help/FAQ, About, policy, loading, and not-found experiences.
- Browser-local cart, quantity, wishlist, comparison, language-direction, and toast state. Demo state persists with `localStorage`; no account, payment, or personal checkout data is transmitted.
- Persistent light/dark appearance with system-preference fallback, a pre-paint theme initializer, accessible controls in the header and mobile drawer, and dark tokens for every store, form, shopping, support, and policy surface.
- Complete English/Arabic storefront copy across the global shell, home, catalog, product data, search, cart, wishlist, compare, checkout, account, support, tracking, About, policies, error states, notifications, form labels, and assistive text. Arabic mode applies RTL layout, Arabic typography, localized product/specification text, localized Saudi Riyal formatting, mirrored directional icons, and saved language preference.
- Photo-led discovery replaces decorative category pictograms with reviewed real-world Unsplash photography for smartphones, laptops, audio, wearables, gaming, building sets, early-years play, and outdoor play. Functional interface icons remain where they improve recognition and accessibility.
- A reduced-motion-aware scroll system now reveals headings, trust points, category photos, product cards, offer blocks, need cards, age guidance, and route-specific content with staggered fade, scale, and direction-aware slide motion. The home page receives the richest choreography, while catalog, product, shopping, checkout, support, account, About, and policy pages use a quieter version of the same motion language.
- Optimized `next/image` usage with a restricted Unsplash host pattern, locally extracted Ateeq logo asset, responsive image sizes, SEO metadata, and real web-sourced photography throughout, including the social preview.

### Demo route map

```text
/
/category/[mobiles|electronics|toys]
/product/[product-slug]
/search
/offers
/brands
/wishlist
/cart
/compare
/checkout
/order-success
/track-order
/account
/help
/about
/policies/[delivery|returns|warranty|privacy]
```

### Intentionally deferred to production

- Real catalog/POS inventory, pricing, branch stock, promotions, reviews, tax invoices, payment, shipping, order, notification, and customer-account integrations.
- Server validation, fraud controls, inventory reservation, idempotent order/payment handling, signed webhooks, real order lookup, consent management, analytics, and production observability.
- Complete Arabic copy and locale URLs. The demo language control proves RTL layout mirroring; the production requirement remains fully translated `/ar` and `/en` experiences with localized product, validation, policy, and support content.
- Verified legal identity, CR/VAT details, live branch information, operational delivery promises, final policies, and Saudi compliance review. All current commercial details, prices, contacts, addresses, and policies are illustrative.

The long-term architecture and implementation sequence below remain the production roadmap. The demo is a validated interaction and design foundation, not an authorization to skip the business, compliance, and backend decision gates.

## 1. Executive direction

Build Ateeq as a fast, Arabic-first, bilingual storefront that feels like a focused local shop rather than a crowded marketplace. The experience should combine:

- Jarir's local trust, product specifications, warranty, installments, and pickup clarity.
- Carrefour's location-aware fulfillment and app-like mobile navigation.
- Mumzworld's age-first toy discovery and rich toy content.
- Apple's hierarchy, restraint, typography, and product storytelling.
- Noon's compact merchandising, quick category discovery, and useful buying-guide paths.

The differentiator should be confidence: shoppers can quickly find the exact device or an age-appropriate toy, understand whether it is authentic and locally warranted, see the real configured delivery or pickup promise, and check out without friction.

### Product principles

1. **Search before spectacle.** Search, departments, location, and cart must be immediately usable.
2. **Arabic is a complete experience.** RTL, product data, errors, policies, checkout, order messages, and support all need Arabic—not only the header.
3. **One phone-width canvas.** No page-level horizontal overflow at 320 px or above.
4. **Show decision-making facts early.** Price, VAT, variant, warranty, stock, delivery, age/safety, and return eligibility belong near the purchase action.
5. **Local trust is functional.** Show verifiable business details, genuine-product commitments, payment methods, warranty provider, supported fulfillment, and support routes.
6. **Promotions must not block shopping.** No competing cookie, app, chat, sign-in, and campaign overlays.
7. **Keep JavaScript selective.** Catalog and product content should render on the server; client code should be limited to genuinely interactive controls.

## 2. Research method and limits

Ten benchmark stores were reviewed through the ChatGPT Chrome extension on 15 August 2026 at a 390 × 844 responsive viewport. Home and category/listing pages were reviewed where safely reachable; deeper pages were sampled selectively. The two PDPs inspected in depth were Jarir's Samsung Galaxy Z Fold8 Ultra page and Mumzworld's Little Learners art-table page. This was a responsive-layout and content-pattern review, not a controlled performance benchmark, accessibility audit, or real-handset usability study.

This is a **benchmark cohort selected for category leadership, Saudi/GCC relevance, and transferable mobile patterns**, not a claim of audited traffic rank.

- Virgin Megastore's Saudi domain displayed a certificate warning, so the active UAE storefront was used as the GCC design reference.
- Best Buy triggered a browser security interstitial in this environment. It was not bypassed; Target was used as the tenth mixed electronics/toys benchmark.
- In this Chrome session, LEGO displayed an entry dialog separating LEGO.com shopping/support from the children's Play Zone. It was not dismissed; only the visible dialog and accessible page structure were reviewed. This session-specific behavior should be rechecked on real devices before using it as a product decision.
- Some sites adapt by user agent as well as viewport. The notes below describe what was actually rendered by Chrome at the test width.

## 3. 10-site benchmark cohort findings

| Benchmark | Mobile/content strengths | Friction observed | What Ateeq should take |
|---|---|---|---|
| [Amazon Saudi](https://www.amazon.sa/) | Search-led shopping, deep category taxonomy, exhaustive filters, reviews, delivery localization, Arabic/English switch, and mature recommendations. | In this desktop-user-agent responsive-view session, the homepage and mobile-phone listing retained an approximately 1000 px desktop canvas, causing horizontal overflow and a squeezed sidebar. This was not reproduced on a real handset and should not be treated as Amazon's normal mobile rendering. | Adopt search coverage, filters, reviews, and delivery context. Independently enforce a true one-phone-width layout. |
| [noon Saudi](https://www.noon.com/saudi-en/) | Highly visible search and location, compact header, category strip, campaign landing modules, buying-guide/price/use-case paths, two-column cards, and quick add. | Dense promotion stack and a first-visit cookie sheet obscured a large part of the first screen. Numerous contained horizontal rails increase visual density. | Use compact merchandising, buying guides, and quick category routes while enforcing a strict overlay and density budget. |
| [Jarir Saudi](https://www.jarir.com/sa-en/) | Excellent local reference: compact header, image-led department tiles, brand and price browsing, best-seller/new/trending paths, installments, trust promises, and rich product specifications. The sampled PDP exposes SKU/model, variants, VAT, warranty, delivery date, one-hour pickup, compare, bundles, and reviews. Arabic layout properly mirrors navigation and campaign direction. | Category landing pages can put many promotional modules before the actual products. In the observed first-visit state, the PDP consent dialog covered most of the purchase area. | Use Jarir as the core reference for electronics data, warranty, installments, branch pickup, comparison, and RTL behavior. Keep product grids reachable sooner and consent UI smaller. |
| [eXtra Saudi](https://www.extra.com/en-sa/) | Location-aware electronics shopping, story-style campaign chips, large hero, service messaging, detailed product count, filter/sort controls, grid/list switch, two-column cards, ratings, quick add, and installment badges. | This session showed a prolonged homepage skeleton before useful campaign imagery appeared; it was an observation, not a controlled speed measurement. First-visit cookie and chat panels competed for the lower viewport. | Adopt electronics-specific filters, service attachment, and clear filter/sort controls. Delay chat and third-party widgets and reserve stable image space. |
| [Virgin Megastore UAE](https://www.virginmegastore.ae/en/) | Clean red/white identity, simple icon header plus full-width search, lifestyle-led hero, cross-merchandising across tech/toys/gifts, product count, readable two-column cards, ratings, and a sticky bottom sort/filter control. | A vertical feedback tab consumed edge space; horizontally clipped cards require obvious scroll affordance. Saudi domain was not safely reachable during review. | Use the clean lifestyle presentation and sticky sort/filter pattern. Avoid persistent feedback tabs on phones. Treat the UAE site as inspiration, not a Saudi operational reference. |
| [Carrefour Saudi](https://www.carrefourksa.com/mafsau/en/) | Strongest omnichannel pattern observed in this cohort: prominent 30-minute, 60-minute, scheduled, and electronics modes; location selection; large search; compact deal tiles; delivery time and stock on cards; quick add; and a labeled five-item bottom nav. | The observed first-visit cookie panel consumed roughly the bottom quarter of the screen. Mode choices add header height and need prioritization for a smaller catalog. | Use address/branch context, explicit fulfillment promise, card-level availability, and labeled bottom navigation. Simplify to Ateeq's real delivery/pickup modes. |
| [Mumzworld Saudi](https://www.mumzworld.com/sa-en/) | Strongest kids/toys reference observed in this cohort: age-first discovery, toy finder, category/brand/outdoor paths, playful but structured visuals, fixed bottom nav, two-column cards, wishlist/quick add, and delivery labels. The sampled PDP includes VAT, BNPL, return/authenticity signals, sticky cart CTA, features, FAQ, age, dimensions, weight, ratings, and review translation. | App banner consumes valuable height; the sampled PDP had a cramped breadcrumb, and recommended age appeared well below a large gallery/buy area. | Make age a first-class filter and surface age/safety near the price. Reuse rich content, gift-wrap potential, and sticky cart CTA with a smaller top chrome. |
| [Apple Saudi](https://www.apple.com/sa/) | Strongest visual hierarchy observed in this cohort: minimal navigation, one idea per section, excellent typography, focused CTAs, responsive imagery, family selector, lineup comparison, finish swatches, pricing, trade-in, delivery, and guided-shopping stories. | Its sparse homepage pattern needs to be paired with conventional search, PLP, and filtering for a broad multi-brand catalog. | Use Apple's restraint, spacing, type hierarchy, imagery, and compare/storytelling patterns for featured products and department landing pages. |
| [LEGO Saudi](https://www.lego.com/en-sa) | The reviewed page structure offers playful editorial content; clear age bands (1.5+, 4+, 6+, 9+, 13+, 18+); and discovery by age, interest, budget, and gifting occasion. The session also showed a shop/support versus Play Zone entry dialog. | The session-specific entry dialog prevented visual review of the unobscured storefront without dismissal. It should not be generalized as universal behavior until rechecked on real devices. | Adopt age/interest/occasion discovery and playful visual tone. Avoid forced age or audience gates before ordinary browsing unless legally required. |
| [Target](https://www.target.com/c/toys-games/-/N-5xtb0) | Clear fulfillment/store strip, full-width search, accessible navigation, horizontal category chips, “show all,” prominent age grid, tabs for trending categories, product rails, and same-day fulfillment messaging. | An unsolicited sign-in tooltip covered much of the first screen; sponsored modules and many rails dilute focus. | Use category chips, age grid, fulfillment context, and explicit “show all.” Do not interrupt anonymous shoppers with sign-in prompts. |

## 4. Cross-site decisions

### Adopt

- A compact first row with menu, logo, cart, and language; a full-width search row immediately below it.
- A short location/delivery pill that opens a bottom sheet for city, district, delivery, or branch pickup.
- Progressive location collection: allow ordinary browsing without a precise address; request only the minimum city/branch context needed, and ask for exact location when calculating stock, delivery, or checkout.
- Three first-level departments: **Mobiles**, **Electronics**, and **Toys**. Add **Offers** and **Brands** as direct routes.
- A labeled mobile bottom navigation: Home, Categories, Search, Cart, and Account/Orders. Search may be omitted from the bottom bar if the sticky header keeps it continuously visible.
- Two-column product grids at common phone widths; one column only at very narrow widths or for compare-heavy cards.
- Category-specific guided discovery:
  - Mobiles by brand, price, operating system, storage, and use case.
  - Electronics by category, compatibility, brand, and use case.
  - Toys by age, skill, type, indoor/outdoor, theme, and price.
- Full-screen filter sheets with a sticky “Show N products” action and removable filter chips on the listing page.
- Exact delivery/pickup messaging on product cards and PDPs when inventory data supports it.
- A sticky add-to-cart area only after the primary buy block begins to leave the viewport.
- Electronics comparison for up to three products, emphasizing differences.
- Explicit local warranty, genuine-product, returns, payment, and support information.
- Accessible benchmark patterns: skip links, labeled search and icon actions, named carousel controls, visible focus, keyboard alternatives, and live status announcements.
- Decision-point service disclosure where operationally real: mada/Apple Pay, transparent BNPL terms, warranty/installation, and WhatsApp support.

### Avoid

- Desktop sidebars or minimum-width canvases on phones.
- Forced sign-in, app-install, age, or destination gates before ordinary browsing.
- More than one blocking overlay. Consent must be compact; chat must remain collapsed; app promotion must not be sticky.
- Auto-rotating, text-heavy hero carousels. Use one primary campaign with manual controls and pause behavior if a carousel is necessary. Contained horizontal carousels are acceptable when they do not create page-level overflow, expose a visible next-card affordance, and include “View all.”
- Long promotional landing content before the product grid without a visible “Shop products” anchor.
- Icon-only actions without accessible labels.
- Quick add for products that require storage, color, size, age, or other variant selection.
- Artificial countdown timers, unclear discount math, decorative trust badges, or delivery promises not backed by stock data.

## 5. Target customer journeys

The first release must make these journeys fast and testable:

1. A shopper searches for an exact model such as “A55 256GB,” chooses the correct regional variant/color, confirms warranty and delivery, and checks out.
2. A budget shopper browses phones below a price threshold, compares two or three products, and understands installment options.
3. A parent finds a safe toy for a child's age, budget, and interest; confirms size, included pieces, battery needs, and warning information.
4. A shopper finds a compatible accessory using device/model compatibility.
5. A local customer selects a supported delivery method and sees a credible fulfillment window before payment. If branch pickup is in launch scope, the customer also checks branch stock and reserves pickup.
6. A returning customer tracks an order or starts a return/warranty request without searching through the site footer.

## 6. Information architecture and routes

Recommended App Router structure:

```text
app/
  page.tsx                  # explicit redirect/locale entry
  [locale]/
    layout.tsx
    page.tsx
    offers/page.tsx
    brands/page.tsx
    search/page.tsx
    category/[slug]/page.tsx
    product/[slug]/page.tsx
    compare/page.tsx
    cart/page.tsx
    checkout/page.tsx
    order/[orderId]/page.tsx
    track-order/page.tsx
    account/                # conditional if accounts enter approved scope
      orders/page.tsx
      addresses/page.tsx
      returns/page.tsx
    help/page.tsx
    contact/page.tsx
    policies/
      shipping/page.tsx
      returns/page.tsx
      warranty/page.tsx
      privacy/page.tsx
      terms/page.tsx
  sitemap.ts
  robots.ts
  manifest.ts
  api/                      # conditional secure BFF boundary
    checkout/route.ts
    webhooks/[provider]/route.ts
proxy.ts                    # optional locale negotiation/redirect boundary
```

Use `/ar` and `/en` consistently, with Arabic as the default market experience. Add an explicit `/` redirect or locale negotiation path; whitelist only `ar` and `en`, call `notFound()` for unsupported locale segments, and use `generateStaticParams()` where appropriate. If `proxy.ts` performs negotiation, exclude assets, APIs, and framework internals from its matcher. The language switch must preserve the equivalent route, query/filter state, and cart. If the business prefers Arabic at `/`, decide that before implementation and establish redirects/canonicals once; do not change URL strategy after launch.

Guest order lookup is required for MVP. The `account/*` routes are conditional until the business explicitly approves account scope; do not build authentication, saved addresses, or account order history merely because the routes appear in the long-term map.

### Primary navigation

- Mobiles
- Electronics
- Toys
- Offers
- Brands
- Delivery / Pickup (only the modes Ateeq actually offers)
- Track Order
- Help / WhatsApp / Call

## 7. Mobile page specifications

### 7.1 Global shell

**Header**

- Optional, non-sticky announcement strip for one message only.
- Sticky utility row: menu, Ateeq logo, language, cart count.
- Sticky full-width search field with visible placeholder and submit affordance.
- Location/fulfillment pill beneath search when a destination is known or required.
- Keep the total sticky header near 112 px and below 128 px at 390 px width.

**Bottom navigation**

- Five labeled destinations maximum.
- Account position can become “Orders” if guest order lookup is more valuable at launch.
- Respect iOS safe-area insets and never overlap cookie consent, keyboard, or sticky cart CTA.
- Permit only one persistent bottom layer: the PDP sticky buy bar replaces the bottom navigation, checkout hides the bottom navigation and uses a compact header, and fixed controls must disappear or reflow while the keyboard is open.

**Footer**

- Contact, WhatsApp/phone, branches/hours, policies, CR/license, VAT number, Saudi Business Center verification, payment methods, delivery partners, and social links.
- Accordion groups on mobile; all links accessible without installing the app.

### 7.2 Homepage order

1. Header, search, and location.
2. Compact horizontal department chips.
3. One primary campaign with a clear CTA.
4. Three large department cards: Mobiles, Electronics, Toys.
5. “Today's offers” product rail.
6. Mobile discovery: brand chips, price bands, newest/best sellers.
7. Toy discovery by age with illustrated age cards.
8. Electronics categories and compatibility/use-case shortcuts.
9. Best sellers / recently viewed (only when real data exists).
10. Service row: authentic products, local warranty, delivery/pickup, secure payment, returns.
11. Branch/contact strip and footer.

Do not allow more than two horizontally scrolling modules in immediate succession. Every rail needs an obvious partial next card or next control plus a “View all” link.

### 7.3 Search

- Search Arabic and English names, transliterations, common misspellings, brand/model codes, SKUs, storage/RAM/network terms, and use-case queries.
- Normalize Arabic diacritics, tatweel, and common Alef/Ya variants in the index while preserving the user's displayed query.
- Autocomplete groups: products, categories, brands, and popular/recent searches.
- Product suggestions should include thumbnail, exact model, and price where space permits.
- Zero-results recovery: corrected query, broader category, compatible synonym, and useful products—not a dead end.
- Preserve query in the URL and record zero-result terms for merchandising improvements.

### 7.4 Category and product listing

- Title, concise optional intro, result count, and applied-filter chips.
- Sticky row for Filter and Sort; add grid/list toggle only if analytics shows value.
- Recommended sorts: Recommended, Newest, Price low/high, Rating.
- Use “Load more” or paginated URL state rather than an unbounded, non-restorable infinite scroll.
- Provide a visible empty-filter state with “Clear filters.”

**Global filters**

- Availability, price, brand, rating, offers, delivery speed, and fulfillment method.

**Mobile filters**

- Storage, RAM, 4G/5G, OS, SIM/eSIM, color, condition, screen size, and local/imported warranty.

**Electronics filters**

- Product type, brand, compatibility/model, connector, capacity/power, dimensions, and warranty.

**Toy filters**

- Age band, toy type, learning skill, theme/character, indoor/outdoor, material, battery requirement, brand, and price.

**Product card anatomy**

- Stable 1:1 image area.
- Badges limited to two: for example New and 20% Off.
- Brand plus precise, two-line product name.
- Two or three decision attributes (for example 256 GB, 5G, local warranty; or age 3+, 44 pieces).
- VAT-inclusive SAR price, compare-at price, and honest saving.
- Rating and rating count only when real.
- Availability and delivery/pickup cue.
- Wishlist; compare for electronics; quick add only for a single purchasable variant.

### 7.5 Product detail page

Recommended mobile order:

1. Gallery with stable dimensions, dots/thumbnails, zoom, and useful in-scale media.
2. Brand, exact title/model/SKU, rating, and review count.
3. VAT-inclusive price, compare-at price, amount saved, and installment disclosure.
4. Required variant selectors with 44 px targets and no hidden default selection.
5. Stock and a concrete delivery date/cost for the selected destination; branch pickup if supported.
6. Primary Add to Cart button and quantity control.
7. Compact trust row: genuine, local warranty, secure payment, returns.
8. Key facts, then same-page accordions for details, specifications, warranty, returns, and reviews.
9. Compatible accessories/bundles, alternatives, and recently viewed.

**Mobiles and electronics must include**

- Official model/manufacturer number, storage/RAM/network, condition, local versus imported version, warranty provider/duration, compatibility, plug/voltage where relevant, box contents, and after-sales route.
- Compare action, compatible accessories, and service/protection option when the business genuinely offers it.

**Toys must include**

- Recommended age and key safety warning beside the buy block.
- Dimensions and an in-scale image, pieces, material, battery type/inclusion, adult-supervision note, Arabic instructions, and applicable compliance marking.
- Gift wrap availability and price, if offered.

The sticky buy bar must not cover content or focused fields and must collapse while the onscreen keyboard is open.

### 7.6 Cart and checkout

- Cart shows exact variant, quantity, item discount, availability, configured fulfillment choice, promo code, VAT-inclusive subtotal, fees, and final total.
- Make guest checkout the primary path; offer account creation after purchase.
- Prioritize mada, Apple Pay, and major cards. Evaluate regulated BNPL and COD against margin, risk, and operations before enabling them.
- Keep the form short: name, mobile, receipt email, and delivery address only when delivery is selected.
- Accept and normalize `05…` and `+966…` mobile formats.
- Support SPL Short Address plus manual National Address entry; a map pin should assist, not replace, typed address entry.
- Use persistent labels, appropriate `autocomplete`/`inputmode`, inline errors, preserved form state, and OTP autofill/paste.
- Order confirmation shows number, product/variant summary, payment state, exact delivery/pickup promise, tracking, support, and access to the compliant tax invoice.
- Determine Ateeq's ZATCA e-invoicing/FATOORA obligations and notified-wave status in Phase 0. Where applicable, use a compliant solution for structured B2C simplified tax invoices, mandatory QR data, compliant retention, and required reporting/integration—not a manually generated PDF alone.
- Receipt email should be optional when the invoice can be retrieved securely another way. Explain that the required phone number is used for delivery coordination and order updates.
- Provide guest self-service order lookup, cancellation eligibility, returns, refunds, warranty claims, and complaint status. Never authorize these actions with a guessable order ID alone: require an opaque signed link or verified phone/email OTP, enforce expiry/revocation and resource-level authorization, rate-limit attempts, and test for enumeration.

## 8. Visual design system

Do not select the final palette until the supplied `public/Ateeq Logo.pdf` has been exported and reviewed. Create a web-ready transparent SVG plus PNG/WebP fallbacks and favicon/app-icon variants; preserve the source PDF.

### Foundation

- Start from a neutral white/light storefront. Remove the starter's automatic dark-mode switch unless a fully designed commerce dark theme is intentionally added later.
- Use an Arabic-capable variable font with a compatible Latin companion; test numerals, model codes, and mixed Arabic/English lines.
- Use CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline`) instead of duplicating LTR/RTL layout rules.
- Suggested spacing scale: 4, 8, 12, 16, 24, 32, 48 px.
- Internal target for touch controls: at least 44 × 44 CSS px.
- Use 12–16 px card radii consistently; avoid mixing many shapes.
- One primary brand color, one accent for offers, semantic status colors, and restrained neutrals.
- Never communicate discount, stock, or errors by color alone.

### Component inventory

- Header, search box, location pill, bottom nav, drawer, and consent banner.
- Department tile, age tile, brand chip, offer card, editorial card, service/trust item.
- Product card, price, badges, rating, availability, delivery promise, wishlist, compare.
- Filter chip, full-screen filter sheet, sort sheet, compare tray.
- Gallery, variant selector, quantity stepper, sticky cart bar, accordion, specification table.
- Cart item, address form, payment option, order summary, alert/toast, empty/skeleton/error states.

Every component needs Arabic and English content samples, loading/empty/error/disabled states, and a narrow 320 px check before it is considered complete.

## 9. Localization and RTL

- Render `<html lang="ar" dir="rtl">` for Arabic and `<html lang="en" dir="ltr">` for English.
- Keep SKU, model code, email, phone, and similar LTR fragments in `<bdi>` or an explicit `dir="ltr"` wrapper.
- Mirror navigation arrows and layout direction where meaningful; do not mirror brand marks, product imagery, media controls, or payment logos.
- Translate catalog data, filters, validation, payment failures, invoices, emails/SMS, support, and policy content.
- Format SAR and dates with `Intl` locale APIs. Use a concrete weekday/date for delivery rather than “tomorrow” alone.
- Search synonyms must be managed in both languages.
- Arabic layout and content parity is a release gate, not a follow-up task.

## 10. Catalog and content model

Define the commerce contract before building page-specific mock data.

```ts
type Product = {
  id: string;
  sku: string;
  slug: string;
  department: "mobiles" | "electronics" | "toys";
  title: LocalizedText;
  shortDescription?: LocalizedText;
  brand: BrandRef;
  categoryIds: string[];
  priceVatInclusive: Money;
  compareAtPrice?: Money;
  images: ProductImage[];
  variants: ProductVariant[];
  specifications: LocalizedSpecification[];
  warranty?: WarrantyInfo;
  toySafety?: ToySafetyInfo;
  fulfillment: FulfillmentAvailability[];
  rating?: { average: number; count: number };
  badges?: ProductBadge[];
};
```

Also define Category, Brand, Promotion, Store/Branch, DeliveryZone, Inventory, Cart, CustomerAddress, Order, Return, and WarrantyClaim contracts.

### Required operational content before launch

- Arabic and English names/descriptions for every product and category.
- Clean product images with consistent ratios and rights to use them.
- SKU, variant, price including VAT, inventory, and fulfillment source of truth.
- Warranty terms and provider per electronics product.
- Age, safety, battery, material, dimensions, and compliance data per toy. A toy SKU cannot become purchasable until supplier/importer conformity evidence, applicable Gulf mark/SABER documentation, traceable product ID, Arabic instructions/warnings, and recall screening are verified.
- Branches, hours, pickup SLA, delivery zones, fees, and cutoff times.
- Domain/store URL registered in the CR where required; Saudi Business Center verification; legal identity, CR/licenses, and VAT number on the homepage.
- Arabic complaint form and chat plus phone/email/social complaint routes, with published response and resolution times.
- Privacy, shipping, return/refund, warranty, complaint, and terms content. Store policy must preserve statutory return, delayed-delivery, refund, and applicable warranty floors; product-specific exceptions must be disclosed before purchase and approved by Saudi counsel.
- Payment, refund, cancellation, fraud, and customer-support operational rules.

## 11. Technical plan for this repository

The repository began as the untouched Create Next App starter and now contains the interactive demo summarized above. Treat the existing route/component system, design tokens, fixture catalog, and local-state flows as the presentation foundation; replace fixtures behind stable commerce contracts when production providers are chosen. There is still no real commerce, inventory, authentication, order, or payment layer.

### Architecture

- Keep layouts, homepage content, category results, PDP content, policies, and metadata as Server Components by default.
- Use small client boundaries only for search autocomplete, drawers/sheets, carousel controls, filters, compare, wishlist, cart state, checkout forms, and payment widgets.
- In Next.js 16.3.1, route `params` and page `searchParams` are Promises; use generated `PageProps<'/...'>` types and await them.
- Use URL search parameters for server-backed PLP filtering, sorting, and pagination. Provide `loading.tsx`, `error.tsx`, and `not-found.tsx` for catalog routes.
- Create an interface-first commerce layer so page components do not depend directly on a selected backend:

```text
lib/
  commerce/
    contract.ts
    catalog.ts
    inventory.ts
    cart.ts
    checkout.ts
    orders.ts
  i18n/
  search/
  analytics/
features/
  catalog/
  product/
  cart/
  checkout/
components/
  ui/
  shell/
```

- Select the commerce/POS/inventory, search, payment, shipping, and CMS providers in Phase 0. Evaluate each against Arabic data, branch inventory, mada/Apple Pay, refund webhooks, tax invoices, delivery zones, operational usability, fees, and data export—not only developer convenience.
- Choose and document the Next.js caching model before catalog work: either Cache Components (`cacheComponents`, `use cache`, `cacheLife`, `cacheTag`) or the explicit `fetch`/tag/`unstable_cache` model. `fetch` is not cached by default in this Next.js version. Maintain a freshness matrix: categories/editorial/promotions can use longer revalidation; price, stock, reservations, and delivery promises require short or request-time freshness. Invalidate tagged data from authenticated back-office webhooks and stream uncached sections behind Suspense.
- Use `next/image` with explicit dimensions or `fill`, accurate mobile `sizes`, and narrowly scoped `images.remotePatterns` in `next.config.ts`.
- Generate localized metadata, canonical/hreflang links, product/category Open Graph data, sitemap, robots rules, and structured data for Product, Offer, BreadcrumbList, and Organization.
- Keep cart locally resilient but reconcile price, inventory, and delivery on the server before checkout.
- Define the trusted mutation boundary before implementation. Inventory reservation, cart reconciliation, order creation, payment intent creation, provider callbacks, refunds, and cache invalidation must be owned by the external commerce backend, hardened Route Handlers, or narrowly scoped Server Actions—not browser code. Apply schema validation, authentication/authorization, rate limiting, idempotency keys, retries, audit logs, and signed webhook verification. Treat every Server Action as directly POST-reachable.
- Use hosted or tokenized payment-provider UI. Never expose, store, or log raw card data or payment secrets. Make order, payment, webhook, and refund handlers idempotent to prevent duplicate orders or refunds.

### Privacy by design

Complete this before building forms, search logging, chat, reviews, analytics, or remarketing:

- Field-and-cookie data map with purpose/lawful basis, minimization, just-in-time notice, retention/deletion schedule, and breach owner.
- Processor/subprocessor and cross-border transfer review.
- Data-subject access/correction/deletion/withdrawal workflow.
- Separate, optional, recorded marketing consent that is as easy to withdraw as to grant.
- Consent-dependent analytics/advertising scripts blocked until valid consent; necessary cookies documented separately.

### Backend decision gate

Do not begin checkout implementation until these are chosen and documented:

1. Catalog/admin and current POS/inventory source.
2. Single-store versus branch-level inventory and reservations.
3. Payment gateway and supported mada/Apple Pay/refund flows.
4. Delivery/pickup calculation, service areas, cutoff rules, and tracking.
5. Authentication strategy versus guest-first order lookup.
6. Arabic/English CMS ownership and promotion scheduling.
7. ZATCA/FATOORA invoice, tax, warranty, return, and complaint integrations.
8. Trusted server/API mutation boundary and guest order-access security.

## 12. Performance, accessibility, and quality gates

### Performance targets at the 75th percentile of real mobile traffic

- LCP ≤ 2.5 s
- INP ≤ 200 ms
- CLS ≤ 0.1
- No page-level horizontal overflow at 320, 360, 390, or 430 CSS px.
- Critical catalog/PDP content present in initial HTML.
- Responsive AVIF/WebP imagery; fixed aspect ratios; no lazy-loading of the LCP image.
- Delay chat, reviews, analytics, BNPL, and payment-provider scripts until needed.
- Phase 1 must establish repeatable lab gates against a production build using a named mid-range Android profile, cold cache, throttled Fast 4G, 4× CPU slowdown, and at least three runs. Initial guardrails: ≤ 200 KB compressed route JavaScript, ≤ 350 KB initial above-fold images, ≤ 200 KB for the LCP image, and ≤ 75 KB third-party JavaScript before interaction/consent on home, PLP, and PDP. Calibrate only with evidence and fail CI on regression. Production RUM then validates the 75th-percentile Core Web Vitals targets.

### Accessibility target

WCAG 2.2 AA, including:

- Semantic landmarks/headings, visible labels, meaningful alt text, focus visibility, sufficient contrast, reduced-motion handling, and status announcements.
- 44 px internal touch-target goal and no drag-only controls.
- Keyboard, VoiceOver, TalkBack, 200% zoom, and 320 px reflow tests.
- Sticky header, consent, chat, and cart controls never obscuring focused content.
- Arabic and English screen-reader review.

### Test layers

- Unit tests for currency/date formatting, Arabic normalization, discount math, inventory/variant logic, and validation.
- Component tests for key states and both directions.
- Playwright flows for search, filters, compare, product variants, cart, guest checkout, payment failure recovery, order confirmation, tracking, and returns.
- Automated accessibility checks plus manual assistive-technology testing.
- Visual regression at 320, 360, 390, 430, 768, and desktop widths in Arabic and English.
- Mobile performance checks on a mid/low-range Android profile and constrained network.

## 13. Analytics and observability

Track only purposeful events with consent-aware analytics:

- Search use, autocomplete selection, zero-result rate, search exits.
- Category/age/brand tile selection and offer engagement.
- Filter/sort use and no-result filter states.
- PLP → PDP, variant-selection errors, PDP → cart, compare use.
- Cart/checkout step completion, field errors, payment errors, and abandonment.
- Purchase, cancellation, refund, return, delivery-promise accuracy, and support contact.
- Arabic versus English, device group, department, city/zone, and payment method.
- Field Core Web Vitals and client/server errors with sensitive data removed.

Do not send product searches, addresses, phone numbers, or payment information to analytics unless the exact data and purpose have been approved under the privacy design.

## 14. Implementation sequence

Durations are planning ranges, not delivery commitments; provider integration and content readiness can materially change them.

### Phase 0 — Decisions, compliance, infrastructure, and source data (5–10 working days)

- Confirm Arabic-first URL strategy, brand direction, departments, fulfillment modes, and launch geography.
- Audit/export the Ateeq logo and establish asset ownership.
- Choose commerce/POS/inventory, search, CMS, payment, delivery, ZATCA/FATOORA, and support integrations.
- Choose production runtime/deployment plus development, staging, and production environments; assign secret rotation, data migration, backup/restore, webhook replay/dead-letter, payment certification/domain verification, and rollback ownership.
- Complete the privacy data/cookie map and processor review before designing forms or trackers.
- Have Saudi counsel confirm statutory return/delayed-delivery/warranty requirements, store verification and complaint obligations, toy activation evidence, and e-invoicing applicability.
- Approve data contracts, trusted mutation boundary, policy owners, and aligned MVP scope.
- Obtain representative production-quality products: at least 12 mobiles, 12 electronics, and 12 toys with complete bilingual data.

**Exit:** Architecture/security/privacy decision records, environment and integration diagrams, compliant sample data, policy baselines, and ownership are approved.

### Phase 1 — Foundation and design system (4–6 days)

- Replace starter metadata/UI and create locale-aware layouts.
- Add fonts, tokens, grid/container, icons, shell, header, search shell, footer, bottom nav, consent, and UI primitives.
- Implement consent behavior from the approved data map and block consent-dependent scripts by default.
- Establish component preview/tests, RTL rules, image pipeline, error/loading patterns, and deterministic CI performance budgets.

**Exit:** The global shell is usable at 320–430 px in Arabic and English with no overflow, passes the initial accessibility audit, and meets approved mobile lab budgets.

### Phase 2 — Catalog discovery (6–9 days)

- Integrate catalog, category, brand, promotion, inventory, and search read APIs.
- Build homepage, department landing pages, search/autocomplete, PLP, filter/sort sheets, URL state, cards, and empty states.
- Add age/interest toy discovery and brand/price/use-case electronics discovery.

**Exit:** All target discovery journeys reach the correct PDP with restorable filters and credible availability.

### Phase 3 — PDP, compare, and cart (6–9 days)

- Build gallery, pricing, variant selection, delivery/pickup promise, specifications, safety/warranty content, reviews shell, sticky CTA, accessories, and bundles.
- Build electronics comparison and persistent cart with server reconciliation.

**Exit:** A shopper can select a valid variant, understand all decision facts, add it, edit the cart, and recover from stock/price changes.

### Phase 4 — Checkout and orders (8–12 days)

- Implement guest checkout, supported fulfillment, delivery fees/windows, promo codes, hosted/tokenized payments, 3DS/OTP return, idempotent order/payment/refund flows, compliant tax invoice, notification hooks, and token/OTP-protected guest tracking.
- Add payment failure recovery, cancellation rules, returns, and warranty/complaint entry points.

**Exit:** Sandbox orders complete end to end for every supported payment and fulfillment path; failure and refund paths are verified.

### Phase 5 — Content, compliance, and operations (4–7 days)

- Publish localized policies, verified business/domain identity, Arabic complaint/chat and SLA content, branch/contact/help content, structured data, sitemap, and merchant feeds if required.
- Train staff on inventory, promotions, orders, refunds, warranty, complaints, and content changes.
- Validate the already-approved privacy controls, statutory-rights implementation, toy activation workflow, e-invoicing, and legal review against the production-shaped system.

**Exit:** Business and support teams can operate the store without developer intervention for ordinary catalog/order work.

### Phase 6 — Hardening and launch (5–8 days)

- Run cross-device RTL/LTR, accessibility, visual, load, security, SEO, analytics, and field-like performance tests.
- Conduct moderated Saudi Arabic mobile tests using the journeys in Section 5.
- Complete payment production certification/domain verification, secret/key checks, backup/restore and webhook replay drills, and production runbooks.
- Fix launch blockers, rehearse rollback/support, seed monitoring, and launch gradually.

**Exit:** Definition of done is met and production monitoring/support ownership is active.

## 15. MVP prioritization

### Must launch

- Arabic and English parity.
- Home, departments, categories, search, PLP, PDP, variants, availability, cart, and guest checkout.
- Mobile/electronics filters and toy age/safety filters.
- Electronics comparison for up to three products.
- Local warranty, VAT-inclusive SAR pricing, at least one honest fulfillment path, and mada/Apple Pay/cards as approved. Branch reservation/pickup is required only when operationally committed.
- Order confirmation, compliant tax invoice, secure guest tracking, support, complaint, returns/warranty entry, and required policies/business verification.
- Performance, accessibility, SEO, analytics, error monitoring, and operational tooling.

### Should launch if integrations and operations are ready

- Wishlist without forced sign-in, later synchronized to an account.
- BNPL with transparent terms.
- Compatible accessories and curated bundles.
- Gift wrap for toys.
- Branch stock and one-hour pickup where operationally true.

### Later

- Personalized recommendations.
- Loyalty, registry, trade-in, subscriptions, and advanced promotions.
- Editorial buying guides, live guided shopping, AI review summaries, and native app/PWA features.
- These should follow reliable catalog, checkout, fulfillment, and analytics—not delay the core launch.

## 16. Launch definition of done

- All six journeys in Section 5 pass on a real iPhone and a mid-range Android phone in Arabic and English.
- No horizontal page overflow or obscured focus at 320–430 px.
- Required product information is complete for 100% of launch SKUs; toys have age/safety data and electronics have warranty/version data.
- Prices and checkout totals are VAT-inclusive and reconcile with the commerce source.
- Stock, every configured fulfillment path, payment, cancellation, refund, guest access, and warranty paths are verified end to end.
- Core Web Vitals meet the stated targets in field-like testing and are monitored in production.
- WCAG 2.2 AA audit has no critical/high issues; manual RTL screen-reader checks pass.
- Arabic metadata, canonical/hreflang, structured data, sitemap, robots, and social previews are validated.
- The store domain/URL and Saudi Business Center verification are complete where required; legal identity, CR/license, VAT number, Arabic complaint/chat routes and SLAs, privacy, shipping, statutory returns/refunds, warranty, and terms are visible and approved.
- The e-invoice flow is approved and tested for Ateeq's applicable FATOORA phase. Customer invoice access includes supplier/VAT identity, invoice number/date, line items, discounts, VAT breakdown, total, shipping, delivery arrangement, payment arrangement, return eligibility, warranty/after-sales details, and the required B2C QR data.
- No toy SKU can be purchased without the approved conformity/traceability/Arabic-warning/recall-screening evidence.
- Analytics excludes sensitive data and monitoring has an owner, alert thresholds, and a rollback plan.
- Development/staging/production isolation, secret rotation, backup/restore, webhook replay/dead-letter handling, payment production certification, monitoring, and deploy rollback are proven in runbooks or drills.

## 17. Immediate decisions needed from the business

1. Exact store name in Arabic and English, brand files, colors, and whether `Ateeq Logo.pdf` is final.
2. Launch cities/delivery zones, branches, pickup workflow, and promised SLAs.
3. Current POS/inventory/catalog source and who maintains product data.
4. Payment methods, gateway, BNPL/COD policy, refund ownership, and fraud controls.
5. Warranty providers, statutory-rights baseline plus any more generous store policy, customer-support channels, and complaint SLA.
6. Guest-only launch versus accounts/wishlist/order history.
7. Product count at launch and availability of complete Arabic descriptions/specifications/images.
8. Whether gift wrap, bundles, and branch reservation/pickup are MVP or follow-up; electronics compare is in the recommended MVP.
9. Hosting/runtime, environments, data backups, webhook operations, secret ownership, and rollback owner.
10. FATOORA applicability/provider, privacy owner, and Saudi legal/compliance approver.

## 18. Reference standards and research

### Web photography used in the storefront

- [Smartphones — Daniel Romero / Unsplash](https://unsplash.com/photos/TK8_T5NHpwM)
- [Laptop workspace — Lasse Jensen / Unsplash](https://unsplash.com/photos/fSSO5U_iwzk)
- [Audio — Amanz / Unsplash](https://unsplash.com/photos/GIaHqf-BgwA)
- [Wearables — Jay Openiano / Unsplash](https://unsplash.com/photos/4p4yakZfnuA)
- [Gaming — Adrian Regeci / Unsplash](https://unsplash.com/photos/KhwnoIJbdEA)
- [Building sets — CGabriel / Unsplash](https://unsplash.com/photos/NGC14MIxTEw)
- [Early-years play — Sandy Millar / Unsplash](https://unsplash.com/photos/nuS2GDpCDoI)
- [Outdoor play — Maxim Tolchinskiy / Unsplash](https://unsplash.com/photos/aLVuJygWt3M)

- [Baymard: Mobile e-commerce UX](https://baymard.com/blog/mobile-ux-ecommerce)
- [Baymard: Mobile navigation](https://baymard.com/blog/main-navigation-product-categories)
- [Baymard: Product lists and filtering](https://baymard.com/blog/current-state-product-list-and-filtering)
- [Baymard: Product page UX](https://baymard.com/blog/current-state-ecommerce-product-page-ux)
- [Baymard: Checkout UX](https://baymard.com/blog/current-state-of-checkout-ux)
- [Google: Core Web Vitals](https://web.dev/articles/vitals)
- [W3C: WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C: RTL and `dir`](https://www.w3.org/International/questions/qa-html-dir.html)
- [Saudi Ministry of Commerce: E-store evaluation criteria](https://mc.gov.sa/en/mediacenter/News/Pages/09-09-25-01.aspx)
- [Saudi Ministry of Commerce: E-commerce reliability standards](https://mc.gov.sa/en/mediacenter/News/Pages/13-04-22-01.aspx)
- [ZATCA: Retail-sector VAT guidance](https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-For-Retail-Sector-under-VAT-Provisions.pdf)
- [ZATCA: E-invoicing introduction](https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/What-is-e-invoicing.aspx)
- [ZATCA: Preparing for Phase 1 and B2C QR requirements](https://zatca.gov.sa/en/E-Invoicing/PreparingYourBusiness/Phase1/Pages/How-to-prepare.aspx)
- [Saudi PDPL portal](https://dgp.sdaia.gov.sa/wps/portal/pdp/knowledgecenter/details/PDPL)
- [Saudi PDPL implementing regulation](https://dgp.sdaia.gov.sa/wps/portal/pdp/knowledgecenter/details/PDPL2/%21ut/p/z0/04_Sj9CPykssy0xPLMnMz0vMAfIjo8ziPR1dzTwMgw2MDMOcTA3MjH39TE29jY0MQsz1g1Pz9L30o_ArAppiVOTr7JuuH1WQWJKhm5mXlq8fEeAS4GOkX5DtHg4A45XaIQ%21%21/)
- [SPL: National/Short Address](https://narg.address.gov.sa/en/national-address-1/)
- [SASO: GCC children's-toy technical regulation](https://saso.gov.sa/en/laws-and-regulations/technical_regulations/pages/regulation1.aspx)
- [Saudi Ministry of Commerce: E-commerce consumer rights](https://mc.gov.sa/ar/mediacenter/News/Pages/09-07-19-02.aspx)
- [Saudi Ministry of Commerce: Electrical/electronic warranty notice](https://mc.gov.sa/ar/mediacenter/News/Pages/26-02-24-02.aspx)

Compliance items in this plan are implementation requirements to validate with the business and qualified Saudi legal/compliance counsel before launch; they are not a substitute for legal review.

## 19. Chrome review evidence appendix

**Shared test state:** 15 August 2026; ChatGPT Chrome extension; 390 × 844 responsive viewport; anonymous browsing unless the site supplied an ambient location; no consent, sign-in, age, certificate, payment, or security interstitial was bypassed. The viewport override did not change the browser's desktop user agent.

| Site | Pages inspected | Notable session state |
|---|---|---|
| Amazon Saudi | [Home](https://www.amazon.sa/); [Mobile Phones](https://www.amazon.sa/-/en/Mobile-Phones/b/?ie=UTF8&node=16966419031) | English; “Delivering to Riyadh”; wide desktop layout under the desktop-UA viewport override. |
| noon Saudi | [Home](https://www.noon.com/saudi-en/); [Mobiles](https://www.noon.com/saudi-en/mobiles/) | English; “Other · Riyadh”; first-visit cookie customization sheet visible. |
| Jarir Saudi | [English home](https://www.jarir.com/sa-en/); [Smartphones](https://www.jarir.com/sa-en/smartphones.html); [sample phone PDP](https://www.jarir.com/sa-en/samsung-galaxy-z-fold8-ultra-smartphones-jpm2376.html?childSku=686665); [Arabic home](https://www.jarir.com/) | Anonymous; Saudi delivery default; consent dialog visible on the sampled PDP; Arabic RTL mirror sampled separately. |
| eXtra Saudi | [Home](https://www.extra.com/en-sa/); [Smartphones](https://www.extra.com/en-sa/mobiles-tablets/mobiles/smartphone/c/2-212-3) | English; Riyadh; prolonged skeleton observed once; cookie and collapsed chat controls visible. |
| Virgin Megastore UAE | [Home](https://www.virginmegastore.ae/en/); [Mobile Phones](https://www.virginmegastore.ae/en/electronics-accessories/mobiles-accessories/mobile-phones/c/n010301) | UAE reference used because the Saudi domain produced an environment-specific certificate warning. Feedback tab visible. |
| Carrefour Saudi | [Home](https://www.carrefourksa.com/mafsau/en/); [Mobiles landing](https://www.carrefourksa.com/mafsau/en/n/c/clp_ksa-mobiles) | English; Granada–Riyadh; first-visit cookie dialog visible; 30/60-minute, scheduled, and electronics modes exposed. |
| Mumzworld Saudi | [Home](https://www.mumzworld.com/sa-en/); [Toys & Learning](https://www.mumzworld.com/sa-en/c/toys-learning); [sample toy PDP](https://www.mumzworld.com/sa-en/little-learners-2-in-1-black-white-board-double-sided-table) | English; anonymous; app banner visible; sampled PDP showed Khobar delivery context. |
| Apple Saudi | [Home](https://www.apple.com/sa/); [iPhone](https://www.apple.com/sa/iphone/) | Anonymous; Saudi storefront; no blocking consent or sign-in overlay observed. |
| LEGO Saudi | [Home](https://www.lego.com/en-sa); [Age discovery](https://www.lego.com/en-sa/categories/age) | Session redirected to the localized age route and displayed a shop/support versus Play Zone entry dialog; it was not dismissed. |
| Target | [Home](https://www.target.com/); [Toys & Games](https://www.target.com/c/toys-games/-/N-5xtb0) | Anonymous; ambient US store/ZIP default; unsolicited sign-in tooltip visible; used as the safe tenth reference after Best Buy triggered an environment-specific security interstitial. |
