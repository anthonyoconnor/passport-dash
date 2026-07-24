# Milestone 09 — Offline PWA

## Goal

Make Passport Dash installable and fully playable after one successful online
load, including access to every one of the 195 bundled flags.

## Product decisions

- Register a same-origin service worker after the game hydrates.
- Pre-cache the game shell, generated client assets, map, manifest, and all 195
  flags during service-worker installation.
- Use network-first navigation so online players receive the latest release,
  with the cached game shell as the offline fallback.
- Use cache-first loading for game assets and flags.
- Keep the offline feature invisible during normal play.

## Implementation — complete

- [x] Add a web app manifest and connect it through page metadata.
- [x] Register the service worker.
- [x] Cache all game-shell assets and all 195 flags.
- [x] Remove older Passport Dash caches when a new service-worker version
  activates.

## Validation — pending

- [x] Run the production build successfully.
- [x] Confirm the manifest and service worker are served correctly.
- [x] Confirm the service worker installs without browser errors.
- [x] Confirm the game reloads and remains playable offline.

## Release — complete

- [x] Commit and push the validated source.
- [x] Save and deploy Sites version 6 publicly.
- [x] Verify the production deployment succeeded.

## Release

- Sites version: 6
- Public URL:
  `https://passport-dash-game.anthonyoconnorchatgp.chatgpt.site`
- Offline verification: after the production-mode preview cached the game, its
  server was stopped. The page reloaded successfully, started a new Country →
  Flag round, rendered four cached flags, and reported no browser errors.
- Production verification: the live service worker completed its initial cache
  installation without browser errors.
