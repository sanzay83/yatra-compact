# Yatra 4.4 — approved 50-feature Transport Empire roadmap
This tracks stage 2 in 4.4.0 following 4.3 and its visual upgrade. Implemented means working in-game mechanism, not all imagined visual/physical scope; further stages remain. Every item tracked.

| # | Requested | Current implementation |
|---|---|---|
|1|GitHub and browser sync|4.3.1 live including web FM; 4.4.0 prepared and synchronized after validation.|
|2|Detach road trailers|Stage 2: independent 3D uncouple, drive clear, re-align and lock on a real active model-5 paid shift at assigned parked terminal; safe return and record. Road collider stays combined; unrestricted roadside detachment outstanding.|
|3|Walkable garage, workshop, offices|Actual 3D walkable service centre with collision-safe first-person controls and working counter links; separate terminal/plaza scene, not full contiguous cities.|
|4|AI competitors|Implemented simulated rivals, reputation, fleet growth, earnings effect; no rendered rival fleet.|
|5|Logos/livery|Implemented preset company badge, patterns and colors rendered outside; custom upload not included.|
|6|Expand geographic map|Existing regional/Valley routes retained; new geographic expansion outstanding.|
|7|Warehouse logistics|Actual station-gated drivable 3D forklift transfers to current freight contract; four moves per stop and menu fallback.|
|8|Recruit staff/wages|Implemented mechanics, conductors, dispatchers, job wage costs with existing fleet drivers.|
|9|Driving/engine/damage|Extended thermal/traction/suspension/panel damage; 4.4 physical layered vehicle paint/lenses/tyre and shell visual refinements, signed manual rollback. Full rigid-body collision solver not claimed.|
|10|Installable web/offline|PWA shell + accessed audio pack caching, local browser progress.|
|11|Real multiplayer convoy|Experimental direct LAN WebRTC data channel, manual signalling, same mapped free route, remote ghost. No dedicated server, Internet matchmaking or authority.|
|12|Mobile performance|Existing adaptive frame budget plus optional high photo/paint effects and Battery fallback; physical FPS remains unverified.|
|13|Gear/clutch cabin animations|Added 3D projected pedal and gear-lever animation driven by brake/clutch/gas/shift input; not a full modeled cabin footwell.|
|14|Windows, visor, mirrors|Implemented visor positions and existing actual window/fold/adjust controls.|
|15|Intercity seat booking|Implemented reservation and seat-number manifest, real accepted job; exact rendered occupied seats outstanding.|
|16|Conductor|Implemented unique ticket checks against manifest.|
|17|Cargo redistribution|Implemented on stationary validated scale, axle load changes without gross mass changes.|
|18|Forklift|3D drivable warehouse work cell, rack/dock collisions and aligned lift/lower pallet action. Actual four receipt transfers, same truck/shift; separate scene, not main-world full rigidbody.|
|19|Fuel prices|Implemented bounded regional/day tariffs and quote revalidation.|
|20|Actual tow truck|Animated isolated flatbed recovery scene with selected vehicle and winch/loading, cancellation before single existing terminal transfer/charge. Not a drivable road tow truck or real roadside call.|
|21|Persistent individual panels|Implemented per-owner cosmetic panel damage and individual repair costs/scars.|
|22|Cabin accessories|Implemented procedural seat trim and dashboard bead/mug props; imported reference bodies excluded.|
|23|Fleet dispatch map|Implemented strategic SVG regional dispatch, not real-time GPS.|
|24|Region permits/contracts|Implemented optional 30 simulated-day permits for fleet jobs.|
|25|Rest stops/hotels/restaurants|Walkable 3D service room with food/rest counters and actual service links; full separate modeled hotels/restaurants outstanding.|
|26|Supply chains|Implemented three-stop medicine, farm and factory chains with dynamic distance and gross.|
|27|Reviews/demand|Implemented simulated company reputation and rival fleet market impact.|
|28|Nepali shopfronts/signs|Bilingual footpath signs, photographic CC0 materials and new façade-mounted lanterns/shutter headers/meters. More varied real geography not complete.|
|29|Pedestrian pathing|Pacing along validated generated sidewalk spans, collider/lamp clearance, safe return before protected crossings. Full continuous sidewalk graph outstanding.|
|30|Traffic/difficulty per mode|Separate career/free difficulty and connected-map traffic overrides. Existing profile and school defaults preserved; not independent legacy route traffic arrays.|
|31|Manual hill starts/clutch bite|Signed bounded uphill rollback, opposing braking and clutch drive/handbrake controls; 3 nonlinear clutch profiles retained.|
|32|Independent wheel suspension|Implemented hub travel at each wheel; not full rigid-body axle dynamics.|
|33|Differential lock|Implemented low-speed split-surface lock.|
|34|Engine overheating|Implemented sustained uphill coolant heating, EV excluded.|
|35|Wet aquaplaning/tyre temps|Implemented bounded wet high-speed grip and independent tyre thermal state.|
|36|Air ride|Implemented adjustable bounded heavy vehicle ride height.|
|37|Rush hour|Implemented deterministic rush traffic variation.|
|38|Festival traffic/diversions|Animated bounded festival participants behind existing closed road barriers; prior event closure logic preserved.|
|39|Emergency vehicles|Existing sirens/yield retained, increased yielding headway.|
|40|Dynamic landslides/detours|Partial: existing closure routing and longer closures; new alternative regional topology outstanding.|
|41|Construction crews|Animated visible crews confined to existing closure/shoulder zones; not dynamically generated new lane topology.|
|42|Mountain climate|Implemented bounded high-altitude winter fog/flurries, simulated not live forecast.|
|43|Hire crew|Implemented paid mechanics/conductors/dispatchers.|
|44|School/tourist services|Implemented charter job categories, existing school service.|
|45|Airport/hotel pickups|Implemented simulated charter contracts based on mapped destinations.|
|46|Medical/agricultural cargo|Implemented medicine cold chain and farm cargo.|
|47|Inspections/scheduling|Implemented optional 15km service schedule/hold/paid inspection.|
|48|Monthly finances|Implemented fleet monthly operating costs/wages/net; personal driving ledger separate.|
|49|Physical steering wheel/pedals/shifter|Browser nonstandard-axis mapping, up/down shift buttons, neutral gating. Physical hardware unverified; native bridge retained.|
|50|Vehicle tutorials|Implemented selected vehicle-class academy routing to existing actual lessons; all-new category-specific road curricula outstanding.|

