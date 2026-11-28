# Individual gifting catalogue

The static website adds eight proposed individual gift concepts and sixteen variants, category/search/budget filters, sorting, and a custom selection builder. All new prices, variants and availability are unverified planning estimates, maintained in catalogue.js. No supplier pricing validation has been performed.

The original signature hampers (₹799 / ₹1,299 / ₹1,799), corporate price tiers, minimum quantities, contact configuration and PDF files are preserved.

## Quote-first ordering

The subtotal covers the selection once, not multiple copies of a hamper. Individual-item packaging is quoted separately. Kraft (₹80), rigid packaging (₹150), and optional basic wrapping (₹20 per selection) are indicative and pending validation. Personalization, taxes, delivery, packaging fit and any adjustments require a final quote. No checkout, payment processing, inventory promise or order confirmation is provided.

The form prepares text locally. Customers explicitly continue to WhatsApp and press Send there, or copy/download the text. Changes invalidate the prepared enquiry. Personal details are not persisted by the website.

## Validation

Install development dependencies with npm install. Run npm test (Microsoft Edge by default; BROWSER_CHANNEL may select another installed Playwright-supported browser channel). Tests use a local server on port 8765, intercept WhatsApp opening without sending, and create local desktop.png/mobile.png screenshots.

Validated in headless Edge: calculations and invalid quantities, search/category/budget filtering and no-results reset, separate variants, quantity changes/removal, packaging/wrapping subtotal, form validation, literal user input, quote text, WhatsApp URL encoding and destination, stale preview hiding, corporate rate boundaries/MOQ/form and existing contacts, mobile navigation, and absence of horizontal overflow at 320/375/768/1024/1440px. Desktop/mobile screenshots visually inspected.

No GitHub Pages site is enabled and no GitHub Actions workflow runs were present during implementation. No production deployment has been verified. External hosting, if any, must be checked separately.

## Existing imagery reused

The catalogue SVG drawings have been removed. Eight PNG product-detail crops in assets/products/ come from the original embedded Essential, Premium and Executive hamper visuals. Source imagery is unchanged: cropping only, with no generation, retouching, recolouring or resampling. Original logo, hero and complete hamper visuals in index.html remain untouched. These existing visuals are illustrative concepts, not verified photographs of stocked products. Captions and alt text make that clear; pictured finishes are not promised for every variant.

Supplier product listings were researched, but their exact product matches and reuse rights have not been confirmed. No third-party supplier photo or newly generated image is included in this update.
