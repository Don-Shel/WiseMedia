# Wise Media Website Migration Checklist

## Replaced or removed claims
- Removed homepage counters: `200+ events`, `150+ weddings`, `50+ artists`, and `8+ years`.
- Removed the Nairobi founding and headquarters story; replaced it with Eldoret, Kenya and founder-led copy.
- Removed synthetic team biographies and names: Maxwell Odhiambo, Priya Kamau, Daniel Otieno and Faith Wanjiku.
- Removed synthetic testimonials and 5-star score badges.
- Removed the `4.9 / 150` aggregate-rating schema.
- Removed unconfirmed package inclusions such as fixed 400+ photo counts, 8–10 hour coverage, unlimited revisions, same-day highlights and 4K guarantees.
- Replaced `info@wisemedia.co.ke` with `kipngetichcampel@gmail.com`.
- Replaced unverified social targets and added the Facebook Eldoret page, main and events YouTube channels, Instagram Kenya, and TikTok.
- Replaced fake Nairobi/KICC/Muthaiga/Muthaiga portfolio records with a truthful empty photography state and verified public YouTube highlights.

## Remaining `[Needs Verification]`
- Street address/building and precise travel radius.
- Studio and booking hours.
- Package prices, deposits, payment schedules and cancellation/rescheduling terms.
- Photography, videography, drone and live-streaming deliverables, edit scope and delivery timelines.
- Portrait & Brand Photography scope, retouching, licensing and commercial terms.
- Homecoming-specific coverage.
- Corporate conferences, galas and campaign coverage if presented as active offerings.
- Live schedule, stream providers, private access codes and replay retention.
- Project permissions for public video/photography assets.
- Form and newsletter endpoint configuration, retention period and third-party processors.
- Street, email, hours and pricing domain metadata.

## Pre-launch QA
- Obtain owner confirmation of all `[Needs Verification]` items.
- Configure `VITE_EMAILJS_*` values or replace EmailJS with the approved form endpoint.
- Configure `VITE_YOUTUBE_API_KEY` and channel ID if live portfolio fetching is required.
- Test contact form success, validation and error states without sending live test data.
- Test the 3-step booking modal, close/reset behavior and keyboard accessibility.
- Verify WhatsApp account monitoring and direct contact availability.
- Verify every public video and portfolio asset has written usage permission.
- Verify the live CMS content and private live-access environment variables.
- Confirm that only published, accessible stream/replay embeds are shown.
- Confirm Privacy and Terms with legal counsel and the business owner.
- Replace `Effective date: 24 December 2026` if final review occurs on another date.
- Test all 13 routes, internal links, external links, focus states and mobile navigation.
- Run `npm run build` and `npm run lint`.
