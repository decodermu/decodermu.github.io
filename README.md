# Junxi Mu — personal website

A static, bilingual personal website at https://decodermu.github.io/.
Research, publications, software, and kitchen notes. HTML, CSS, and vanilla JavaScript; no build step. The original visual design is retained, with bilingual copy updates.

## Pages

- `index.html`: introduction and links to the other pages
- `experience.html`: education, research experience, and tools
- `research.html`: citation metrics, research interests, and selected publications
- `project.html`: software, sortable by update date or name
- `project-markflow.html` and `project-emelia.html`: descriptions and downloads
- `cooking.html`: kitchen notes; currently no published recipes

## Preview

Run `python3 -m http.server 8000` in this directory and visit http://127.0.0.1:8000/.

## Editing

- `i18n.js` holds English and Chinese copy, plus `_projects` and `_recipes`. Edit the shared `PUBLICATIONS` array for both languages' `_pubs`; verify each title against the DOI record before publishing. Sources and the latest audit are in `docs/link-audit.md`.
- HTML contains English fallback copy. Keep it in sync when changing text in `i18n.js`.
- `style.css` defines the original colors, typography, cards, animations, and responsive layouts. The shared header and footer appear in each HTML file.
- `main.js` handles language, navigation, themes, sorting, and content lists.
- An inline script in each page applies the theme before the first paint.

English is the default language. The language button saves the choice across pages; `#zh` or `#en` overrides it and stays in sync with the language button. Themes follow the original day/night schedule (light 06:00–17:59, dark otherwise), unless the visitor selects one. Preferences are optional: the site still works if browser storage is unavailable, with manual theme choices retained for the current page. Browsers without IntersectionObserver show content immediately.

Citation counts are displayed as **400+**, updated from Junxi’s information on October 18, 2026.

## Downloads

Installers are hosted as GitHub Release assets in `decodermu/decodermu.github.io`, not committed to the Pages branch.

MarkFlow 2.0.0:

- App source: `../MarkFlow/outputs/markflow-v2/mac-arm64/MarkFlow.app`
- App version verified from `Info.plist`; source build updated October 10, 2026.
- DMG packaged October 18, 2026 with the existing app and an Applications shortcut.
- macOS 13 or later, Apple Silicon. Ad-hoc signed; not Apple-notarized.
- Release: `markflow-v2.0.0`
- Asset: `MarkFlow-2.0.0-arm64.dmg` (145,520,134 bytes)
- SHA-256: `17bdc1de7ae2243e2244ba3881390e0f60ee3cd4b23cbcd544529f3c22b30763`

For a new version, upload and verify the asset first, then update the download URL, version, size, checksum, project date, and translated release notes. Preserve previous releases for existing links. Emelia remains at v1.0.5.

## Publication

GitHub Pages deploys from `main`, repository root. Push the reviewed site files to publish. Check the Pages deployment and the live download links after each release.
