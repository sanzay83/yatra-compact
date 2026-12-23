# Yatra — Nepal Driving Simulator 4.6.0 (browser)
Play the Nepal-based driving simulator in your browser:
https://sanzay83.github.io/yatra-compact/

Android APK download: https://sanzay83.github.io/yatra-compact/download.html (checksum-verified, assembled from five repository parts).

The current browser edition brings the tested Yatra 4.6.0 browser game to GitHub Pages, including 24 vehicles, career mode, rental/purchase, mapped routes, driving physics, cabin controls, parking training, sandbox, replay, local voice imports and offline convoy exchange. This stage adds dual headlights, attached boarding luggage, spatial traffic audio and two additional garden landmark scenes.

## Controls
Phone: rotate landscape, tap Fullscreen in the garage or driving toolbar. Desktop: WASD/arrows, C camera, R reverse at a stop, Space pause, Enter board, F fullscreen. Progress is local to the browser/origin; export/import a driver save through Settings to transfer Android progress. Browser hardware and WebGL support vary.

## Serve locally
```sh
python3 -m http.server 8000 --directory .
```
Open http://localhost:8000/. Bundled Hindi and English speech is delivered by a same-origin service worker (HTTPS or localhost required); the original recordings are preserved byte for byte in local voice bundles. They are synthesized, not human voice performances. User-authorized imported dialogue and music remain local. Nepali audio and ambient sound are retained. Live FM supports 12 online station streams in the browser and Android app. Offline convoy ghosts are not live multiplayer.

## Credits
Keep MAP-LICENSE.txt, THREE-LICENSE.txt, NEPALI-VOICE.txt and audio46/CREDITS.txt with the game. Map data © OpenStreetMap contributors, ODbL, with stylized game-specific adaptation. We have not included Android signing keys or private driver profiles.

GitHub Pages publishes the gh-pages branch, repository root.


## Transport Empire, stage 1
See FEATURE-LEDGER.md for the exact 50-feature status. The web edition is installable, and the app shell works offline. Existing downloaded voice packs are cached. Direct local-network convoy is experimental. The 4.3 Android package is separate from the previous 4.x; export/import your driver save.

## 4.3.1 visual realism (retained)
Photographic CC0 surface atlases, photo sky/reflections, filmic tonemapping, rounded pedestrians and more detailed fuel pumps. Settings > Display > Visual realism offers Battery, Balanced and Cinematic (Ultra). Not a literal photo-reconstruction of Nepal. See realism51/CREDITS.txt.

## Browser live FM
While driving, tap Radio → Live FM and select a station. The browser plays the existing approved HTTPS internet-radio streams directly using its local audio element; no native bridge is needed. Requires connectivity to the station. Stations with playback errors remain available to retry. Android FM behaviour is unchanged.

## 4.5.0 Immersive Transport Empire
Actual interactive 3D service rooms, warehouse forklift, terminal rig coupling, visual recovery loading, per-mode driving settings, manual rollback, animated pedals, physical paint, sidewalk pacing and event detail. Continuous main-road detachment/towing and new geographic topology remain incomplete. Browser FM is retained.


Android APK remains 4.5.0; browser stage two adds microbus original geometry, safer traffic merging, localized simulated monsoon pools and four mapped itineraries. See Yatra-4.6.0-web-guide.md.


4.6.0: selectable Telugu neural voice, 132 offline clips, Nepali/Hindi/English retained. See TELUGU-VOICE55.md. Android remains 4.5.0.


4.6.0: real mapped NH34 extension to Banepa, three walkable facilities, class-specific transmission effects and corner loads. See Yatra-4.6.0-web-guide.md. Android stays 4.5.0.
