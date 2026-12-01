# BASPLab content sources

Content was checked against the public BASP website and Heriot-Watt Research Portal on 3 November 2026. Summaries are newly written; source URLs are also stored in each content entry.

## People

- [Researchers and alumni](https://basp.site.hw.ac.uk/members/) supplies the 12 current researchers and 22 alumni. Historic destination jobs have not been imported.
- [Faculty biographies](https://basp.site.hw.ac.uk/prof-yves-wiaux/) supplies the three faculty profiles. The faculty biography records Kazunori Akiyama's promotion to Professor in October 2026 and takes precedence over the older Associate Professor label in the members list.
- Only the published lab contact email is included. No guessed personal emails, portraits or research interests have been added to member records.
- Portrait sources and dimensions are recorded in `ASSETS.md`.

## Research

The initial collection is a selection of four published studies, not a complete publication index. The [existing research page](https://basp.site.hw.ac.uk/research/) remains the route to the broader record. Work marked as in preparation has not been presented as a published result.

| Entry | Source |
| --- | --- |
| `scalable-widefield-imaging` | [Heriot-Watt record](https://researchportal.hw.ac.uk/en/publications/a-distributed-resource-adaptive-implementation-of-the-widefield-r/) · [DOI](https://doi.org/10.3847/1538-4365/ae9d4e) |
| `compressive-radio-imaging` | [Heriot-Watt record](https://researchportal.hw.ac.uk/en/publications/a-new-concept-for-compressive-radio-interferometric-imaging-the-m/) · [DOI](https://doi.org/10.1117/12.3102983) |
| `hyperairi` | [Heriot-Watt record](https://researchportal.hw.ac.uk/en/publications/hyperairi-a-plug-and-play-algorithm-for-precise-hyperspectral-ima/) · [DOI](https://doi.org/10.3847/1538-4365/ae3149) |
| `robust-r2d2` | [Heriot-Watt record](https://researchportal.hw.ac.uk/en/publications/toward-a-robust-r2d2-paradigm-for-radio-interferometric-imaging-r/) · [DOI](https://doi.org/10.3847/1538-4365/adfbed) |

`publishedLabel` preserves the source's precision (for example, March 2026). `date` is optional and is only set where an exact publication day was verified. `order` gives the editorial display order, with smaller values first. Generic research illustrations are identified by `imageCaption`; they must not be described as figures from the linked paper. No missing exact dates have been guessed.

## Opportunities

The [existing jobs page](https://basp.site.hw.ac.uk/jobs/) invites ongoing PhD and postdoctoral expressions of interest, with a CV and short motivation letter to Prof. Yves Wiaux. The two entries reflect that invitation. They are not named funded positions and have no invented application deadline. A mailto link starts an enquiry; it does not submit an application on the visitor's behalf.

For a funded vacancy, add the confirmed project, funding/eligibility information, closing date and official application URL to a new entry. Close or remove expired opportunities when updating the website; static builds do not automatically refresh external recruitment information.

## Editing

- Research: add Markdown files under `src/content/research/`.
- People: add or edit Markdown files under `src/content/people/`; change `group` to move a member into the alumni list.
- Opportunities: edit `src/content/opportunities/`; `status: closed` removes an entry from the open list.
- Every entry must retain a `sourceUrl`. Optional image paths refer to files in `public/`.
- Research has `title`, `summary`, `area`, `sourceUrl`, and optional `image`, `imageAlt`, `imageCaption`, `date`, `publishedLabel`, `year`, `authors`, `venue`, `paperUrl`, `codeUrl`, and `order`.
- People have `name`, `role`, `group`, `sourceUrl`, and optional `interests`, `image`, `url`, `email`, and `order`.
- Opportunities have `title`, `kind`, `summary`, `url`, `status`, `sourceUrl`, and an optional `deadline`.

Before public launch, have the lab confirm the roster and opportunity wording against its current records.
# November 2026 content update

Faculty biography text was supplied directly by the site owner and is reproduced verbatim in the individual faculty pages. Contact addresses for Arwa Dabbech and Kazu Akiyama were also supplied by the owner.

The owner supplied the ongoing directions for transferring iR2D2 to radio interferometry, developing 3D/4D MRI versions and hyperR2D2; these have no invented paper links or publication dates.

Other ongoing research records are linked individually in their Markdown metadata. The MROP SPIE contribution is kept under the ongoing programme at the owner's request and explicitly identified as published. The latest iR2D2 study links to arXiv:2503.09559 and is labelled a preprint, revised May 2026.

The landing-page introduction paraphrases https://basp.site.hw.ac.uk/laboratory/ and embeds the owner's supplied video https://www.youtube.com/watch?v=ggKRAUUuMcg&t=1s.

