# Rewear Studio

An independent, browser-only personal styling prototype focused on making more of an existing wardrobe. No employer information or client data is included.

## Run it locally
1. Download or clone the repository.
2. Open a terminal in the project folder.
3. Run `python3 -m http.server 8000 --directory dist`.
4. Visit http://localhost:8000 in a browser.

No dependencies, accounts, paid APIs, or API keys are required.

## What it does
- Edit, add, remove and search wardrobe items; optionally upload an item photo and set its category, color, style and warmth.
- Select an occasion, aesthetic and weather, then generate up to three outfit ideas with explanations.
- Save or remove outfits in a local lookbook.
- Preferences affect recommendations through transparent rules. This is **not live AI**. No photo recognition, LLM or external API is connected.
- Wardrobe and saved outfits are stored on the device in browser localStorage. Images are resized before saving. Browser storage can be cleared, has capacity limits, and does not sync between devices. Saved looks retain snapshots even after wardrobe edits.

## Code map
- `dist/index.html`: page structure, navigation, form controls.
- `dist/style.css`: responsive editorial styling.
- `dist/engine.js`: fictional wardrobe and pure recommendation function.
- `dist/app.js`: interface interactions, image resizing, storage and rendering.
- `dist/items/` and `dist/hero.jpg`: original synthetic catalog imagery.

## How matching works
The engine builds outfits from a top + bottom or dress, plus shoes. It scores each item with occasion and aesthetic preferences and temperature suitability. It can add one layer and one accessory. It ranks outfits, prioritizes distinct base combinations, and explains recommendations. It is not a professional stylist and may produce imperfect or incomplete combinations.

## Future live AI
The recommendation engine is deliberately separated from the UI. A future release could send text tags to a small server endpoint that uses a vision-enabled model (with explicit opt-in for photos) and returns validated garment IDs and explanations. Keep API credentials on a server, never in browser code. Obtain consent, implement deletion, usage limits, and cost controls before enabling a paid API. Only suggest pieces that exist in the user's wardrobe; verify IDs server-side.

## Share on GitHub
Create an empty private repository on GitHub, then upload the files and README (or use GitHub Desktop). Keep the project private until ready. For GitHub Pages, publish the contents of dist/ from an appropriate branch or Actions workflow. No ChatGPT hosting configuration is needed for local or GitHub Pages use.

## Test
Run `npm test` with a current Node.js version. All sample garments and catalog visuals are fictional/original.
