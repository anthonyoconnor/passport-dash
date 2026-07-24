# Milestone 03 — Browser validation

## Goal

Quickly verify the important gameplay paths without building an unnecessary
test framework.

## Browser checks

- [x] Start each mode and confirm Round 1 / 10 with zero score.
- [x] Complete a correct answer in each mode.
- [x] Complete a wrong answer in each mode and confirm the answer reveal.
- [x] Confirm five unique options and one correct option per round.
- [x] Confirm answer locking and single-step progression.
- [x] Reach results after Round 10 and verify replay plus mode switching.
- [x] Check a desktop viewport and a narrow mobile viewport.
- [x] Confirm flag artwork is visible, uncropped, and correctly labeled.

## Exit criteria

Both modes can be played from start to finish with no blocking interaction or
layout issue.

## Result

Browser validation completed with no console errors or horizontal overflow.
All five flags loaded in Country → Flag, the prompt flag loaded in Flag →
Country, Round 10 ended at the results page, and replay reset the trip to Round
1 with zero score.
