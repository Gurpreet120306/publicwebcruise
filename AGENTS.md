# WebCruise workspace

Keep business content and destinations in src/content.ts. Preserve semantic HTML and native anchors so the whole voyage remains readable without client JavaScript. Keep reduced-motion behavior for every new effect and maintain keyboard and touch support.

Keep original Figma exports under the ignored design-exports directory. Treat reference SVGs as design data. Import raster artwork using scripts/import_design.py and serve reviewed production derivatives from public/assets.

Run lint, type checking, a production build and Playwright after changes affecting the voyage. Use scripts/capture.mjs for responsive comparisons.
