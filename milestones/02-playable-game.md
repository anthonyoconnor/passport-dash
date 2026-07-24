# Milestone 02 — Playable game

## Goal

Replace the starter with a complete Passport Dash game.

## Deliverables

- [x] Build the mode-selection screen.
- [x] Implement Flag → Country with five unique country choices.
- [x] Implement Country → Flag with five unique real flag choices.
- [x] Generate ten targets without replacement.
- [x] Lock answers after one selection and reveal the correct answer.
- [x] Track score, earned stamps, current streak, and best streak.
- [x] Add final results, replay, and mode switching.
- [x] Support keyboard selection, touch targets, and responsive layouts.
- [x] Replace starter metadata and remove preview-only starter code.

## Adaptation rule

If the visual treatment competes with answer clarity, simplify decoration
before reducing flag size or tap-target size.

## Decisions made

The initial plan to consume the package stylesheet was replaced with 65 local
SVG files after the deployment build showed unresolved package-relative asset
paths. This keeps every flag dependable in production and makes the build
output self-contained.
