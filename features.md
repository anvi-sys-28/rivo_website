# RIVO — Feature & Marketing Brief

**Product:** RIVO (rivo) — one app for food, groceries/vegetables and transport logistics.
**Surfaces:** RIVO customer app · RIVO Partner app · Super Admin console · Public website · Backend API
**Audience for this doc:** marketing, sales, content and partnerships.
**Status key:** ✅ shipped in the apps · 🟡 shipped but needs configuration/credentials before public use · 🔜 planned, not built yet

---

## 1. Positioning

> **RIVO is one platform for the everyday supply chain: order food, buy vegetables and groceries, and book a truck — from the same app, with the same login, the same wallet and the same live tracking.**

Most competitors are one of three things: a food delivery app, a grocery quick-commerce app, or a freight marketplace. RIVO is the only app where a restaurant, a household and a small business use **one account** for all three.

**Category line:** *Food, Groceries & Logistics — One Platform.*
**Supporting line:** *Delivering More, For Everyone.*

---

## 2. The three headline features (lead every campaign with these)

### 2.1 ⚡ Quick Order — order in one tap from the Quick Order screen

**What it is (✅ shipped):**
The app opens on a full-bleed, auto-advancing **Quick Order showcase** — curated campaign creatives (mandhi feast, shawarma, Telugu cuisine, juice bar, burger, coffee, seafood) that advance every 5 seconds, swipe in either direction, and carry a **one-tap “Order Now”** straight into the catalogue for that kitchen. “Skip” goes to the home feed.

**Why it matters:**
- Zero-decision opening: the customer sees food photography, not a menu tree.
- Kills the “what should I eat / where do I start” drop-off.
- Perfect surface for paid placements: a kitchen can own a slide.
- Built to be *felt* as speed — no search, no filters, no scrolling before the first tap.

**Marketing angles:**
- “Open. See. Order.” / “From app open to checkout in one tap.”
- Campaign slides are sellable inventory → **sponsorable hero slots** (a real revenue story for partner sales).
- Screenshot/Reel format: 5-second slide → Order Now → catalogue.

**Do / Don’t:**
- ✅ “One-tap ordering from the Quick Order screen.”
- ✅ “Curated food showcases that update every 5 seconds.”
- ❌ Don’t call it AI recommendations — it is a curated showcase today.
- ❌ Don’t promise delivery-time numbers we haven’t measured.

---

### 2.2 💰 Partners earn more per trip — high-income delivery work

**What it is (✅ shipped, 🟡 final fare numbers are a business config):**
The RIVO Partner app gives a delivery partner a complete earning console:
- **Open offers** with the full trip value visible before accepting — the partner earning is printed on the card (e.g. “₹X earning”), along with pickup, drop-off, distance and vehicle category.
- **First-to-accept wins**, offers refresh every 20 seconds — no bidding wars, no waiting for a dispatcher to pick favourites.
- **Earnings dashboard**: today / this week / this month, completed trips, platform commission shown transparently.
- **Wallet**: available balance, pending amount, lifetime paid — and an in-app **payout request**.
- **Multi-category work**: bike/scooter, three-wheeler, mini-truck, truck and refrigerated categories — a partner can carry food, groceries or freight with the same account, so the day never runs dry.

**Why partners earn more:**
1. **More kinds of work in one app** — food drops in the morning, grocery runs midday, freight in the evening.
2. **Transparent per-trip earning** before accepting, so partners can choose the profitable ones.
3. **Fast payouts** — request from the wallet instead of waiting for a weekly cycle.
4. **No hidden deductions** — commission is displayed on the earnings screen, not buried in a statement.
5. **Verified, rated work** — a rating travels with the partner, so good work compounds into better offers.

**Marketing angles:**
- “One app. Three kinds of work. More ways to earn.”
- “See the money before you accept the trip.”
- “Own your day: go online when you want, cash out when you want.”

**Do / Don’t:**
- ✅ “Higher earning potential because one app carries food, grocery and freight trips.”
- ✅ “Transparent earnings and in-app payout requests.”
- ❌ **Never** guarantee a rupee figure, “highest salary”, “guaranteed ₹X/day” or “unlimited income” — those are regulated, unverifiable claims. Use verified averages only after we have real data, and label them as averages with city and period.
- ❌ Don’t say “instant payout” until the payout rail is live in production (today it is a request that finance reviews).

