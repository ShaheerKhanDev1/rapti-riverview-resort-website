# Rapti Riverview Jungle Resort — Complete Developer & Client Handover Guide

**Project:** Resort, Rooms, Jungle Safari and WhatsApp Booking Inquiry Website  
**Client / Owner:** Biraj Ghimire  
**Resort:** Rapti Riverview Jungle Resort  
**Address:** Baghmara, Sauraha, Ratnanagar-6, Chitwan, Nepal  
**WhatsApp:** +977 9749382153  
**Email:** birajghimire539@gmail.com  
**Implementation:** Static HTML5 + CSS3 + vanilla JavaScript; no paid build tools or backend required  
**Version:** 1.0 — source-code handover candidate; final property assets/map and real-browser QA remain owner's responsibility

---

## 1. What the website includes

The agreed **five pages** are implemented:

1. `index.html` — Homepage, scenic hero, introduction, room previews, safari previews, amenities, destination highlights and booking CTA.
2. `rooms.html` — Three full room categories with facilities, NPR/USD display prices and *room-specific* WhatsApp inquiry buttons.
3. `safari.html` — Four packages including itinerary inclusions, durations, prices and *package-specific* WhatsApp inquiry buttons.
4. `gallery.html` — Twelve illustrative images organized into Rooms, Dining, Wildlife and Nature categories, gallery filters, and a keyboard-operable lightbox.
5. `contact.html` — Booking inquiry form, WhatsApp contact, email, map of the general Sauraha/Baghmara area, and contact details.

Shared features: mobile navigation, floating WhatsApp button, accessible skip link, consistent footer, responsive layouts, Google Fonts and lightweight CSS animations.

**Not included (not requested):** online payments, automatic inventory, room availability APIs, automatic booking confirmation, CRM/database storage, staff/admin dashboard, Booking.com synchronization and unlimited maintenance.

## 2. Install and run locally

1. Extract the supplied ZIP without discarding its `assets` directory.
2. Open the `rapti-riverview` folder in VS Code.
3. Option A: Open `index.html` with VS Code Live Server.
4. Option B: In a terminal in this folder, run:

   ```bash
   python -m http.server 8000
   ```

5. Visit `http://localhost:8000/` in your browser.
6. Follow navigation links for the other four pages.

External placeholder photos and Google Fonts require internet access. Local HTML/CSS/JS files do not require a database, PHP or Node build step.

## 3. Project structure

```text
rapti-riverview/
├── index.html                 # Homepage
├── rooms.html                 # Rooms and nightly rates
├── safari.html                # Safari experiences and package rates
├── gallery.html               # Filterable photo gallery
├── contact.html               # Booking inquiry form and contact details
├── assets/
│   ├── css/
│   │   └── style.css          # Readable, multi-line global styles
│   ├── js/
│   │   ├── main.js            # Mobile navigation, current year, UI toast
│   │   ├── booking.js         # Room/safari links, form validation, WhatsApp
│   │   └── gallery.js         # Filters, lightbox, keyboard navigation
│   └── images/
│       └── favicon.svg        # Temporary leaf-inspired brand mark
├── README.md                  # Quick start
├── COMPLETE-GUIDE.md          # This full guide
├── image-credits.md           # Placeholder image disclosure
└── TEST-REPORT.md             # Source-level QA and limitations
```

**Source quality:** HTML, CSS and JavaScript are intentionally multi-line, indented and editable, not compressed into one line. No minification is required for editing. For production, optional minification can be done on a *copy* without changing source handover files.

## 4. Business content and exact rates

These prices are supplied by the client and **must not be calculated as live currency conversions**.

| Room | NPR/night | Display USD/night | Facilities |
| --- | ---: | ---: | --- |
| Deluxe Garden Room | 4,000 | $30 | AC, garden view, attached bathroom, hot/cold shower, breakfast |
| Rapti Riverfront Cottage | 6,500 | $50 | Eco-cottage by the river, private sunset veranda, AC, tea/coffee maker |
| Family Jungle Suite | 9,500 | $75 | Two beds, seating lounge, balcony, free Bharatpur Airport / Sauraha Bus Park pickup |

