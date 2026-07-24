# Passport Dash milestones

The plan is intentionally lightweight and can change when a milestone reveals
a better direction. Decisions that affect later work are recorded below.

| Milestone | Outcome | Status |
| --- | --- | --- |
| [01 — Foundation](milestones/01-foundation.md) | Sites project, real flag source, game rules, and visual system | Complete |
| [02 — Playable game](milestones/02-playable-game.md) | Both 10-round modes, scoring, feedback, and results | Complete |
| [03 — Browser validation](milestones/03-browser-validation.md) | Important desktop and mobile gameplay paths verified | Complete |
| [04 — Public release](milestones/04-public-release.md) | Validated build saved and deployed publicly with Sites | In progress |

## Decision log

- Use the selected **Passport Dash** travel-journal direction.
- Keep the implementation to one route and one client-side game component.
- Use 65 real sovereign countries with ISO 3166-1 alpha-2 codes.
- Vendor 65 accurate 4×3 SVGs from the MIT-licensed `flag-icons` package so
  deployed gameplay never depends on a third-party flag server.
- Run 10 rounds per game with no repeated target countries.
- Award 100 points per correct answer and show stamps, accuracy, and best streak.
- Choose two same-region distractors when possible and two global distractors.
- Keep progress device-local for the active page only; refreshing starts a new trip.
