# Logical Axis Specimen

An original fictional CSS box-geometry archive and real logical property workbench. Change the writing mode and inline direction, then inspect actual physical box edges.

![Original asymmetric axis specimen](site/art/cover.svg)

**[Open the live workbench](https://brajesh31-dev.github.io/logical-axis-specimen/bench.html)** · [Specimen archive](https://brajesh31-dev.github.io/logical-axis-specimen/work.html) · [Method](https://brajesh31-dev.github.io/logical-axis-specimen/method.html)

## Contents

- [Interaction](#interaction)
- [Model and actual geometry](#model-and-actual-geometry)
- [Worked examples](#worked-examples)
- [Implementation map](#implementation-map)
- [Verify](#verify)
- [Verification checkpoint](#verification-checkpoint)
- [Scope](#scope)

## Interaction

Choose horizontal-tb, vertical-rl or vertical-lr; ltr/rtl; inline size184/216/248; block size120/148/176 CSS px; padding multiplier1 or2. Apply commits actual native logical box properties, Undo restores up to20 prior settings, Reset restores horizontal. Four archive presets demonstrate different mappings.

| Writing mode | Block start | Inline start ltr | Inline start rtl |
| --- | --- | --- | --- |
| horizontal-tb | top | left | right |
| vertical-rl | right | top | bottom |
| vertical-lr | left | top | bottom |

## Model and actual geometry

```mermaid
flowchart LR
 A[Bounded draft] --> B[Apply]
 B --> C[Logical CSS properties]
 C --> D[Native measured rectangles]
 B --> E[Independent physical edge model]
 E --> F[Expected geometry]
 D --> G[Agreement receipt]
 F --> G
```

Outer box uses border-box inline/block sizes, an outline but no border. Padding inline-start12/end24 and block-start16/end28 multiplied by1 or2. Content fills the inner available sizes. Absolute marker inherits writing mode/direction, with inset-inline-start8, inset-block-start14, inline-size20 and block-size10. Map logical padding/insets to physical edges. In vertical modes width and height exchange correspondences. All coordinates in CSS pixels relative to outer top-left.

The actual browser getBoundingClientRect and computed physical paddings are read separately; the expected model does not set physical edges. No translation, text alignment or physical calibration claims.

## Worked examples

The receipt always names the actual physical order of the edges. This prevents confusing an inline-start value with a left value when changing writing modes.

| Setting | Physical outer W × H | Padding T/R/B/L | Content x/y/w/h | Marker x/y/w/h |
| --- | --- | --- | --- | --- |
| horizontal-tb, ltr, 216/148, ×1 | 216 × 148 | 16/24/28/12 | 12/16/180/104 | 8/14/20/10 |
| vertical-rl, rtl, 248/176, ×2 | 176 × 248 | 48/32/24/56 | 56/48/88/176 | 152/220/10/20 |
| vertical-lr, ltr, 216/148, ×1 | 148 × 216 | 12/28/24/16 | 16/12/104/180 | 14/8/10/20 |

![Horizontal study](site/art/horizontal.svg)
![Upright study](site/art/upright.svg)

The first case is the reset state. The second shows that inline start is bottom, while block start is right: the coral marker goes toward the bottom-right of the border-box. The third demonstrates that the vertical-lr block progresses to the right instead of the left. Green padding and the white content silhouette are not art substitutions; their live dimensions derive from the same CSS properties used by the browser. The independent model produces numbers only, not the box's physical CSS positions.

### Draft, Apply, Undo and Reset

- Changing a native select marks the draft without changing the applied box or measurements.
- Apply validates the five finite fields and pushes the prior applied setting only for a changed configuration.
- Undo pops the latest of up to twenty previous applied configurations and synchronizes the native selects, receipt and drawing.
- Reset clears the history and returns to the default horizontal specimen.
- The archive contains four fixed study links. The optional study query accepts only exact keys from the original preset table, and does not persist across sessions.

## Implementation map

| Source | Responsibility |
| --- | --- |
| [site/model.mjs](site/model.mjs) | Pure finite validation; logical edge mapping, outer/content/marker geometry. |
| [site/app.mjs](site/app.mjs) | Native UI bindings, state history, logical CSS declaration changes and independent DOM measurement. |
| [site/style.css](site/style.css) | Grid, artboard, logical positioning and visual identity. |
| [site/bench.html](site/bench.html) | Labelled native selects, status and measurement receipts. |
| [tests/model.test.mjs](tests/model.test.mjs) | Exhaustive table-based oracle for all 108 combinations. |
| [tests/browser.cjs](tests/browser.cjs) | Native layout, keyboard/touch, history, archive, 404, responsive and request checks. |
| [Pages workflow](.github/workflows/pages.yml) | Pinned tools, test gate, static artifact and deployment. |
| [CodeQL workflow](.github/workflows/codeql.yml) | JavaScript/TypeScript and Actions analysis. |

The runtime is dependency-free. Test tooling is separate; only static site assets become the Pages artifact. Every measurement is scoped to the specimen outer box in CSS pixels, not a physical ruler. The interface is intentionally finite: browser-native writing modes and direction are the subject, not support for all CSS input strings.

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent table-based oracle checks all108 bounded configurations, exact sizes, mapped padding, content and marker positions. Eight actual Chromium journeys verify all six writing-mode/direction combinations using native geometry, larger padding, keyboard/touch, draft/undo/reset, archive readiness, local GET-only and responsive overflow. The initial exact-source hosted model and browser run passed. See the dated verification checkpoint and [detailed test procedure](docs/TESTING.md).

## Verification checkpoint

Recorded on 1 January 2027 UTC for the initial exact-source commit [9bf0cf4](https://github.com/brajesh31-dev/logical-axis-specimen/commit/9bf0cf41aaf91b5af538a5f2250af6f59ec598c6), before updating only these evidence documents.

| Verification | Evidence |
| --- | --- |
| Browser and deployment | [Pages run 53190785972](https://github.com/brajesh31-dev/logical-axis-specimen/actions/runs/53190785972), both verify and deploy succeeded. Two Node tests and eight actual Chromium journeys passed. |
| Independent published-model check | 108 combinations, 1,950 additional assertions against signed axis vectors and rectangle corners, including six invalid-value checks. |
| Code analysis | [CodeQL run 53190786000](https://github.com/brajesh31-dev/logical-axis-specimen/actions/runs/53190786000), four of four tracked JS files and two of two Actions files scanned; both results uploaded. |
| Direct deployed bench | At viewport 1348 CSS px the initial 216×148 matched; draft remained unchanged; vertical-rl/rtl 248/176 ×2 matched actual 176×248, 56/48/88/176 content and 152/220/10/20 marker. Undo, vertical-lr, and Reset verified. No site-origin error or document overflow observed. |
| Repository | Public source; main only, zero open PRs/issues. Four displayed open security alert counts zero at this checkpoint. |

The hosted harness covers four viewport widths (320, 390, 768, 1280) with both reduced and ordinary motion. It tests actual native layout rather than screenshots alone; the direct deployed check is a separate observed session. A status line in the interface is not the only oracle. See exact code and workflow logs. This is a bounded educational visual tool, not an assertion of complete browser, accessibility or vulnerability coverage.

## Scope

Original geometric art, fictional study. W3C CSS Logical Properties and Writing Modes technical references. No real private data, uploads, analytics, external submissions, physical measurements or persistence. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
