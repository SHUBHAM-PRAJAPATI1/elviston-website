# Phase 1 quotation flow

The original collection prices and bulk tiers remain unchanged. Pune MOQ is 10; other destinations require 25. Orders of 250+ and other destinations require a custom quotation.

The form prepares a message locally. It does not store enquiries, accept payments, or confirm orders. The customer must press Send in WhatsApp.

Contact destinations are deliberately empty in `contact-config.js` pending explicit owner confirmation. Set `whatsapp` to international digits and `calling` to the international number with a leading plus only after confirmation. Empty or malformed destinations keep their respective buttons disabled.

Both catalogue links match the existing repository PDF filenames.

Validated in Edge at 375px and 1440px: pricing tier boundaries for all collections, MOQ, fractional and excessive quantities, custom quotations, structured message preparation, stale preview hiding, disabled contact routing, PDF file paths, and horizontal overflow. Configured WhatsApp URL generation is checked with an intercepted browser open; no test enquiry is sent.