---

### 2.3 🚚 Food, vegetables & logistics transport in one platform

**What it is (✅ shipped):**

**A. Food ordering** — kitchens, restaurants and home-style cooks, with menu browsing, dish-level pages, cart, checkout, order tracking and order history.

**B. Groceries & vegetables** — a catalogue with categories (including fresh produce), product pages, quantity/pack selection, cart and the same checkout. Business accounts get **retail, wholesale and factory pricing applied automatically** by account type.

**C. Logistics & transport** — a real freight booking flow, not a “call us” form:
- Choose a **vehicle category** (bike → truck → refrigerated), from server-managed categories.
- **Multi-stop trips**: pickup + drop-off with contact name, phone, full address, city, state, pincode and GPS coordinates (one-tap “use my location”).
- **Cargo details**: cargo category, description, weight (kg), quantity, **fragile** and **requires refrigeration** flags.
- **Immediate or scheduled** booking.
- **Fare estimate before booking**, then a booking with a live status timeline.
- **Custom freight quotations**: request a quote, accept or decline it in-app; accepting a quotation **automatically creates a tracked transport booking**.

**Why it matters:**
Small businesses currently juggle a food app, a grocery app, a transporter’s phone number and a WhatsApp thread. RIVO replaces four habits with one login — and the same tracking, invoices and support work across all three.

**Marketing angles:**
- “Restaurant stock, home dinner, shop delivery — same app.”
- “From a dosa to a truckload.”
- “Retail, wholesale and factory pricing — automatically.”
- B2B hook: “One vendor, one invoice, one dashboard for everything your business moves.”

---

## 3. Full feature list

### 3.1 Customer app

| Area | What the customer can do | Status |
| --- | --- | --- |
| Onboarding | Branded onboarding, then phone sign-in with a **country picker** defaulting to **+971 (UAE)**; OTP live for UAE and Indian numbers | ✅ |
| Sign-in | 6-digit OTP login, auto-filled code sheet, resend, “Successful” confirmation, first-run **permissions sheet** (location + notifications) | ✅ |
| Quick Order | Auto-advancing 5s showcase, swipeable, one-tap Order Now, Skip | ✅ |
| Home | Live order card, “Open live tracking”, “Track order”, category rail, mode switch (food / grocery / logistics) | ✅ |
| Catalogue | Category filter, product grid, product detail pages | ✅ |
| Cart | Add/remove, quantity stepper, running total, empty state | ✅ |
| Checkout | Address selection, order placement, payment step (Razorpay integration) | ✅ / 🟡 needs live keys |
| Orders | Status-filtered order list, order detail with **status timeline** and live event history | ✅ |
| Live tracking | Order/booking timeline with real-time events and map view | ✅ |
| Addresses | Address book with labels, contact, full address, default address | ✅ |
| Business account | Individual / Business / Factory account types with **tiered pricing** and business profile | ✅ |
| Logistics | Vehicle category picker, multi-stop pickup/drop, GPS capture, cargo details, fragile + refrigeration flags, immediate or scheduled, fare estimate, booking confirmation | ✅ |
| Freight quotations | Quote inbox, accept / decline, auto-created booking, “Book a truck instead” | ✅ |
| Support | In-app support/complaint screen | ✅ |
| Profile | Account details, permissions, sign out | ✅ |
| Notifications | Push notification permission + device token registration, in-app notification timeline | ✅ / 🟡 needs FCM credentials |

### 3.2 Partner app (delivery / kitchen / store partner)