Out of scope claims: This is stylized simulation, not a perfect physical or real-world Nepal match. No new human recordings, public network server, live traffic, physical handset or hardware verification.

4.3.1 photographic material atlases, real sky/reflections, rounded pedestrians and pumps retained. 4.4 adds true physical layered rendering on the selected vehicle, actual interactive service scenes, and simulation mechanisms above. True online matchmaking, new geographic expansion/alternate regional topology and full unlimited roadside detachment remain larger separate tasks.


# Yatra 4.5 stage one feature ledger
Baseline: successfully delivered Yatra 4.4.0. Existing source folder name remains historical. The local signed version is 4.5.0; deployment is verified separately.
San approved all these features (Dec 23, 2026):
1. Photorealistic vehicle interiors and exterior models — pending deeper original/licensed geometry; 4.4 physical paint/reflective atlas already available.
2. Kathmandu Valley map expansion with recognizable landmarks — Garden of Dreams and Godawari Botanical Garden scenery modeled from cited public primary sources; existing stop approaches and road graph preserved. Broader geographic graph expansion pending.
3. Fully functional trailers, coupling and road towing — 4.4 bay and recovery transfer remain; continuous road rig and towing pending.
4. Realistic traffic AI, lane changes and overtaking — existing guarded passing simulation, deeper lane changes pending.
5. Dynamic monsoon weather, fog and road flooding — existing bounded rain/pool persistence/fog; localized flood depths, passability and gameplay integration pending.
6. Walkable bus terminals, garages and fuel stations — existing service centre/forklift 3D rooms; distinct walkable spaces require more work.
7. Passenger boarding and luggage animations — DEVELOPMENT: original luggage meshes attach to actual boarding actors, lift as passengers step inside; existing seating and fare logic unchanged. Unit tests passed; actual paid boarding browser smoke passed.
8. Improved engine sounds and spatial 3D audio — DEVELOPMENT: existing recorded per-class audio loop pitch follows simulated RPM with smoothing; one modest synthetic passing engine with Web Audio HRTF spatial positioning relative to camera and cabin/window attenuation. FM and recordings unchanged. Browser HRTF graph initialized and paid-stop regression passed; physical listening not verified.
9. Realistic night lighting and headlights — DEVELOPMENT: head and existing fill spotlights align to both actual lamp positions in detailed mode, distinct near/far patterns and beam attenuation in fog. Existing single light fallback on battery or adaptive high-load. Verified browser render low/high/fog/off/Battery and no JS/shader errors; see qa53_night_browser.py.
10. Better mobile performance and adaptive graphics — existing 4.4 adaptive/cosmetic budgets; new night optics respects adaptive tier, old performance estimates not real handset FPS. More work pending.
Tests: 290 Node checks passed (qa450-development.txt). Browser night test passed (qa450-night-browser.txt). QA browser runner uses /tmp/chromium extracted from browser-tools/node_modules/@sparticuz/chromium/build/index.js default export. Re-run all tests on final packaged release. Respect prior 4.4 published APK SHA, signature and existing saves; do not publish this partial snapshot until tested and versioned. Source changes only in assets/night53.js, passenger53.js, sound53.js, index.html, valley.js, driving31.js, service28.js, audio48.js, audio46.js and game.js; tests qa53_*.cjs and browser checks. No signing secrets in deliverables.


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


