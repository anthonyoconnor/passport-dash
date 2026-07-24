# Milestone 05 — Region, difficulty, and flag presentation

## Goal

Expand Passport Dash with a lightweight pre-game setup while preserving the
two existing matching modes, ten-stop rounds, and quick travel-journal feel.

## Product decisions

- Offer **Whole world** plus regional target pools for Africa, Asia, Europe,
  North America, South America, and Oceania.
- Use a public-domain world silhouette with six clickable region hover areas,
  visible country counts, and keyboard focus states.
- Offer three difficulty levels:
  - **Easy** uses exactly 2 choices.
  - **Medium** uses exactly 4 choices.
  - **Hard** uses exactly 6 choices.
- Apply the selected region to target generation. Prefer distractors from that
  region and fall back to the worldwide pool only when needed for unique
  choices, such as Oceania on Hard.
- Keep ten stops in every game. For regional pools under ten countries, exhaust
  a shuffled cycle before repeating a target and avoid immediate repeats at
  cycle boundaries.
- Render prompt and answer flags level, upright, and rectangular. Decorative
  cards may retain the Passport Dash character, but the flag artwork itself
  must not be tilted or skewed.

## Implementation — complete

- [x] Add the hoverable region map and difficulty selector to pre-game setup.
- [x] Carry the selected setup into both matching modes.
- [x] Filter target generation by region.
- [x] Generate exactly 2, 4, or 6 unique choices with one correct answer.
- [x] Cycle smaller target pools safely across ten stops.
- [x] Show the active region and difficulty during play and in results.
- [x] Remove rotation or skew from prompt, answer, preview, and result flags.
- [x] Preserve scoring, streaks, answer locking, replay, and mode switching.

## Browser validation — complete

- [x] Start both matching modes from the new setup.
- [x] Sample worldwide and regional play and confirm targets belong to the
  selected pool.
- [x] Sample all three difficulty levels and confirm 2, 4, and 6 options.
- [x] Confirm every sampled round has unique options and one correct option.
- [x] Confirm ten-stop Oceania cycling, progress, results, replay, and setup
  changes remain correct.
- [x] Check level flag presentation and usable layouts at desktop and narrow
  mobile widths.

## Public release — pending

- [x] Run the production build successfully.
- [ ] Commit the exact validated source as a logical iteration.
- [ ] Push the validated source to the existing Sites project.
- [ ] Package and save a new Sites version.
- [ ] Deploy that version publicly with no authentication.
- [ ] Verify production success and the public URL.

## Adaptation rule

If a region does not contain enough eligible countries for a planned
difficulty rule, preserve the requested choice count and a valid correct answer
first, then fall back to the worldwide distractor pool. Record any material
change here before release.