| Area | What the partner can do | Status |
| --- | --- | --- |
| Application form | Three phases — **Personal Details → Additional Info → Documents** — with validation, gender/type selection, and real photo/PDF pickers for each document | ✅ |
| Verification | Documents reviewed by ops; dashboard shows verification status and pending document count; offers unlock only when verified | ✅ |
| Partner console | Name, status pill, rating, **Online / Go online** toggle (captures GPS when going online) | ✅ |
| Open offers | Trip value, pickup/drop, distance, vehicle category, accept/reject, auto-refresh every 20s, first-to-accept wins, no double assignment | ✅ |
| Trip controls | Start/arrive/complete flow, live map, call pickup contact / call consignee, timeline of events | ✅ |
| Live location sharing | Background location task so tracking continues while the phone is locked (prompts for “Allow all the time”) | ✅ |
| Earnings | Today / week / month, completed trips, commission total, wallet balance, pending, lifetime paid, transaction history | ✅ |
| Payouts | In-app payout request from the wallet, request history with status | ✅ / 🟡 finance review flow |
| Multi-category | Bike, three-wheeler, mini-truck, truck, refrigerated — add more vehicles from the profile | ✅ |

### 3.3 Super Admin / operations console

| Capability | Detail | Status |
| --- | --- | --- |
| Roles & permissions | Role-based access, staff management, per-permission gates | ✅ |
| Partner verification | Review applications and documents, approve/reject | ✅ |
| Users | Customer, partner and staff records | ✅ |
| Catalogue & pricing | Categories, products, warehouses, inventory | ✅ |
| Orders & bookings | Order list, dispatch, timeline events | ✅ |
| Dispatch | Assignment of bookings to verified partners | ✅ |
| Money | Commissions, invoices, payments, refunds, payouts | ✅ |
| Promotions | Coupons and promotion rules | ✅ |
| Reports | Report endpoints with CSV export | ✅ |
| Settings | Platform settings, audit log | ✅ |

### 3.4 Platform & infrastructure (what makes the promises real)

- **One backend** serves both apps and the admin console: auth, users, addresses, businesses, categories, products, inventory, warehouses, cart, orders, bookings, quotations, dispatch, tracking, payments, refunds, invoices, commissions, payouts, promotions, reviews, notifications, reports, support, staff, roles, settings.
- **Security:** token auth with refresh, role/permission middleware, rate limiting, audit logging, request context, centralised error handling and validation.
- **Real-time:** live tracking timeline + socket channel for order/trip events.
- **Integrations:** Razorpay (payments), FCM (push), SMS gateway (OTP), maps/geocoding, object storage for document uploads — each needs production credentials.
- **Mobile delivery:** Android release builds with OTA update support, so fixes reach testers without a reinstall.

---

## 4. Coming soon — RIVO roadmap (🔜 planned, do not market as live)

These six are the next chapter. Use them for **teasers and waitlists only**, always labelled “Coming soon”.

### RIVO Budget Mode 🔜
A spending guardrail for the household: set a weekly or monthly food budget, see what is left before checkout, get cheaper swaps and value picks that keep the basket inside the budget, and carry the remainder forward.
*Marketing hook:* “Eat well. Stay on budget.” / “Set it once, spend smarter all month.”

### RIVO Together — Group Ordering 🔜
One cart, many people: share a link, everyone adds their own dishes, quantities consolidate, one split or one payer, one delivery.
*Marketing hook:* “Office lunch, hostel dinner, family Sunday — one cart, no group-chat chaos.” Ideal for offices, hostels, PG stays, families and parties.

### RIVO AI — Personal Food Assistant 🔜
A conversational assistant that learns taste, budget, dietary needs and order history: “what’s for dinner under ₹250 for two, no onion”, weekly meal plans, smart reorders, and basket suggestions that respect allergies and budget.
*Marketing hook:* “Tell it what you feel like. RIVO handles the rest.”

### RIVO Smart Notifications 🔜
Notifications that are worth reading: delivery-window nudges timed to when you actually order, budget alerts before you overspend, price-drop and repeat-order reminders, and quiet hours instead of spam.
*Marketing hook:* “Only the notifications you’d have asked for.”

### RIVO Schedule My Life 🔜
Orders that run themselves: schedule meals, groceries or parcel pickups on repeating plans — lunch every day at 1 pm, groceries every Sunday, parcels on demand. Set it once, then zero taps.
*Marketing hook:* “Set it once. RIVO handles the rest of the week.”

### RIVO Crave — Swipe to Discover 🔜
An AI-powered, swipe-based food discovery feature that helps customers find food they'll love. Users swipe through personalised food cards, like or skip dishes, and get smarter recommendations based on their tastes, preferences and previous orders. Liked dishes go straight into a personal “Cravings” list they can order from anytime.
**Your taste. Your swipe. Your next favourite.**
*Marketing hook:* “Swipe. Like. Order.” / “Tinder for food — but every match is delicious.”
Ideal teaser format: a hand swiping through food cards in a short vertical video, ending on a liked dish with “Coming soon to RIVO”.

