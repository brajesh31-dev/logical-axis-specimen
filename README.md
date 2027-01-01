# Logical Axis Specimen

An original fictional CSS box-geometry archive and real logical property workbench. Change the writing mode and inline direction, then inspect actual physical box edges.

![Original asymmetric axis specimen](site/art/cover.svg)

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

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent table-based oracle checks all108 bounded configurations, exact sizes, mapped padding, content and marker positions. Eight actual Chromium journeys verify all six writing-mode/direction combinations using native geometry, larger padding, keyboard/touch, draft/undo/reset, archive readiness, local GET-only and responsive overflow. Hosted pending.

## Scope

Original geometric art, fictional study. W3C CSS Logical Properties and Writing Modes technical references. No real private data, uploads, analytics, external submissions, physical measurements or persistence. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
