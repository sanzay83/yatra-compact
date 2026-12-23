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
