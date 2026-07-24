# Passport Dash milestones

The plan is intentionally lightweight and can change when a milestone reveals
a better direction. Decisions that affect later work are recorded below.

| Milestone | Outcome | Status |
| --- | --- | --- |
| [01 — Foundation](milestones/01-foundation.md) | Sites project, real flag source, game rules, and visual system | Complete |
| [02 — Playable game](milestones/02-playable-game.md) | Both 10-round modes, scoring, feedback, and results | Complete |
| [03 — Browser validation](milestones/03-browser-validation.md) | Important desktop and mobile gameplay paths verified | Complete |
| [04 — Public release](milestones/04-public-release.md) | Validated build saved and deployed publicly with Sites | Complete |
| [05 — Region, difficulty, and flag presentation](milestones/05-region-difficulty-flags.md) | Region and difficulty setup with level, upright flag artwork | Complete |
| [06 — Adaptive trip length](milestones/06-adaptive-trip-length.md) | Region trips use each available country once, capped at ten stops | Complete |
| [07 — Footer cleanup](milestones/07-footer-cleanup.md) | Remove the unnecessary footer claims and reclaim the page space | Complete |
| [08 — Complete country set](milestones/08-complete-country-set.md) | Expand the game to all 195 UN member and observer states | Complete |
| [09 — Offline PWA](milestones/09-offline-pwa.md) | Cache the complete game and all flags for offline play | Complete |

## Current iteration

Milestone 09 is complete and publicly released. The milestone files remain the
working record for future iterations; new decisions should extend or revise
them rather than treating this plan as fixed.

## Decision log

- Use the selected **Passport Dash** travel-journal direction.
- Keep the implementation to one route and one client-side game component.
- Use all 195 UN member and observer states with ISO 3166-1 alpha-2 codes.
- Vendor 195 accurate 4×3 SVGs from the MIT-licensed `flag-icons` package so
  deployed gameplay never depends on a third-party flag server.
- Cap every trip at 10 stops with no repeated target countries. Regions with
  fewer than 10 countries use their exact available count.
- Award 100 points per correct answer and show stamps, accuracy, and best streak.
- Choose two same-region distractors when possible and two global distractors.
- Keep progress device-local for the active page only; refreshing starts a new trip.
- Add a World option plus regional trip filters without introducing a data
  service.
- Use Easy, Medium, and Hard settings with exactly 2, 4, and 6 answer choices.
- Prefer regional distractors and use worldwide fallbacks only when a regional
  pool cannot supply enough unique choices.
- Present every flag level and rectangular, without decorative rotation.
- Cache the full game shell and all 195 flags after the first successful load
  so Passport Dash can be installed and played offline.