| Safari package | NPR/person | Display USD/person | Includes |
| --- | ---: | ---: | --- |
| 1 Night / 2 Days Chitwan Escape | 7,500 | $65 | 1 night, all meals, canoe ride, Tharu Village Tour, stick dance |
| 2 Nights / 3 Days Complete Jungle Safari | 12,500 | $110 | 2 nights, meals, full-day jeep safari, canoe, birds, Elephant Breeding Center, Tharu Cultural Show |
| 3 Nights / 4 Days Wildlife Explorer | 17,500 | $150 | 3 nights, meals, jeep safari, guided walk, canoe, river sunset, cultural dinner, transfers |
| Day-Trip Jeep Safari & Canoeing | 4,500 | $40 | No overnight stay; half-day jeep and canoe with naturalist guide |

**Amenities:** 24/7 front desk, free Wi-Fi, multi-cuisine restaurant and bar, free parking, naturalist safari guides, airport/bus park shuttle. Airport pickup is specifically stated as complimentary for the Family Jungle Suite and included in the 3-night safari package; do not promise all transfers are free unless owner confirms.

## 5. WhatsApp integration — how it actually works

The WhatsApp number is configured inside `assets/js/booking.js`:

```js
const RESORT_WHATSAPP = '9779749382153';
```

All room cards use HTML link attributes like:

```html
<a class="text-link inquiry-btn"
   href="#"
   data-type="room"
   data-item="Deluxe Garden Room">Book This Room</a>
```

The script reads `data-type` and `data-item`, generates an encoded `https://wa.me/9779749382153?text=...` URL, and updates the `href`. Package cards follow the same pattern using `data-type="safari"`. Every card must use the correct official name.

The **contact form** validates:

- Full name (required, maximum 120 characters)
- At least one contact method, email or WhatsApp (one required)
- Guest count (1–50)
- Inquiry kind: room, safari or both
- For room or combined inquiries, check-in date today or later and check-out after check-in
- Conditional room and safari selections
- Optional requests (up to 800 characters in the sent inquiry)

After a valid submission, WhatsApp opens with a prefilled message addressed to the resort. **This is not a sent message until the tourist presses Send in WhatsApp.** No confirmation is shown, no availability is verified, and no database record is stored. If WhatsApp opening is blocked, the visitor may use the *Copy inquiry message* fallback. The guest can then manually paste and send their message.

**Concurrency:** Each browser creates its own inquiry link; there is no shared server-side booking state. This avoids room inventory/write conflicts within this simple workflow. It is not a promise of unlimited requests, message delivery or WhatsApp uptime. Test with multiple devices and connections before launching.

### How to add another room or package

1. Duplicate an existing corresponding card in its HTML page.
2. Update the title, full description, price, facilities and image.
3. Make `data-item` exactly match the new room/package name.
4. Add the item to the select list on `contact.html` if relevant.
5. Test the generated WhatsApp message and mobile layout.

### How to change contact number/email

- Search the entire project for `9779749382153`, `+977 9749382153`, and `birajghimire539@gmail.com`.
- Update `assets/js/booking.js`, the floating WhatsApp anchors, footer and contact page.
- Use digits only in WhatsApp `wa.me` URLs; preserve the country code.
- Test that generated booking links point to the new number.

## 6. How to replace image placeholders correctly

All photographs in this version are **illustrative placeholder photography**. They do **not** depict verified buildings, rooms or services of Rapti Riverview. The owner should supply authentic images before marketing the final site as a real property listing.

To replace an image:

1. Get the image from the owner or another source with explicit commercial usage rights.
2. Optimize it (for instance, WebP, with a suitable display size and quality).
3. Save to `assets/images/rooms/`, `assets/images/safari/`, `assets/images/gallery/`, etc. (create folders as necessary).
4. Update the corresponding `<img src="...">` URL in HTML. For hero backgrounds, update `--hero-image` in the section's inline style.
5. Update gallery item `data-image` to match its full-size image and make sure its `<img>` thumbnail is correct.
6. Replace the image `alt` text with accurate descriptive text.
7. Remove any placeholder/illustrative labels *only once those images are genuinely the resort's own or accurate authorized photos*.
8. Record license/source/permission information in `image-credits.md`.

**Never directly copy another hotel's promotional photos without permission.** Royalty-free stock examples are references, not evidence of resort amenities. If a remote Unsplash image fails, replace the URL with a verified local asset.

