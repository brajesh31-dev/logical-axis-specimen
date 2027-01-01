# Tests

Independent physical-side table oracle enumerates all 108 bounded configurations, checks expected edges, padding, outer size, content and marker coordinates. Eight actual Chromium journeys inspect all six writing-mode/direction combinations, native computed physical padding and bounding rectangles, keyboard/touch, draft/undo/reset, archive readiness, local GET-only and overflow. ## Reproduce

Run `npm test` with the Node version selected by the workflow. For the native test install the exact pinned Playwright test tool as described in the README, then set `CHROMIUM_PATH` to an existing Chrome binary and run `npm run test:browser`. The harness serves only known static files from the repository under the real Pages path prefix. It rejects unexpected outbound requests and non-GET requests. It verifies image decoding, path response status and root scroll width.

## Separate oracles

The published test uses a physical T/R/B/L mapping table for each pair of writing mode and direction. For each setting it independently assigns padding and derives content and marker rects. The second model review treats inline and block directions as signed orthogonal vectors; it maps logical rectangle corner coordinates into physical coordinates by a shifted origin and takes minimums/absolute differences. It directly compares the published model's dimensions, edges and paddings as well as both rectangles. The 108 normal combinations cover the Cartesian product of 3 modes, 2 directions, 3 inline sizes, 3 block sizes and 2 padding multipliers. The additional review recorded 1,950 assertions, including invalid field checks.

### Native browser contract

For each of four viewport widths (320, 390, 768, 1280) across reduced-motion and normal preference, the browser test runs a full journey:

1. Fetch all five non-bench canonical pages, ensure 200 responses, check images decode and fit.
2. Load the initial horizontal-ltr bench and compare the actual computed style and DOM rectangles against the independent expected dimensions.
3. Use keyboard on the direction select: the draft must not move the box. Apply by touch at small viewport or click at larger viewport.
4. Exercise vertical-rl and vertical-lr both ltr and rtl, confirming native computed writing mode/direction, four physical paddings and actual content/marker geometry.
5. Change both sizes and double the asymmetric padding; assert exact physical geometry, Undo and Reset.
6. Use the fixed opposite archive preset, verify actual geometry and then request a missing route with actual 404 response.
7. Assert no page errors, unexpected requests, or document horizontal overflow.

The tests intentionally do not weaken readiness or replace geometry with an image likeness. `getBoundingClientRect()` and `getComputedStyle()` are independently inspected instead of trusting just the receipt.

## Recorded initial source result

- Exact source commit: [9bf0cf4](https://github.com/brajesh31-dev/logical-axis-specimen/commit/9bf0cf41aaf91b5af538a5f2250af6f59ec598c6)
- [Pages 53190785972](https://github.com/brajesh31-dev/logical-axis-specimen/actions/runs/53190785972): verification job 164715415404 passed 2 Node tests and all 8 native journeys; deployment job 164715576232 succeeded.
- [CodeQL 53190786000](https://github.com/brajesh31-dev/logical-axis-specimen/actions/runs/53190786000): JavaScript job 164715415005 extracted all four tracked JavaScript files and both Actions definitions; Actions job 164715415408 extracted both workflows. Results uploaded.
- Live direct verification on 1 January UTC: initial 216×148; draft-only; applied vertical-rl/rtl 248/176 ×2 produced 176×248 actual outer, 48/32/24/56 physical padding, 56/48/88/176 actual content, 152/220/10/20 actual marker. Undo, vertical-lr/ltr 148×216, and Reset restored expected state. Root fit 1348/1348 and no site-origin console error observed.
- At source checkpoint four GitHub open alert lists showed zero; main-only, zero open PRs/issues. This does not imply absence of all latent vulnerabilities.

These evidence notes document a reproduced source checkpoint, not a new functionality claim. Future changes require rerunning both workflows and inspecting their actual results.

