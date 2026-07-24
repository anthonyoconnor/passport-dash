# Milestone 06 — Adaptive trip length

## Goal

Keep trips varied without repeating target countries. A selected pool supplies
each target at most once, with ten stops as the maximum.

## Product decisions

- Use `min(10, eligible countries)` as the trip length.
- Whole world, Africa, Asia, and Europe remain ten-stop trips.
- North America and South America use eight stops each.
- Oceania uses four stops.
- Difficulty still controls exactly 2, 4, or 6 answer choices. Worldwide
  fallback distractors remain available when a small region cannot fill a
  Hard round.
- Progress, maximum score, accuracy, results stamps, and replay all derive from
  the actual trip length.

## Implementation — complete

- [x] Remove target-pool cycling and sample each eligible country at most once.
- [x] Make the home trip count reflect the selected region.
- [x] Keep gameplay progress, scoring, and results based on the generated
  round count.
- [x] Make progress stops and result stamps lay out cleanly for 4, 8, or 10
  rounds.

## Browser validation — complete

- [x] Confirm Oceania starts and completes as a four-stop trip.
- [x] Confirm an eight-country Americas region produces eight unique targets.
- [x] Confirm a larger region and Whole world remain capped at ten.
- [x] Confirm replay preserves the selected region, difficulty, and trip
  length.
- [x] Check progress and results layouts on desktop and mobile.

## Public release — complete

- [x] Run the production build successfully.
- [x] Commit and push the validated source.
- [x] Package and save Sites version 3.
- [x] Deploy publicly with no authentication.
- [x] Verify production success and the public URL.

## Release

- Sites version: 3
- Public URL:
  `https://passport-dash-game.anthonyoconnorchatgp.chatgpt.site`
- Production verification: Oceania displayed four stops, gameplay started at
  Stop 1 of 4 with four progress markers, and the browser reported no errors.
