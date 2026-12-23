# Yatra 4.1 — approved 70-feature implementation ledger

"Improved" means existing functionality was extended; "partial" means a real narrower implementation or retained existing functionality and the broader request remains open. The features below are simulated and game-only.

| # | Approved feature | 4.1 status |
|---:|---|---|
| 1 | Manual gearbox, clutch, stall | Improved gear-dependent engine output and clutch-stall behavior. |
| 2 | Wheel traction, potholes, bumps | Four bounded contact patches, pressure effects, rough-road grip. |
| 3 | Visual damage and repair | Local scuffs and component conditions, selective repair. No fully deformable chassis. |
| 4 | Smarter traffic | Better road-class speeds, rush-hour behavior and following; prior signals/overtaking retained. |
| 5 | Pedestrian/animal behavior | Improved animal retreat; existing pedestrian crossing and collision response retained. |
| 6 | Kathmandu streets/landmarks | Added roadside drains/benches and stylized details; not surveyed or photorealistic. |
| 7 | Functional interiors | Door controls, ventilation, instruments; existing wipers and cabin retained. |
| 8 | Passenger destinations and tickets | Dynamic multi-stop through-passengers, stable seating and ticketing. |
| 9 | Closures and breakdowns | Five new seeded hazards and gate reopening; existing roadside incidents retained. |
| 10 | Offline navigation and alternatives | Standard/main-road GPS preference on mapped graph; offline atlas. |
| 11 | Adjustable controls and camera | Control layout presets, chase distance, FOV and steering calibration. |
| 12 | Android performance/stability | Lower cosmetic tree and spray workload; movement regression. Handset FPS unmeasured. |
| 13 | Uphill starts, braking, load | Load- and gear-aware drivetrain, high-RPM coasting, traction/hold. |
| 14 | Tyre, heat and battery failures | Puncture, heat warning, starter battery behavior and roadside jump start. |
| 15 | Towing and assistance | Existing roadside recovery/service retained, added jump start; no dispatch fleet. |
| 16 | Patrols, cameras, challans | Persistent assessed-fine ledger, existing cameras/checkpoints; no new active patrol fleet. |
| 17 | Fuel pumps and chargers | Real in-game partial fuel/EV service retained, new receipts/totals. |
| 18 | Dirt, washing, rust | Wear/scuff/corrosion visuals; existing wash cycle retained. |
| 19 | Truck loading/unloading | Existing loader animation plus payload-scaled service time. |
| 20 | Luggage and cargo weight | Dynamic manifest and payload effect on vehicle mass. |
| 21 | Festivals and diversions | Procedural procession gate, timed reopening. |
| 22 | Landslides, flooding | Procedural roadside hazards with full-width gates and wait-to-clear. |
| 23 | Nepali radio and licensed music | Existing radios/audio retained; browser local authorized music and credits. No new music licensing. |
| 24 | Dealership and used market | Existing vehicle catalogue plus auction and resale pricing. |
| 25 | Mechanics/conductors/drivers | Economic staff models, not individual fully animated employees. |
| 26 | Garages, depots, offices | Economic facility purchases and operating effects. New physical buildings pending. |
| 27 | Replay/dashcam/photo | Actual simulation JPEG clip, playback/scrub and photo preview. Native JPEG export pending. |
| 28 | Connected major highways | Added two compressed routes; nationwide continuous geography pending. |
| 29 | Controllers and layout | Web standard gamepads and native bridge retained; physical controllers unverified. |
| 30 | Multiplayer convoys/co-op | Offline trajectory exchange and ghost playback; live multiplayer/co-op still outstanding. |
| 31 | Class-specific licence exams | Paid clean-route class assessments; not a complete regulated practical exam. |
| 32 | Parking and reversing | Four exercises, body-vs-cone colliders, contact penalties and best time per course. |
| 33 | Trailer coupling | Existing articulated container with hitch-angle stress response. Physical coupling/decoupling pending. |
| 34 | Suspension and tyre pressure | Four independent pressure settings, three spring presets. |
| 35 | Indicators, horns, headlights | Vehicle-family horn profiles, existing indicators/beam controls retained. |
| 36 | Passenger personalities and ratings | Per-rider profiles and persistent service metrics. |
| 37 | Express/tourist service | Existing schedules plus specialty contracts. |
| 38 | Freight deadlines | Specialty deadlines and cargo condition effects. |
| 39 | Auctions and resale | Simulated bids, condition-based resale, separate in-game ownership. |
| 40 | Loans, instalments, insurance | Game-only finance, repayments, optional policies and existing insurance accounting. |
| 41 | Company reputation and competitors | Stats/staff economy and simulated rival auction bids; independent live competitor AI pending. |
| 42 | Toll booths and weighbridges | Existing check/service mechanics retained, but physical toll booths/weighbridges remain outstanding. |
| 43 | Tunnels, hairpins, suspension bridges | Existing procedural mountain roads/structures plus two compressed routes. Not a new surveyed structural model. |
| 44 | Roadside markets, tea shops | Existing vendors/rest locations extended with roadside details. |
| 45 | Road construction | Seeded maintenance and hazard events; permanent dynamic map changes pending. |
| 46 | Wildlife and livestock | Animal retreat adjustment; existing types/locations retained. More species/models pending. |
| 47 | Sun/moon/night visibility | Seasonal game-time solar arc and moon cycle on visual simulation. |
| 48 | Wind effect | Bounded gust steering effect on heavy vehicles. |
| 49 | Livery/plates/logo | Custom typed fleet lettering, accent, in-game plate; logo image import not included. |
| 50 | Community mods | Safe data-only route presets using existing stops. New custom road geometry/model SDK pending. |
| 51 | RPM, torque and fuel | Simulated power curves/RPM, existing fuel and EV accounting retained. |
| 52 | Hill-start, TCS, differential | Load-adjusted hill hold, traction control, low-speed differential lock. |
| 53 | Air brakes | Dual reservoirs and pressure behavior. |
| 54 | Condensation and AC | Functional simulated windshield fog, fan, defog and ventilation. |
| 55 | Real Nepali/Hindi/English announcements | Recorded-only mode and authorized MP3 import. Genuine human voice pack recordings still needed; previous TTS remains labeled synthetic. |
| 56 | Animated passenger boarding/seating | Visible approaching/climbing/boarding/alighting and progressive seats. |
| 57 | Vehicle documents/renewals | Simulated 30-game-day optional renewal and status. |
| 58 | Accident insurance claims | Existing claim and recovery accounting retained; deeper dispatch workflow pending. |
| 59 | School/airport/hotel services | New specialty contract variants. |
| 60 | Refrigerated/fragile cargo | Payload and cooling/fragility quality tracking; no distinct physical refrigeration rig. |
| 61 | District/time traffic | Road class and time-dependent speed/following improvements. |
| 62 | One-way/roundabouts/markings | Existing map graph/markings; GPS main roads weighting. Verified one-way graph not yet implemented. |
| 63 | Railway gates | Stylized timed railway gate event, not a surveyed real railway location. |
| 64 | Dashboard warning lights | Visual warning lights/telemetry for current simulated faults. |
| 65 | Seat and head movement | Seat adjustment plus camera viewing angle. |
| 66 | 360° parking camera/sensors | Functional overhead parking view, rear camera and proximity warnings. True stitched optical 360° pending. |
| 67 | Regional architecture | Extra stylized Terai and roadside architecture; existing hill/Valley buildings retained. |
| 68 | Seasonal road deterioration | Seasonal visuals/road weather and maintenance events; permanent road-surface deterioration model pending. |
| 69 | Statistics and milestone rewards | Persistent career statistics, service/assessment progress; existing goal rewards. |
| 70 | Sandbox | Dedicated profile, all 24 vehicles, replenished virtual funds, isolated career state. |

The major unresolved work is live multiplayer/co-op infrastructure, genuine authorized multilingual recordings, fully surveyed expanded roads, a true detachable trailer system and detailed physical facility interaction. This ledger does not mark these complete.
