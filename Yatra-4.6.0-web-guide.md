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

## Tests
306 Node checks; browser proof of all three new interiors and real service menus with unchanged cash/fuel/time; actual NH34 path and touch gas/brake/save in Balanced mode, topology and route reachability at all three scales; original paid and mapped drive, braking, freight and trailer practice; transmission context and different four-corner tyre heat. Physical handset performance and listening remain unverified.
