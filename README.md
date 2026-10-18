# Junxi Mu — personal website

A static, bilingual personal website at https://decodermu.github.io/.
Research, publications, software, and kitchen notes. HTML, CSS, and vanilla JavaScript; no build step or external font requests.

## Pages

- `index.html`: introduction, featured software, and recent research
- `experience.html`: education, research experience, and tools
- `research.html`: research interests and publications, ordered by year
- `project.html`: software, sortable by update date or name
- `project-markflow.html` and `project-emelia.html`: descriptions and downloads
- `cooking.html`: kitchen notes; currently no published recipes

## Preview

Run `python3 -m http.server 8000` in this directory and visit http://127.0.0.1:8000/.

## Editing

- `i18n.js` holds English and Chinese copy, plus `_pubs`, `_projects`, and `_recipes`.
- HTML contains English fallbacks so the content remains readable without JavaScript. Keep these in sync when changing copy.
- `style.css` defines the paper-and-ink palette, typography, and responsive layouts. The shared header and footer appear in each HTML file.
- `main.js` handles language, navigation, themes, sorting, and content lists.
- `theme-init.js` applies the theme before the first paint.

English is the default language. The language button saves the choice across pages; `#zh` or `#en` overrides it. Themes follow the system unless the visitor selects one. Preferences are optional: the site still works if browser storage is unavailable.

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
