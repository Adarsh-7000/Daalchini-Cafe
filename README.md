# Daalchini by Mana — academic café website

Static HTML, CSS and vanilla JavaScript. No framework, package manager, backend or build step.

## Run
Open index.html in a browser or run `python3 -m http.server 8000` from this folder and visit http://localhost:8000. Internet is required for Google Maps, web fonts and WhatsApp.

## Deploy
Push the contents of this folder to a GitHub repository. In Settings → Pages choose Deploy from a branch, main, /(root). Use relative asset paths as provided.

## Structure
- index.html: semantic page content
- css/: base design and responsive breakpoints
- js/: configuration, navigation, menu/gallery, reservation
- assets/: 15 supplied café photographs and seven menu screenshots, converted to WebP
- docs/: implemented UI/UX rationale and original Stitch design references

## Before publication
Confirm the business name, exact address, hours, phone and WhatsApp availability. The listed phone/hours are provisional from earlier research, not verified by the owner. Update js/config.js and index.html accordingly. No standalone official logo was supplied; the header uses a text wordmark. The entrance signage is included in the gallery. Source screenshots may retain viewer overlays. Obtain permission to publish third-party photographs and menus. This is an academic demonstration, not an official reservation system. No production analytics or backend is installed; local demonstration counters are included.

## Home delivery enquiries
A single Order on WhatsApp link beside the reservation form opens a prefilled delivery enquiry. No delivery form, cart, pricing calculation, payment or order tracking is implemented. Confirm delivery availability and the WhatsApp number before publication.

## Version 3
All seven menu pages are visible without filters. Added occasion-based customer journeys, FAQ, sharing, and anonymous in-memory marketing event counters. See `docs/DIGITAL-MARKETING.md` and `docs/UI-UX.md` for the strategy and implemented design rationale. In the browser console, `cafeMarketingReport()` shows interaction counts for the current page load only. No production analytics service is installed.