> **Discipline:** roadmap items never appear as shipped features in app-store copy, ad creatives or sales decks. Where a teaser is used, include “Coming soon” in the same frame.

---

## 5. Feature → benefit cheat sheet

| Feature | Customer benefit | Business / partner benefit |
| --- | --- | --- |
| Quick Order showcase | Order in one tap, no menu hunting | Sponsorable hero slots, higher first-session conversion |
| Food + grocery + logistics in one app | One login, one wallet, one support channel | One vendor for stock, meals and transport |
| Tiered account pricing | Honest wholesale/factory rates | Stickier B2B customers |
| Multi-stop freight + cargo flags | Book the right vehicle first time | Fewer failed pickups, refrigerated jobs unlocked |
| Quotations | Custom pricing without a phone call | Bigger-ticket freight deals |
| Live tracking + timeline | Know exactly when it arrives | Fewer “where is my order” calls |
| Transparent partner earnings | — | Partners can pick profitable trips |
| Multi-category partner work | — | More earning opportunities per day |
| Wallet + payout requests | — | Cash flow without waiting for a cycle |
| Ratings & verification | Trustworthy counterparties | Verified, quality work |

---

## 6. Copy bank (ready to use)

**Taglines**
1. Food, groceries and logistics. One platform.
2. Delivering more, for everyone.
3. From a dosa to a truckload.
4. See the money before you accept the trip.
5. Open. See. Order.

**App Store — customer (short)**
> RIVO brings food, fresh vegetables and transport into one app. Order in one tap from Quick Order, shop retail, wholesale or factory pricing, and book a bike to a refrigerated truck with live tracking on every order.

**App Store — partner (short)**
> Drive with RIVO and choose your work: food drops, grocery runs or freight. See each trip’s earning before you accept, keep your own hours, track your wallet and request payouts in the app.

**Social hooks**
- “Your restaurant’s stock, your dinner and your delivery truck now share one app.”
- “One cart for the office. One invoice for the shop. One truck for the load.”
- “Partners: morning food runs, afternoon grocery, evening freight. Same app, same wallet.”
- “Your taste. Your swipe. Your next favourite. RIVO Crave — coming soon.”

**One-line for sales decks**
> RIVO is the single operating layer for everyday commerce — food, fresh produce and freight — for households and small businesses.

---

## 7. Claims discipline (read before publishing)

1. **No unverifiable numbers.** Do not publish income guarantees, delivery-time promises, user counts or GMV until we hold real, dated data. Any statistic must state the city, period and whether it is an average.
2. **“High income” → “higher earning potential”.** The honest, defensible claim is *more earning opportunities per day plus transparent per-trip value*. Earnings depend on city, hours and category.
3. **Payouts** are requested in-app and reviewed by finance today. Say “request a payout from your wallet”, not “instant payout”.
4. **OTP** is live for UAE (+971, the default country in the app) and Indian numbers; other country codes are listed but not enabled. Don’t show other countries in sign-up creatives.
5. **Payments, push, SMS, maps and document upload** depend on production credentials. Demo builds may show setup states — check with engineering before a live demo or paid campaign.
6. **Roadmap items** carry “Coming soon” wherever they appear, including short-form video overlays.
7. **Brand assets:** keep the RIVO bag mark, the neon-green / white / black palette and the Inter Tight + JetBrains Mono type pairing. Don’t recolor the logo or place it on busy photography without a scrim.

---

## 8. What marketing still needs from the business

- Verified earning averages per city and vehicle category (for the partner campaign).
- Real order volume, repeat-rate and delivery-time benchmarks.
- Launch cities and the category mix available in each.
- Legal-approved wording for partner income claims and for any “cheapest / fastest” comparison.
- Final production screenshots from the Android builds in `ready/` (current screens carry test OTP and may show a test account).

---

*Document owner: product. Last updated: 1 December 2026. Keep the Roadmap section in sync with engineering before every campaign.*
