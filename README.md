# VYRA streetwear storefront

A React and TypeScript shopping demo with a scroll-driven lookbook and an installable progressive web app. The interaction sequence follows the [reference reel](https://www.instagram.com/reel/Da43skIvHz_/) and the [Drift-ecommerce repository](https://github.com/alagappan567/Drift-ecommerce) at commit `9c105252b46d1002a601775df3dc8e11fcc983ec`.

## Try the site

Open VYRA-offline.html in a desktop browser to view the standalone demo. It embeds all fonts and images. Use a hosted version for service worker caching and home-screen installation.

Scroll down or press Explore collection to enter the pinned sequence. Each look can be shopped directly. Use the arrow controls or position markers to switch looks, and Skip to popular picks to leave the sequence. The motion control pauses the moving ticker. With reduced motion enabled the intro is skipped and the six looks use manual controls. View lookbook opens the previous collection campaigns.

## Develop and test

Use Node 22.12 or newer. Run `npm ci` followed by `npm run dev`. For a production preview, stop the development server, then run `npm run standalone` and `npm run preview`. Both servers use port 3000. The standalone command builds dist and regenerates VYRA-offline.html from that build.

With the production preview running, use `npm test` for search, shopping and demo checkout, `npm run test:scroll` for viewport and reverse scrolling tests, and `node tests/preview.mjs` for the standalone file and both add-to-bag flows. Run `CHECK_OFFLINE=1 npm test` to check service worker offline reloads on localhost. Tests use headless Chromium under /usr/bin/chromium.

## Install on a phone

Serve the contents of dist at the root of a secure HTTPS domain. Open the site with internet access so the service worker can cache its files. In Chrome on Android, select Install app or Add to Home screen. In Safari on iPhone, select Share and Add to Home Screen.

## Media and launch notes

- Six look images under public/images are optimized copies derived from public/images/products in the user-linked Drift repository. The Instagram recording itself is not included. No license file was found at the repo root. Verify commercial permission for this media or replace it with owned assets before publishing. Other campaign and product imagery was AI-generated for this prototype.
- Archivo and Anton are self-hosted via Fontsource. See licenses for the font licenses.
- Edit src/reel.tsx and src/reel.css for the landing page, runway and gallery, and src/catalog.ts for sample products, sizes, INR pricing and collections. Update store identity, imagery, fees, shipping and return policies before launch.
- The bag and wishlist are local to this device. Checkout uses sample details, clears the local bag and shows a demo confirmation. It does not process payments, submit orders or reserve stock. Production sales require a commerce backend, payment provider, inventory validation and fulfillment.
