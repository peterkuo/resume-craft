# Resume Craft

Live site: **https://peterkuo.github.io/resume-craft/**  
Directory: https://peterkuo.github.io/webApps/

**Resume Craft** is a clean, offline-first, watermark-free ATS resume builder built for desktops, tablets, and phones. No account, no paywall, no watermark, and zero server uploads.

> **Current status:** `v001 · Beta` — core workflow ready for testing and polish. Full editor UI is translated in **English** and **Traditional Chinese (Taiwan)**; the remaining 16 locales use native shell/help chrome with English fallback for editor fields.

## Highlights

- **3 ATS-Friendly A4 Templates**: Classic (single-column serif gold standard), Modern (clean two-column layout with tinted sidebar), and Tech (compact high-density technical layout with monospace accents).
- **Real-Time WYSIWYG A4 Preview**: Automatically scales to fit desktop split-pane and mobile preview tabs, with a live **A4 Single-Page Fit Meter** and page-break guide line.
- **Drag-and-Drop Reordering**: Reorder sections and individual experience, project, education, and skill cards via `⋮⋮` drag handles or accessible `↑ / ↓` buttons. Toggle optional sections on or off.
- **Clean Vector PDF Export**: Powered by `@media print` and `@page { size: A4; margin: 0; }` for crisp, selectable, ATS-parseable PDFs with zero watermarks.
- **4 Accent Colors & 3 Spacing Densities**: Slate, Pine, Navy, and Burgundy; Airy, Normal, and Tight spacing.
- **JSON Backup & Restore**: Export/import your full resume locally anytime, with automatic browser persistence and Undo toast for deletes/clears.
- **Zero Dark Patterns & Offline HTML**: Download a single self-contained `resume-craft.html` (`Ctrl+S` / `⌘S`) that works completely offline.

## Clean PDF Export Tips

1. Click **Export PDF**.
2. Set Destination to **Save as PDF** and Paper size to **A4**.
3. Uncheck **Headers and footers** to avoid browser URLs/dates.
4. For the **Modern** two-column template, enable **Background graphics** to preserve the subtle sidebar tint.

## Platforms & Install (Home Screen)

- **Desktop (recommended for long typing)**: Chrome, Edge, Safari, Firefox. Split-pane editor and live A4 preview.
- **iPhone / iPad (Safari)**: Tap **Share → Add to Home Screen → Add**.
- **Android (Chrome)**: Tap **⋮ → Install / Add to Home screen**.
- On phones, switch smoothly between **Edit** and **Preview A4** tabs.

## Privacy & Offline Scope

- All resume content stays **100% locally in your browser** (`localStorage`). Nothing is uploaded to any server.
- Share button shares only the clean app URL — never your resume data.
- Online page views on the official GitHub Pages URL are counted once per load via [GoatCounter](https://www.goatcounter.com/help/privacy) (`/resume-craft/` only, no URL query strings or personal data). Offline/local/downloaded HTML files send zero analytics.
- **Offline limitation**: First online visit caches the app locally. Fonts use crisp built-in system stacks (no external CDN requests).

## Author & License

I write under the pen name **TaiOne**, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

Licensed under the [MIT License](./LICENSE) — © 2026 TaiOne.

## Development

```sh
node tools/icons.mjs            # Regenerate icons/app-*.png
node tools/prepare-preview.mjs  # Prepare release version and build offline.html
node --test tools/verify.mjs    # Run automated verification checks (18/18)
node tools/preview.mjs          # Start local preview server (http://127.0.0.1:4173)
node tools/publish.mjs          # Publish reviewed release (clean main only)
```