# Telugu audio — Yatra 4.5.2
132 Telugu announcement cues, translated for the existing dispatch, GPS, passengers and stop-call system. Generated using Piper neural text-to-speech and the Venkatesh Telugu medium model (one voice). This is synthesized speech, not a human recording or an official transport operator recording; place names are transliterated and have not been reviewed by a native Telugu speaker.
- Voice model and model card: https://huggingface.co/rhasspy/piper-voices/tree/main/te/te_IN/venkatesh/medium
- Model trained by PravalX: https://github.com/PravalX
- Dataset: AI4Bharat IndicVoices-R https://huggingface.co/datasets/ai4bharat/indicvoices_r (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/)
- No model or model dependencies included in runtime distribution; generated MP3s only. Telugu translations and generation script included in source. Original Nepali, Hindi and English assets remain byte-identical.

## Use
In Yatra 4.5.2 browser game: Settings → Voice packs → Telugu · తెలుగు. The complete audio bank is cached during the first online app load, and remains available offline. Existing Android 4.5.0 cannot select Telugu until a compatible-signed Android update can be built. Source prepared for this, but no replacement APK is supplied.

296 Node checks, actual Telugu and original-language browser playback, offline unseen Telugu cue playback and save reload passed.


# Yatra 4.6.0 — Banepa corridor and facility life (stage one)
Browser and source release. Android download remains the signed 4.5.0 version, because the previous signing key was unavailable. Do not uninstall it; export any progress before moving to a new package.

