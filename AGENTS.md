# Repository Guidelines

## Project Structure

The World in Film site is a static collection of environmental documentaries and conservation organizations organized into eight biomes. The source lives in `dist/`. Edit `index.html` for the page shell, `app.js` for biome collections and tab navigation, `entrance.js` for the globe introduction, and `style.css` for layout and presentation. Images, fonts, licenses, and source attribution live in `dist/assets/`. The Sites hosting manifest lives at `.openai/hosting.json`.

## Local Development

From the repository root, run `python -m http.server 8000 --directory dist` and open `http://localhost:8000/`. Python is only a local preview option. The site uses browser-native HTML, CSS, and JavaScript and has no dependency installation or build step.

## Style and Naming

Use two-space indentation and match the surrounding style. In JavaScript, use camelCase names and single-quoted strings. Use lowercase, hyphenated names for biome keys and assets, such as `hero-rainforest.webp`. Keep internal asset URLs relative so the site works when served from a project subdirectory. Update `dist/assets/sources.json` and retain applicable license files when changing credited assets.

## Testing

Use a browser to check the default rainforest view, direct hashes such as `#ocean`, and navigation across all eight biome tabs. Test tab selection with the mouse and arrow keys. Check the introduction’s skip button and reduced-motion behavior, then inspect the console and network panel for errors or missing assets. Check narrow and wide layouts after changing presentation. There is no configured automated test runner or coverage threshold.

## Commits and Pull Requests

Use short, imperative commit subjects that name the affected feature. Include a summary and browser verification steps in pull requests. Link relevant issues and attach screenshots for visible changes.
