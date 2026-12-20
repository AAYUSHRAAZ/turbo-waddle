# Sitamarhi Eye Care

A bilingual Next.js App Router website. English pages live at the root and Hindi pages under `/hi`. Navigation works with normal links. The language setting is stored locally. Appointments and frame enquiries open editable WhatsApp drafts. The website has no booking database, analytics, payment flow or medical record storage.

## Run locally

Use Node.js 22 or 24 and npm. From the project directory, install with `npm ci`, then run `npm run dev`. For a production build run `npm run build` and then `npm start`. The default port is 3000. Use a Node.js host that serves the project's public directory and supports Next.js server rendering and image optimisation.

Set `SITE_URL` to the final HTTPS origin before building for a public domain. Without this setting, canonical URLs, language alternatives, Open Graph, structured data, sitemap and robots use the request origin.

## Clinic updates

- Edit contact details, address, map, hours, fees, doctor fields, reviews and social links in `data/clinic.ts`. Keep unverified fields null or empty. Use `bi(english, hindi)` to supply both languages. Reviews should have permission for publication.
- Update services, products and gallery captions in `data/collection.ts`. Each service ID is also the key for the corresponding picture and the appointment form selection. Update questions and answers in `data/faq.ts`.
- See `DESIGN.md` for the design system. Colours and responsive rules live in `app/styles.css`. Fonts are bundled locally.
- The contact section only embeds Google Maps when requested. The separate directions link uses the clinic's supplied place ID. Check the map pin with the clinic before launch.

## Replace the illustrations

Place authorised photographs in `public/images/`. Use the following filenames. Keep the artwork in `public/art/` for missing photos. After adding files, restart local development with `npm run dev` or rebuild and redeploy so the photo manifest includes them. No code changes are needed for a standard replacement.

| Placement | Files | Recommended shape |
| --- | --- | --- |
| Brand | logo.png | Transparent, compact |
| Cover | hero-eye-examination.webp, hero-clinic.webp | 5:6 |
| Doctor | doctor-ritesh-mishra.webp | 4:5 |
| Clinic | clinic-interior.webp, clinic-exterior.webp, clinic-reception.webp, consultation-room.webp | 16:10 |
| Services | eye-examination.webp, vision-testing.webp, eye-testing-machine.webp, optical-store.webp, eyeglasses-collection.webp | Square with room for crops |
| Collection | frame-round.webp, frame-square.webp, frame-rimless.webp, frame-transparent.webp, sunglasses.webp | Square |
| Gallery | clinic-gallery-01.webp through clinic-gallery-06.webp | Mixed |
| Optional focus artwork | river.webp | 2.8:1 |

Gallery overrides are ordered entrance, reception, consultation room, testing equipment, optical showroom and eyewear display. When a numbered image is missing, the gallery uses the matching clinic or service photo before falling back to illustrations. Avoid identifiable patients without explicit permission.

To expand the gallery, add `clinic-gallery-07.webp`, `clinic-gallery-08.webp` and so on. Photos appear before illustrations. The homepage shows six items and the dedicated gallery displays the entire set. New items default to Clinic. To customise the caption and filter, add a property to `extraCaptions` in `data/collection.ts` using the filename without its extension. Choose `clinic`, `testing` or `eyewear` as the group.

```ts
"clinic-gallery-07": { name: bi("Frame selection", "फ्रेम का चयन"), group: "eyewear" }
```

Set optional cropping and alt text after the image definitions in `data/images.ts`. For example, `images["clinic-interior"].position = "50% 40%"`. The `alt` field accepts bilingual text and `ratio` accepts a CSS aspect ratio. The hero, gallery and interactive panels reserve their own frames.

## Verify

Start a production server and run `npm test`. The included Playwright checks use Chromium at `/usr/bin/chromium`. Set `CHROME_PATH` and `BASE_URL` for a different browser location or test origin. The tests check all page destinations, eight widths in both languages, core interactions, accessibility on the home and appointment pages, and both WhatsApp drafts. Outbound appointment requests are intercepted locally. The tests do not send a message or check appointment availability.

Run `node tests/optics.mjs` to check the cover dial, touch gestures and reduced-motion preferences. Run `node tests/gallery.mjs` to check filters, thumbnails and keyboard navigation. Run `node tests/contact.mjs` to check the floating contact options. The hero uses `public/art/laser-eye.webp` as an illustration only. Surgery is not listed as a clinic service. When using a real photo in `public/images/hero-eye-examination.webp`, centre the subject so it stays visible inside the circular crop.
