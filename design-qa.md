# People Hero Network Density and Glow Patch — Design QA

## Comparison target

- Original reference: `/var/folders/bz/jybmnhdd67d2fn07mc101y3m0000gn/T/TemporaryItems/NSIRD_screencaptureui_HaTGvL/스크린샷 2026-07-19 오후 2.15.59.png`
- Existing implementation baseline: `/private/tmp/mipl-people-network-implementation-v3.png`
- Patched browser-rendered implementation: `/private/tmp/mipl-people-network-patch.png`
- Full-view before/after comparison: `/private/tmp/mipl-network-before-after.png`
- Focused network comparison: `/private/tmp/mipl-network-before-after-detail.png`
- Mobile implementation: `/private/tmp/mipl-people-network-patch-phone.png`
- Viewports: 1280 × 720, 1024 × 768, 768 × 900, and 390 × 844
- State: People hero at initial load with motion active

## Full-view comparison evidence

The desktop comparison shows the graphic moving from `x=704.01px` to `x=744.01px`, an exact 40px rightward shift. Width, top anchor, vertical transform, header clearance, and bottom clearance remain unchanged. The final right margin is 49.59px at the measured 1280px viewport, leaving the network fully visible without touching the viewport edge.

The heading and descriptive text keep their original line breaks. The navigation, divider, background gradient, hero height, and scroll cue remain unchanged.

## Focused region comparison evidence

The focused before/after comparison shows:

- denser short and medium node-to-node connections;
- more long, curved biological-flow paths;
- five orbit lines per disc instead of three;
- stronger but diffused accent-node halos;
- a brighter, more connected overlap area without a solid white bloom.

The increased density remains subordinate to the hero typography and does not read as a dashboard, AI-brain diagram, or neon technology graphic.

## Required fidelity surfaces

- Fonts and typography: unchanged; Georgia display treatment and Pretendard body/eyebrow treatment retain their original size, weight, wrapping, and spacing.
- Spacing and layout rhythm: only the desktop horizontal graphic offset changed. Measured header clearance remains 74.37px and hero-bottom clearance remains 57.78px.
- Colors and visual tokens: the existing mint, muted yellow-green, and cream-green variables are unchanged. Visibility changes use opacity and diffusion only.
- Image quality and asset fidelity: the viewBox SVG stays sharp at every tested viewport. The patch extends the user-requested responsive SVG system rather than introducing a raster asset.
- Copy and content: unchanged.
- Responsiveness: 1024px uses the existing tablet rule; 768px moves the graphic below the copy; 390px retains the 60% node-density performance treatment. All tested viewports have zero horizontal overflow.
- Accessibility: the graphic remains decorative and `aria-hidden`. Reduced-motion rules still disable rotation, drift, pulse, and traveling signal dots.

## Findings

No actionable P0, P1, or P2 findings remain.

## Comparison history

### Patch pass 1

- Earlier finding [P2]: the network appeared slightly left-biased and visually sparse, with weak point-source glow in the exchange zone.
- Fix: changed the desktop right offset by exactly -40px, increased each disc from 88 to 120 internal paths, increased nodes from 98 to 106 per disc, added two orbit lines per disc, increased overlap paths from 12 to 18, overlap nodes from 14 to 18, and moving signal dots from 4 to 5.
- Post-fix evidence: `/private/tmp/mipl-network-before-after.png` and `/private/tmp/mipl-network-before-after-detail.png`.

### Patch pass 2

- Earlier finding [P2]: brighter nodes became clearer after opacity changes, but required diffusion to avoid a hard, artificial light point.
- Fix: applied a 6-unit SVG blur to accent nodes and an 8.5-unit blur to overlap nodes, rendering at approximately 3.8–5.4px in the measured desktop composition. Overlap opacity increased from `.92` to `.98`, with primary thread opacity increased from `.55` to `.64`.
- Post-fix evidence: the focused after panel shows discrete luminous nodes and readable curved exchange paths without a neon bloom.

## Interaction and browser checks

- Left and right rotations remain 30s and 26s.
- Accent pulse timing remains 6.4s.
- Five signal dots travel through the overlap.
- Scroll cue remains linked to `#people-content`.
- Browser console errors and warnings: none.
- Horizontal overflow at 1024px, 768px, and 390px: zero.

## Follow-up polish

No P3 item is required for this handoff.

final result: passed
