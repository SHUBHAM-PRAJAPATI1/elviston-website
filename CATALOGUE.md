# Individual gifting catalogue

The static website adds nine proposed individual gift concepts and eighteen variants, category/search/budget filters, sorting, and a custom selection builder. All new prices, variants and availability are unverified planning estimates, maintained in catalogue.js. No supplier pricing validation has been performed.

The original signature hampers (₹799 / ₹1,299 / ₹1,799), corporate price tiers, minimum quantities, contact configuration and PDF files are preserved.

## Quote-first ordering

The subtotal covers the selection once, not multiple copies of a hamper. Individual-item packaging is quoted separately. Kraft (₹80), rigid packaging (₹150), and optional basic wrapping (₹20 per selection) are indicative and pending validation. Personalization, taxes, delivery, packaging fit and any adjustments require a final quote. No checkout, payment processing, inventory promise or order confirmation is provided.

The form prepares text locally. Customers explicitly continue to WhatsApp and press Send there, or copy/download the text. Changes invalidate the prepared enquiry. Personal details are not persisted by the website.

## Validation

Install development dependencies with npm install. Run npm test (Microsoft Edge by default; BROWSER_CHANNEL may select another installed Playwright-supported browser channel). Tests use a local server on port 8765, intercept WhatsApp opening without sending, and create local desktop.png/mobile.png screenshots.

Validated in headless Edge: calculations and invalid quantities, search/category/budget filtering and no-results reset, separate variants, quantity changes/removal, packaging/wrapping subtotal, form validation, literal user input, quote text, WhatsApp URL encoding and destination, stale preview hiding, corporate rate boundaries/MOQ/form and existing contacts, mobile navigation, and absence of horizontal overflow at 320/375/768/1024/1440px. Desktop/mobile screenshots visually inspected.

No GitHub Pages site is enabled and no GitHub Actions workflow runs were present during implementation. No production deployment has been verified. External hosting, if any, must be checked separately.


## Product imagery

Thirteen transparent PNG product references cover all nine catalogue products, including chocolates. Supplier and existing-hamper sources, editing limitations, and variant-photo coverage are documented in IMAGE-SOURCES.md. Original full hamper, logo and hero images are unchanged. Image load/decoding and diary, pen and bottle variant-image behavior are included in the browser checks.