## 7. Changing the logo or theme

- The current leaf icon in the header is inline SVG so it can be edited directly in the five HTML pages.
- The small browser tab icon is `assets/images/favicon.svg`.
- The theme is centralized in the CSS variables at the top of `assets/css/style.css`: `--forest`, `--forest2`, `--ink`, `--muted`, `--cream`, `--sand`, etc.
- Headings use Playfair Display; body uses DM Sans with local system fallbacks.
- Test color contrast after changing colors and review the layout at 320px/375px/768px/1280px.

## 8. Google Maps / location

The embedded map on `contact.html` currently searches the general Baghmara/Sauraha address. It is *not verified to show the correct resort entrance*. Before public launch, ask Biraj Ghimire for his exact Google Maps pin or Google Business Profile URL, open the correct listing, and use **Share → Embed a map** to replace the iframe URL.

## 9. Free preview deployment to Netlify

1. Sign into Netlify and open the site deployment flow (or Netlify Drop if available).
2. Upload the extracted `rapti-riverview` project folder contents, ensuring `index.html` is at the site root.
3. **Build command:** leave empty. **Publish directory:** project root.
4. Confirm the preview site can open all five pages directly using their `.html` URLs.
5. Check booking buttons and the form on your real phone, not only a desktop browser.
6. Share the actual preview URL with Biraj for design/content approval.
7. Do not call this a live production booking engine; the inquiry workflow requires manual WhatsApp sending.

Vercel static hosting can also be used if configured to serve the root folder. The public preview URL can only be provided *after* someone deploys the files. This package does not claim that deployment has already occurred.

## 10. Production launch checklist

- [ ] Owner confirms that all room/package prices, inclusions and details are current
- [ ] Owner supplies or approves authentic image assets and final logo
- [ ] Verify photo licenses and avoid representing stock images as the actual resort
- [ ] Owner confirms exact Google Maps pin
- [ ] Check phone, WhatsApp and email links from mobile devices
- [ ] Test all seven main room and safari card-specific inquiry buttons
- [ ] Validate booking form: room, safari and combined inquiry; invalid dates, missing contacts, mobile keyboard behavior
- [ ] Verify WhatsApp message opens, contains the correct item/data, and must be sent manually
- [ ] Test navigation and lightbox on phone, tablet and desktop, including keyboard tab/escape keys
- [ ] Check all image URLs, internal links, alt text, headings and responsiveness
- [ ] Add authentic testimonials only when the owner supplies them; do not invent ratings or reviews
- [ ] Confirm domain ownership, SSL and hosting account are owned by the client
- [ ] Record approval on content, privacy wording and any relevant local booking terms
- [ ] Back up original editable source files and provide the full project ZIP

## 11. Frequent issues and fixes

**Images are blank:** External image service may be unavailable. Replace with optimized local images and check browser Network tab.  
**WhatsApp opens but message is not received:** Guest must press **Send**; an inquiry is not an automated booking.  
**Form isn't working:** Check the browser console, ensure `assets/js/main.js` and `assets/js/booking.js` load, and use a local HTTP server instead of opening detached files.  
**Safari date requirement:** Safari-only requests intentionally do not require hotel check-in/check-out dates; add a *preferred safari date* field only after client approval.  
**Booking confirmation:** This site never confirms rooms automatically; manual confirmation happens with the hotel.  
**Changing rates:** Search the relevant HTML pages for each room/package and update any repeated homepage preview cards as well.  
**Google Map location wrong:** Replace the general area embed with the owner's verified exact Google Maps embed.

## 12. Ownership, scope, and security

The client requested complete code handover. Share all editable source files in the ZIP, not merely a live deployment link. A static site has no admin login or private database secrets in this build. Do not put API keys or sensitive customer data in client-side source code. The booking inquiry form sends typed guest details to WhatsApp when the guest chooses to do so; it does not store their data locally.

The development was agreed as free; the owner stated they would cover custom domain and hosting costs when ready to go live. Any future automatic inventory, payment integration or database-backed inquiry logging is separate from this agreed scope.

---

**Important release note:** Static source checks do not replace actual browser, phone, connectivity and load tests. Before advertising this as a completed commercial website, replace/approve property assets, verify map and contact details, test the real external services, and obtain owner approval.
