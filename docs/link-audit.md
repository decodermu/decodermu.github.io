# Website link audit — 2026-12-06

## Publication status

Fixes are saved in the working tree but are not committed or deployed. The
GitHub Git-tree write returned HTTP 403 (`Resource not accessible by integration`).
Local staging was also blocked because this session cannot write `.git/index.lock`,
and the CLI cannot reach GitHub through the configured proxy. The remote branch
was not changed. To publish from a terminal with repository write/network access,
run the following from the repository root:

```sh
git add -- README.md i18n.js main.js index.html experience.html research.html project.html project-emelia.html project-markflow.html cooking.html docs/link-audit.md
git commit -m "Fix publication DOI links and language/theme interactions"
git push origin main
```

Then check the Pages deployment and load the research page in both languages.

## Baseline

The local tracked site matches `main` at `e808971f91eed48602b488c23cebfc7b60ae4af4`.
GitHub confirms this commit was successfully published by the
[Pages build and deployment](https://github.com/decodermu/decodermu.github.io/actions/runs/39103540741).
The untracked `studio/` directory is separate work and is excluded from this fix.

## Publication corrections

Five of the eight publication URLs contained an incorrect DOI. In particular,
the old SIK1 DOI identifies a cancer-biomarker paper, and the old BSFF1 DOI
identifies a noscapine–DNA paper. A successful HTTP response alone would not
detect these errors; the destination's article title must also match.

| Publication | Previous DOI | Verified DOI | Verification source |
| --- | --- | --- | --- |
| Graphormer / GPD | Unchanged | `10.1093/bib/bbae135` | [Full article, PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10982952/) |
| OPC3-B | `10.1021/acs.jctc.3c00498` | `10.1021/acs.jctc.3c00297` | [ACS article](https://pubs.acs.org/jctcce/article/19/15/4837/325725/Balanced-Three-Point-Water-Model-OPC3-B-for), [PubMed](https://pubmed.ncbi.nlm.nih.gov/37452752/) |
| SIK1 | `10.1016/j.csbj.2021.12.005` | `10.1016/j.csbj.2021.12.033` | [PubMed](https://pubmed.ncbi.nlm.nih.gov/35035789/) |
| TIP4P-B | `10.1021/acs.jcim.1c00929` | `10.1021/acs.jcim.1c00407` | [PubMed](https://pubmed.ncbi.nlm.nih.gov/34546059/), [ACS article](https://pubs.acs.org/doi/10.1021/acs.jcim.1c00407) |
| RNA BSFF1 | `10.1016/j.ijbiomac.2022.08.106` | `10.1016/j.ijbiomac.2022.09.183` | [PubMed](https://pubmed.ncbi.nlm.nih.gov/36167105/), [SJTU authors' announcement](https://life.sjtu.edu.cn/En/Data/View/7383) |
| Recent Force Field Strategies for IDPs | `10.1021/acs.jcim.0c01198` | `10.1021/acs.jcim.0c01175` | [PubMed](https://pubmed.ncbi.nlm.nih.gov/33591749/) |
| PSFF-PTM | Unchanged | `10.1021/acs.jctc.6c00469` | [ACS article](https://pubs.acs.org/doi/10.1021/acs.jctc.6c00469), [PubMed](https://pubmed.ncbi.nlm.nih.gov/42350353/) |
| Protein IDR linkers | Unchanged | `10.1016/j.xcrp.2025.102964` | [Publisher article](https://www.sciencedirect.com/science/article/pii/S2666386425005636) |

English and Chinese now derive their publication lists from one shared array.
All seven pages use a new version query for the updated JavaScript assets.

## Other reproduced and fixed issues

- Switching language on a `#zh` or `#en` URL previously left the old hash in place,
  so reloading reverted the language. The toggle now updates that language hash,
  and hash navigation updates the page. Content anchors such as `#home` are preserved.
- With localStorage blocked, the theme button previously read the automatic theme
  on every click and could not toggle back. It now retains the manual choice in memory.
- Without IntersectionObserver, initialization previously threw before rendering
  publications or applying translations. Content now appears without scroll animation;
  static citation counts remain visible.

## Validation

- All 7 root HTML pages: 85 local link/resource references resolve; internal
  anchors and element IDs are valid.
- Every `data-i18n` key exists in both languages. Project detail links and logo
  files resolve; both publication lists contain the same 8 verified DOI URLs.
- The 3 installer URLs exactly match uploaded release assets returned by GitHub:
  MarkFlow 2.0.0 arm64 DMG (145,520,134 bytes), Emelia 1.0.5 arm64 DMG
  (287,915,669 bytes), and Emelia 1.0.5 x64 EXE (255,159,143 bytes).
- JavaScript syntax checks and whitespace checks pass. A temporary Node VM
  DOM harness reproduced the interaction failures before the fix; all 7 runtime
  checks passed afterward, including both languages and empty cooking content.

## Verification limits

The public site could not be fetched from this execution environment: the
configured network proxy was unavailable, direct DNS failed, and the browser
connection timed out. A headless browser also failed to start. Therefore the
checks above are source/metadata/runtime-harness checks, not a rendered browser
or mobile visual audit. Google Scholar availability and complete installer
downloads were not verified. Publisher titles and DOI identities were checked
against accessible or indexed publisher/PubMed records; publisher access
restrictions are not treated as evidence that a DOI is incorrect.
