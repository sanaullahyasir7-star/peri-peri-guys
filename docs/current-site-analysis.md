# periperiguys.com — how the current site works

Studied December 2026, page by page, on a phone-sized browser. This is the site the new one will replace in mid-January.

## 1. What runs it

| Part | What it is |
|---|---|
| Website and online ordering | **Owner.com** ("Powered by Owner" in the footer). Owner hosts the pages, menu, checkout, sign-in, rewards and order history. |
| Phone app | Also from Owner (`com.owner.periperiguys` on Google Play, App Store id 6829070851). If the restaurant leaves Owner, this app goes with it. |
| Gift cards | Bought on the site; the page text says "Buy online via Toast". To confirm with the owner, since the tills are Square. |
| Ordering API | None. The site's own agent notes say orders are only placed through its checkout. |

## 2. Every page and what it does

| Current address | Purpose | Key content | New site |
|---|---|---|---|
| `/` | Home | "Best Peri Peri Chicken in New York", featured items, scrolling trust badges, sauce story, catering promo, 5 guest reviews, rewards, FAQ, both stores with hours | Built |
| `/menu` (`/menu/hicksville`, `/menu/selden`, `?item=`) | Menu and ordering | 94 items in 24 sections with prices. Pickup / Delivery / **Group order**, pickup time, "saving 5%+ ordering direct" | Built (10 items so far; full menu next) |
| `/catering` | Catering request | Downloadable catering-menu PDF; form: name, email, phone, event date and time, guests (1-10 … 50+), store, details; FAQ (24 hours' notice, dietary needs, plates not included) | Built; form fields to match |
| `/hicksville`, `/selden` | Store pages | Local intro, badges, reviews, directions, FAQ. Hicksville: "Long Island's original", 1,000+ reviews, 4.5 stars. Selden: "six tables", 4.8 on Google | Built; add local copy and reviews |
| `/page/locations` | All stores | "Two locations. One bold sauce." | Built |
| `/story` | Our story | 500-year sauce history; Hafeez Raja (Glasgow to New York) and Greg Raposo met at pick-up soccer, launched 2020; 24-hour marinade; Newsday Top 100; 2022 NYS Empire Award | Built; to be improved |
| `/page/franchising` | Franchise inquiry | "Bring Peri-Peri Guys to your community", proven concept, inquiry form | Built |
| `/careers` | Job applications | Choose store; name, email, phone, comment, **PDF resume upload** | Built; add the application form |
| `/gift-cards` | Buy gift cards | $10/$25/$50/$75/$100 or custom $5–$2,000; from/to, note, send now or later; online orders only | Built (links out for now) |
| `/gift-cards/check` | Check balance | Card balance lookup | **To build** |
| `/page/halal` | Halal promise | Zabiha Halal certified, organic, steroid-free | **To build** |
| `/page/press` | Press | Newsday Top 100, NYS Empire Award 2022, Newsday and Long Island Press coverage, JKMCraveTV "nine plus" | **To build** |
| `/privacy`, `/terms`, `/contact` | Legal | One "Terms and Policies" page: privacy policy (updated Feb 11, 2026), terms, refunds, delivery, SMS messaging | Built as placeholders; fill with this real text |
| `/accessibility` | Accessibility statement | — | **To build** |
| `/login` | Sign in | Account: profile, rewards, orders | Built (layout only) |
| `/food/…` (8) and `/drinks/…` (2) | Search pages | "Chicken in New York", "Wings in New York", etc.: items, reviews, FAQ. Written to rank on Google | **To build** |
| `/tags/lunch`, `/tags/dinner`, `/tags/delivery`, `/tags/takeout` | Search pages | Same idea | **To build** |

## 3. Things that matter for the switch in January

1. **Keep the same web addresses.** Google ranks `/menu`, `/catering`, `/hicksville`, `/food/wings` and the rest. The new site must answer on the same addresses (or redirect them), or the restaurant loses search traffic.
2. **Menu data.** The full current menu is saved in `docs/current-menu.json` (94 items, prices, descriptions, photo links). The new menu will be built from it.
3. **Ordering.** Today Owner.com takes the orders. Moving to our own ordering through Square means replacing Owner's checkout, rewards, sign-in and app. Rewards points and customer accounts held by Owner would need exporting.
4. **Real details to reuse:** email info@periperiguys.com; Facebook `periperiguysny`, Instagram, TikTok and X `periperiguys`; hours as on the site (Hicksville Mon–Thu 11 am–10 pm, Fri–Sun 11 am–11 pm; Selden Sun–Thu 11 am–9:30 pm, Fri–Sat 11 am–11:30 pm). The new site already uses these hours.
5. **Phrases the brand uses:** "It's all about the sauce", "Marinated over 24 hours", "Proudly Zabiha Halal", "Newsday Top 100", "Portuguese flame-grilled chicken", "Now franchising".
