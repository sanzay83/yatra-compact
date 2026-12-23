# Yatra 4.6.1 — Performance Edition

This release prioritizes smoother driving and lower resource requirements rather than adding new content. All 24 vehicle selections, routes (including Banepa), driving and collision simulation, rentals, service facilities, saves, four voice languages and Live FM are retained. The browser and Android source are updated; the separately signed Android 4.5.0 installer is unchanged.

## Use the new mode
Open **Settings → Graphics & traffic → Maximum performance · 30 FPS**. It starts with a 640-pixel maximum render width, adaptive resolution down to approximately 435 pixels, low texture anisotropy, near scenery and power-saving visuals. Traffic density, map scale, controls and driver progress are not changed. This is a 30 FPS target, not a guaranteed handset frame rate. Choose Battery, Balanced or Ultra to return to the other presets. Balanced and Ultra retain their selected full-resolution visual budgets. The existing Battery setting now adjusts resolution too rather than remaining fixed.

## Engine changes
- The main renderer avoids walking hidden object subtrees when updating world transforms. A child that becomes visible refreshes its transform before drawing. Explicit world-matrix operations and separate facility scenes still use Three.js's normal behavior.
- The exact nearest-road query caches recent unrounded coordinates, keeping layer selection and returned distance intact; the result is copied on cache hits. Small neighboring-cell queries are cached at several radii, and the traffic-signal membership lookup uses a set rather than repeated linear scans. GPS minimap pins no longer allocate entries for every off-screen stop.
- Two decoded voice-pack JSON objects remain in the service worker's bounded LRU cache instead of six. The original compressed packs persist in CacheStorage; they can be reopened offline. Installing the Telugu pack no longer parses it just to cache its bytes.
- Browser updates reuse unchanged cached shell files only after SHA-256 verification. Changed assets are fetched with a reload request and checked against the expected bytes before the new shell activates. Existing media cache remains intact.
- No change to the fixed simulation tick, collision geometry, route topology, vehicle ownership, or original sound files.

## Verification (cloud Chromium 131, SwiftShader software WebGL, 1060 × 510 viewport)
On the same Banepa road scenario, Balanced-scale map, quality 1 and identical manually stepped timestamps, 48 sampled driving frames + 10 fenced frames:
- Full scene matrix sweep median: **1.634 ms → 0.386 ms** (~76% lower), calculated over five rounds of 80 sweeps. All visible world matrices were identical, including a previously hidden branch becoming visible.
- Median JS frame submission: 13.75 → 11.3 ms in one run. The fenced software-rendered frame sample was 22.2 → 8.4 ms, but driver/GPU timing and one large first-use stall varied; these are not real Android FPS or battery measurements.
- Both runs traveled 5.573 m and ended at 4.227 m/s. In this candidate trace 201/338 exact nearest-road queries hit the cache (59%). 300 map query comparisons against the original algorithm had no mismatches.
- Maximum Performance resolution at the tested viewport: 640 × ~308 at full budget vs. 1060 × 510 for quality 1 (about 64% fewer rendered pixels). At the lower adaptive bound, 435 × ~209 (~83% fewer).
- 175 of 188 shell assets were byte-identical to the deployed previous version, including maps and textures. In a real local HTTP service-worker upgrade from 4.6.0 to 4.6.1, the browser requested only 13 changed shell assets totaling 169,430 bytes instead of the full 26,119,741-byte shell (~99.35% less shell data). The saved driver cash and offline Telugu playback survived the upgrade.
- Hardware test is still needed to establish sustained Android FPS, thermals, RAM and battery life.

## Source and testing
All 309 automated checks passed. Browser smoke verified paid and mapped touch movement and braking, maximum-performance selection/save reload and cockpit mirrors, three facility interiors, drivetrain and per-corner loads, actual four-language speech and Live FM (Kantipur and Hits), and offline update + save recovery.

Run `node --test qa*.cjs` from this source root. Browser tests use Python Playwright and Chromium, with `CHROME` set to your browser binary. `qa57_perf_browser.py`, `qa57_max_browser.py`, and `qa57_upgrade_browser.py` cover matrix, exact map cache, profile settings, driving, and offline upgrade. For a before/after comparison, extract the 4.6.0 source separately as `baseline-assets` or provide its assets path; the upgrade test expects separate older web overrides and a current web build. Do not treat the outside benchmark fixtures as dependencies of the game.

Android signing: the previous 4.5.0 APK's original signing key is unavailable, so no incompatible re-signed APK has been substituted. Preserve the existing installed app and export the driver profile before any separate-package migration.
