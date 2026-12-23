# Yatra 4.5.1 — browser stage two

This update continues the approved 4.5 roadmap, based on the functioning 4.5.0 game. The tested Android 4.5.0 APK remains available unchanged. An Android 4.5.1 in-place upgrade cannot be signed because the prior private signing key was not persisted across computer reset. No new package ID or APK is delivered here.

## Implemented
- Original microbus-specific close-up geometry: rear washer/wiper, lower grille detail, and an instanced 3D vent/control fascia on the passenger side of the already right-hand-drive cockpit. Optional detail is disabled under Battery and high adaptive load. This is more detailed procedural geometry, not a photographic or manufacturer CAD replica.
- AI return-to-lane uses front and rear predicted gap, at relative velocities. If the return is unsafe, a car holds its lateral position, reduces speed and stops short of the junction. Fog prohibits initiating an overtaking maneuver. Existing detection, collisions, indicator and motorcycle routines are retained.
- Local standing water on eligible mapped flat road segments during accumulated monsoon rain. Depth tapers across a localized footprint and feeds existing puddle/aquaplaning logic. No real-world flood predictions, damage claim or new road closure.
- Four new named selectable journeys on the existing OSM-derived graph: Balaju/Tokha/Shivapuri north, Boudha/Sundarijal east, Kirtipur/Dakshinkali south and Kaiser Mahal/Godawari garden route. All nine existing-plus-new presets are reachable across 1:1, 3:1 and 5:1. No new road-edge geography.
- Existing browser FM, save data, vehicle rentals and voice packs retained.

## Still outstanding
Deep photorealistic vehicle and interior asset work, expanded real geographic road graph beyond the mapped stops, unrestricted road trailer coupling/towing, full overtaking simulation, distinct walkable terminal/garage/fuel areas, and sustained physical mobile FPS verification. Local numerical tests and WebGL browser tests do not prove on-phone performance.

## Verification
295 Node tests passed, including all nine itinerary paths at each map scale. Chromium verified a rendered Kalanki microbus cockpit, safe return-gap fixture, monsoon patch depth and visibility, Battery fallback, paid and mapped touch acceleration/braking, and offline browser save/reload. The source manifest is prepared for versionCode 55 if a compatible signing key is later available.
