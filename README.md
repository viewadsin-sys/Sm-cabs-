# SM Cabs & Tours website

A marketing site for SM Cabs & Tours, a cab and tour operator in Hyderabad. Every page is
prerendered to static HTML, so it works without JavaScript and is easy for search engines to read.

Live site: https://smtravels.org (also reachable at https://sm-tours-and-cabs-26eso7.freebuff.site)
Enquiries open WhatsApp on +91 80082 38450. An enquiry is never a confirmed booking.

## Stack

- React 18 and Vite 5
- Tailwind CSS
- lucide-react icons
- Figtree font
- Plain CSS classes in `src/index.css` for the shared buttons, cards and section titles

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies from the lockfile |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the site, build the server bundle, then prerender every page into `dist/` |
| `npm run preview` | Serve `dist/` with `scripts/serve.mjs` on port 3000; unknown paths answer 404 with `404.html` |
| `npm run optimize-images` | Recompress the WebP files in `public/images` and write the 800 px copies |

A correct build ends with a line like `Prerendered 132 pages`. The build also writes
`sitemap.xml`, `robots.txt`, and `404.html`.

## Page structure

- `src/routes.js` maps a path to a page component. Area pages and vehicle pages are matched from data.
- `src/pages/` holds one file per page, or one template for a group of pages.
- `src/components/` holds the header, footer, cards and the floating contact buttons.
- `src/data/` holds the content: destinations, areas, services and vehicles.
- `scripts/prerender.mjs` renders every route and adds the image `srcset`, the hero preload and the sitemap.

## Data files

Edit a data file and every page that uses it changes. Titles, descriptions, keywords and schema come
from `src/utils/seo.js`, which reads the same data.

| File | Drives |
| --- | --- |
| `src/data/vehiclePages.js` | The six vehicle pages: Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller, Bus |
| `src/data/vehicleRates.js` | The starting rate per km for each vehicle, shown in `VehicleRates.jsx` |
| `src/data/outstationDestinations.js` | One flat list of every outstation destination page, used on the outstation page |
| `src/data/vehicleLocationPages.js` | One vehicle page per local area, built from the two files above |
| `src/data/localCabAreas.js` | Local cab area pages |
| `src/data/airportAreas.js` | Airport cab area pages |
| `src/data/corporateAreas.js` | Corporate area pages |
| `src/data/statePages.js` | Five state destination pages. The Goa page has its own file, `GoaDestinationsPage.jsx` |
| `src/data/servicePages.js` | One-way, round-trip and multi-day service pages |
| `src/data/returnRoutes.js` | The nine return-to-Hyderabad cards |
| `src/data/links.js` | Shared links used by the header, footer and home page |

To add an area page, add one entry to `localCabAreas.js` or `airportAreas.js`. The route, the page,
the sitemap entry and the SEO tags are all generated from that entry.

To add a vehicle page, add one entry to `vehiclePages.js`. Every vehicle then gets one page per local
area, at `/vehicle-page/area`, with its own title, description, keywords, FAQs and service schema.
Add an entry to `localCabAreas.js` and all six vehicles get a page for that area.

## SEO rules used on every page

- One H1, and unique title, description and canonical URL
- Breadcrumb links on the page and `BreadcrumbList` in the schema
- FAQ schema that matches the questions shown on the page, word for word
- `Organization`, `LocalBusiness` and `WebSite` on every page
- WebP images with alt text, width, height and a smaller copy for phones
- Destination and route cards link to their landing pages and carry no WhatsApp button

## Host and deployment

The site is hosted on Freebuff Sites (Cloudflare Workers).

1. `npm run build`
2. Copy `dist/` to `freebuff-sites-build/assets`
3. Keep `freebuff-sites-build/manifest.json` with `spa: false`, and the worker in
   `freebuff-sites-build/worker.js`
4. Deploy the manifest, then publish the production environment

The worker answers clean URLs (`/services`, no trailing slash) with 200, and unknown paths with
`404.html` and a 404 status. `public/_headers` sets a one-year cache for `/assets` and `/images`.

Canonical URLs, the sitemap and the schema use `company.baseUrl` from `src/config/company.js`.
Change it there, not in each page.

## Before you publish

- `baseUrl` must be the real domain. The current value is `https://smtravels.org`.
- Do not publish fares, seat counts, travel times or facilities that the owner has not confirmed.
- Check the phone number and the WhatsApp number in `src/config/company.js`. Both are
  `+91 80082 38450`.

## Known limits

- Area pages share one template, so they read much like each other.
- Route pages are one-way from Hyderabad, apart from the nine return pages.
