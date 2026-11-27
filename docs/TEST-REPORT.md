# Rapti Riverview — QA and Release Notes

## Automated source-level checks (21 November 2026)

| Check | Outcome |
| --- | --- |
| Five expected pages are present | PASS |
| Every page includes a `<main>` element and unique `<h1>` | PASS |
| Referenced local scripts/styles/favicon and internal HTML links exist | PASS |
| CSS parses without syntax errors (tinycss2) | PASS |
| All three JavaScript source files pass `node --check` | PASS |
| All three exact room categories are present | PASS |
| All four exact safari package names are present | PASS |
| Room/safari buttons configured with item-specific `data-item` data | PASS (source inspection) |
| Gallery categories and photo items present | PASS (12 thumbnails, 5 filters) |
| WhatsApp number configured to +9779749382153 | PASS (source inspection) |
| Contact booking form has required controls and validation logic | PASS (source inspection) |
| Detailed guide and credits documentation included | PASS |

## Tests not completed here

The automated browser execution environment blocked attempts to open both `file://` URLs and a localhost HTTP server (`ERR_BLOCKED_BY_ADMINISTRATOR`). Therefore **do not describe this release as visually browser-tested or end-to-end WhatsApp-tested**. External images, Google Maps and WhatsApp cannot be verified from an offline/blocked environment.

Before production approval, manually test these scenarios on Chrome/Safari and a real phone:

1. Open all five pages and verify visual layouts at 320px, 390px, 768px, 1024px and desktop sizes.
2. Tap every room and safari inquiry link and verify the correct pre-filled WhatsApp message.
3. Test form errors: missing contact, missing name, invalid email/phone, past dates, checkout before checkin and invalid guest counts.
4. Test three form paths: room only, safari only and room + safari; verify the resulting message fields.
5. Confirm that users must press **Send** themselves and no automatic reservation is implied.
6. Open two or more independent browser sessions and ensure inquiry composition is not shared between them.
7. Verify mobile menu, gallery filters, lightbox next/prev, keyboard Escape/Tab, and WhatsApp floating control.
8. Check that all remote placeholder images resolve, or replace with approved owner/local assets.
9. Verify contact number, email and **exact resort Google Maps pin** with Biraj Ghimire.
10. Run Lighthouse/PageSpeed once deployed and optimize image sizes or font requests if necessary.

## Release blockers for fully live commercial usage

- The owner must confirm the exact resort location on Google Maps.
- Temporary stock photos need to be verified, licensed and ideally replaced with authentic property photos.
- No verified guest review content has been supplied; the website does not invent reviews.
- Hosting, live preview URL and custom domain are not set up by this ZIP. Deploy after client review.

This is the complete **agreed static website source**; automatic payments, database booking records, live availability and admin tools are deliberately excluded.
