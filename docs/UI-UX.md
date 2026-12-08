# Implemented design rationale

| Decision | Reason / benefit |
|---|---|
| Cinnamon brown, ivory, espresso and olive | Retains Stitch's warm editorial identity; dark text and strong CTA contrast improve legibility. |
| Fraunces and Epilogue | Serif headings establish personality; sans-serif body text supports scanning. System fallbacks work offline. |
| Photo-led hero | Actual supplied café imagery communicates ambience immediately. |
| Sticky navigation and clear section anchors | Reduces effort to find menu, booking and directions. |
| Original menu photographs | Avoids inventing prices and allows visitors to zoom into authentic menus. |
| Gallery and keyboard-operated dialog | Supports exploration without leaving the page. |
| WhatsApp form | Low-friction enquiry without storing customer information or claiming confirmation. |
| Map and directions | Connects digital discovery to a physical visit. |
| Responsive grids and mobile navigation | Supports visitors browsing on phones; no separate mobile website needed. |
| Semantic sections, labels, focus and reduced motion | Supports keyboard access and readable interaction. |
| WebP and lazy loading | Reduces initial transfer and delays below-fold assets. |
| Local title and description | Supports relevant search snippets without fabricated structured data. |

Audience: students, families, local café visitors and professionals. Journey: discovery → menu/gallery → directions or reservation. Suggested marketing KPIs: menu interactions, direction clicks, reservation requests; no tracking is installed. Original Stitch reference documents are included separately and describe concepts, not necessarily implemented features.

## Home delivery extension
A direct Order on WhatsApp button beside the reservation form removes unnecessary data entry and avoids duplicating order management. Customers discuss items, prices, delivery coverage and charges directly with the café. The website does not collect delivery details or calculate prices. The existing palette and responsive layout are retained.

## Version 3 — final design decisions
The earlier menu filtering decision is superseded: seven pages are displayed together, in a predictable grid, because filtering adds effort without meaningful benefit at this scale. Captions remain for identification and accessibility; the lightbox provides readable enlargement.

### Visual system
Ivory (#f8f4ec) evokes paper menus and provides a quiet background; cinnamon (#8b4513) connects the brand name with warmth and distinguishes primary actions; espresso (#30241e) supplies readable text and footer contrast; tinted beige (#f0eae0) separates sections without heavy borders; green (#1b6e42) distinguishes WhatsApp actions. Olive (#5b623e) is a reserved palette token, not a prominent implemented colour. Colour associations are design hypotheses, not universal psychological effects. Fraunces headings use expressive serif shapes for an editorial hospitality identity; Epilogue body text uses simple sans-serif forms for scanning, with Georgia/Arial fallbacks. Large headings, small uppercase eyebrow labels and restrained spacing establish hierarchy. The 1160px content limit keeps lines readable; 90px desktop section padding separates topics, reduced on smaller screens. Square-ish buttons and minimal borders avoid a generic app aesthetic.

### Section-by-section rationale
| Section | Why it exists and why placed there |
|---|---|
| Sticky header | Brand recall and direct access to high-intent tasks without scrolling back. |
| Hero | First impression, location and two clear next actions; dark overlay improves text legibility. |
| About | Humanizes the café through authentic imagery and short descriptive copy. |
| Menu | Answers the main purchase question early; all pages visible, zoom for prices. |
| Experience | Shows physical evidence of the atmosphere before asking for commitment. |
| Occasions | Connects proposed customer segments to relevant next steps without inventing offers. |
| Gallery | Reduces uncertainty about the setting; keyboard-operated image dialog. |
| Reservation and delivery | Shared panel avoids duplicated space and routes two customer intents to WhatsApp. |
| Visit us | Map, contact and hours remove logistical friction. |
| FAQ | Resolves objections about ordering, prices and location; native details controls keep the section compact. |
| Share | Encourages word of mouth and group planning; native sharing or clipboard fallback. |
| Footer | Repeats essential links and discloses academic status. |
| Floating WhatsApp link | Persistent shortcut to service selection, not an unsolicited popup. |

### Interaction and accessibility
Buttons and links use native controls, labels and focus outlines. Responsive grids collapse for smaller screens. Reduced-motion preferences disable smooth scrolling. Only the reservation form collects input; delivery opens WhatsApp directly. No payment or backend. The menu photographs are not a complete accessible text alternative; a verified text menu is a future improvement. External maps and fonts require connectivity. Sharing localhost links is only useful for demonstration; deploy before sharing publicly. Marketing counters are in-memory only and do not track personal information. See DIGITAL-MARKETING.md for strategy and KPIs.
