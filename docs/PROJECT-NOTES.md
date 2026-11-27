# Rapti Riverview Jungle Resort Website

A responsive, fully editable **five-page HTML/CSS/JavaScript** resort and safari booking inquiry website. It uses free static-site technologies and WhatsApp pre-filled inquiry links. The complete source is provided in readable, non-minified form.

## Quick start

```bash
cd rapti-riverview
python -m http.server 8000
```

Visit `http://localhost:8000/`. Alternatively use VS Code Live Server.

## Pages

- `index.html` — Home
- `rooms.html` — Rooms and tariffs
- `safari.html` — Safari packages
- `gallery.html` — Gallery
- `contact.html` — Booking inquiry and resort contact

## Source files

- `assets/css/style.css` — full responsive style system
- `assets/js/main.js` — shared navigation and interactions
- `assets/js/booking.js` — room/safari WhatsApp links and validated inquiry form
- `assets/js/gallery.js` — gallery filters and keyboard-operated lightbox

## Important

- WhatsApp messages require a guest to press **Send**. This is **not** a confirmed or automatically recorded reservation.
- No database, admin panel, payment gateway, online availability or paid hosting are included.
- Room prices, safari prices, contact information, owner name and location are supplied by the client.
- Photos are **illustrative external placeholders**, not verified images of the actual resort.
- Exact Google Maps pin must be confirmed by owner before production use.

**Read [`COMPLETE-GUIDE.md`](COMPLETE-GUIDE.md) for full customization, deployment, validation, free hosting, and client handover instructions.**


## Performance revision
Images are lazy-loaded, assets are cached via `_headers`, and CSS/JS are kept unminified for easy editing.