## New
1. An actual OSM-derived mapped road extension from eastern Sanga highway approach to Banepa. Added 45/21/12 road segments on Full/Balanced/Compact, retaining all old vertex and road indices and stop indices; 620 Valley destinations (650 including legacy stops). Full OSM path beyond the former endpoint 3.66 km, not live navigation. Select Explore Open World → NH34 east · Sanga to Banepa. See NH34-EAST-4.6-SOURCES.md for map data timestamp, ODbL attribution and sources.
2. Terminal, workshop garage, and fuel station shop are distinct first-person service scenes with collision-safe furniture/layout, touch strafe controls, desk interactions that route to existing dispatch, repairs, fuel and food menus. Park with handbrake and choose Service centre → Enter [facility]. They are separate game scenes, not a contiguous walkable map. Transactions use existing confirmation/pricing; walking never charges or advances trip time.
3. Vehicle-class transmission profiles and a synthesized gear-change transient, with a brief RPM/volume dip on forward gear shifts; recorded engine category audio and EV fallback retained. No official engine recordings are claimed.
4. Dynamic corner loads affect advanced individual tyre heat, heat imbalance and wheel travel conservatively. Assisted/school mode unchanged. No real-world engineering or phone performance claim.
5. Existing 132 Telugu clips and Nepali/Hindi/English, saved progress, Live FM, original vehicle catalogue/rentals are retained.

## Ten-feature roadmap status
- Detailed interiors/exteriors: 4.5.1 microbus and prior materials; deeper model work pending.
- Real map expansion: actual new NH34 Banepa road and stop; broader network expansion pending.
- Walkable garages, terminals, fuel stations: distinct 3D interiors implemented in this stage.
- Fully functional trailer coupling/roadside towing: existing isolated coupling yard and recovery scene; continuous road-coupling/towing still pending.
- Traffic lane discipline: 4.5.1 gap-aware return; further AI pending.
- Flooding/landslides: current monsoon patches and older route closures; more dynamic terrain/road disruption pending.
- Passenger/conductor interactions: existing carriage/luggage and terminal ticket/dispatch point; more character interactions pending.
- Vehicle engine/transmission sounds: new class-profiled shift sounds, previously recorded class samples; authentic vehicle-specific recording capture not verified.
- Suspension, tires, weight: new conservative per-corner heat and travel response; existing simulation detail retained.
- Graphics optimization/mobile performance: existing adaptive rendering; real device sustained FPS remains unverified.


### 4.6.1 performance stage
- #12 Mobile performance: scoped visible-scene transform update, exact road-query caches, signal membership, lower minimap allocation, adaptive Battery resolution and Maximum Performance preset. Collision/tick logic unchanged.
- #10 Offline web: SHA-256-verified prior shell reuse and a two-pack decoded voice cache, retaining offline immutable packs.
- 309 Node regression checks; real browser touch acceleration/braking, mapped route, cockpit mirrors, four languages, Live FM, offline saves and facilities verified. Phone FPS, thermals and battery remain unverified.
- The remaining deeper vehicle modelling, continuous on-road trailer detachment/towing, further new geography and disaster/passenger features are still later stages.

## 4.7.0 — Smooth Driving Edition

- Bounded warm tile streaming, precise scene/index detachment and eviction on pressure/reset.
- Selected procedural coach/truck/van trim and distinct family-specific dashboard controls, adaptive fallback; not full photographic replicas.
- Real outgoing junction gap and committed turning-traffic checks.
- Optional live rendered-frame diagnostic overlay; timing and memory counters are not a physical handset benchmark.
- Signed Android 4.5.0 download remains unchanged. Browser/source 4.7.0.

## 4.7.1 — Quiet Driving hotfix
Disabled background street/traffic/weather audio and the abrasive synthetic engine noise bed. Halved recorded and synthesized engine gain, mechanical effects and player horn levels. Voice and radio paths unchanged; Android signed 4.5.0 installer unchanged.

## 4.8.0 · Cinematic driving

Added procedural surface detail, lighting from normal and roughness maps, golden-hour sunlight, soft shadows, screen-space ambient occlusion, thin-leaf light scattering, screen-space reflections, volumetric fog, bloom and camera motion blur. The final rendering pass applies ACES tone mapping. The Visual realism menu includes motion blur and bloom controls. See [the graphics guide](Yatra-4.8.0-web-guide.md).
