# Architecture

Next.js App Router renders the full document on the server. The home page maps the scene configuration to native sections with stable IDs and uses a shared art layer, scrim and content wrapper. CSS handles responsive composition, glass surfaces, navigation styling, the button fill and reduced motion.

Client components manage the route index, workshop, loading veil, motion and atmosphere. Navigation and normal reading order remain browser anchor operations. The scroll listener schedules work through requestAnimationFrame and updates art only for scenes in view. The voyage can adopt a separate renderer without moving section content into it.

The asset import extracts the original SVG files into a private reference directory, inventories embedded raster dependencies and emits WebP derivatives at 768 and 1536 pixels. Production uses decorative images with local responsive sources and viewport-triggered loading after the opening scene, with native image fallbacks when scripting is unavailable.

The server weather route uses a configured coast station, a short request timeout and a 20-minute successful response cache. Configure a server-side commercial key to use [Open-Meteo](https://open-meteo.com/en/docs). Local time and a calm default remain available without the provider.
