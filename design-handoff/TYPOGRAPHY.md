# Typography specification

## Font families actually used
| Role | CSS font stack | Type | Notes |
|---|---|---|---|
| Main headings, italic words, pillar titles, numbering | Georgia, 'Times New Roman', serif | Serif | Uses the first font available on the visitor's device. |
| Body, navigation, forms, buttons, supporting labels | Arial, Helvetica, sans-serif | Sans serif | Uses the first available font, otherwise the browser's default sans serif. |
| Hindi branding | Inherits the applicable stack, then system Devanagari fallback | System fallback | The exact Devanagari font depends on OS/browser. No specific Hindi font was declared. |

No web fonts are downloaded. No TTF/OTF/WOFF files are part of the original website. Georgia, Arial and other proprietary system fonts are not redistributed in this package. Do not assume identical text wrapping across devices.

## Main sizes and weights
All sizes below are CSS pixels unless shown as a responsive expression.

| Element | Desktop | Mobile ≤760px | Weight |
|---|---|---|---|
| Body default | 15; line-height 1.65 | 15 | 400 |
| Hero H1 | clamp(65px, 6.6vw, 105px); at ≤1050px: 72px | clamp(57px, 12vw, 83px); ≤390px: 55px | 400 |
| Section H2 | clamp(36px, 4.2vw, 62px) | Same | 400 |
| Main headings line height | 1.07 | 1.07 | — |
| Main headings letter spacing | -0.055em | -0.055em | — |
| Hero intro | 17 | 15 | 400 |
| Vision lead paragraph | 22 | 19 | 400 |
| Pillar H3 | 26; ≤1050px: 23 | 23 | 400 |
| Pillar short description | 13 | 12 | 400 |
| Pillar detail copy | 13 | 13 | 400 |
| Nav | 12; ≤1050px: 11 | 14 in expanded menu | 400 |
| Brand name | 13 | 11 | 700 |
| Hindi brand subtitle | 13 | 11 | 400 |
| अ brand mark | 28 | 23 | Inherits 700 |
| Eyebrow | 10 | 9 | 700 |
| Section label | 10 | 10 | 700 |
| Buttons | 12 | 12 | 600 |
| Text links | 12 | 12 | 600 |
| Pillar expand control | 11 | 11 | 700 |
| Pillar save control | 10 | 10 | 400 / 700 when saved |
| Principle strip | 22 | 13; ≤390px: 12 | 400 |
| Quality heading H3 | 17 | 17 | 500 |
| Emblem symbol heading | 18 | 18 | 400 |
| Emblem symbol description | 13 | 13 | 400 |
| Nature banner H2 | 47 | 39 | 400 |
| Nature banner paragraph | 16 | 14 | 400 |
| Form label | 11 | 11 | 600 |
| Form input | 13 | 13 | 400 |
| Form metadata | 9 | 9 | 400 |
| Form notice | 10 | 10 | 400 |
| Closing H2 | clamp(33px, 4.6vw, 65px) | Same | 400 |
| Footer | 10–11 | 10–11 | 400 |
| Privacy dialog H2 | 35 | 35 | 400 |
| Privacy dialog paragraph | 13 | 13 | 400 |

## Responsive breakpoints
1500px minimum (hero artwork height); 1050px maximum (tablet); 760px maximum (mobile); 390px maximum (narrow mobile).

## Authoritative source
`dist/style.css` is the exact specification, including spacing, colours and all responsive overrides. `typography-declarations.csv` lists typography declarations in source order; media-query context should be read in the CSS.
