# Yatra — Nepal Driving Simulator 4.10.0 (browser)

[Play Yatra](https://sanzay83.github.io/yatra-compact/)

The garage now loads the selected map scale and small texture previews first. Street textures, building details and the full skyline sharpen as they arrive. Choose **Balanced** in Settings → Display & performance → Visual realism for a lighter drive. Choose **Cinematic** to enable the larger atlas, reflections and more detailed lighting.

Choose **Kathmandu Valley** in the garage for 620 stops on the mapped network, or **Open World** for 30 regional stops, including Lakeside and Chitwan. The two networks use separate previews, starts and GPS destinations. End your current shift from Home before changing maps. Your driver, vehicles and earnings stay with you.

People walk, pause, turn and react to approaching vehicles. Dogs, goats and cattle move along the roadside. Instanced character parts and moving traffic share geometry to keep busier streets affordable on phones. For a busier drive, select **Settings → More controls → Handling & world → Traffic → Busy**. Battery saver reduces the load on slower devices.

To update a cached copy, open the game online, let it finish updating and reopen the page. Look for 4.10.0 under the Yatra title.

[Older Android installer (4.5.0)](https://sanzay83.github.io/yatra-compact/download.html). The Android 4.10.0 package is distributed separately.

Choose Settings → Display & performance → Visual realism → Cinematic for the full WebGL 2 driving effects. Choose Dusk in Sound & weather for golden hour. Balanced reduces GPU load and Battery saver bypasses post-processing.

[Graphics and controls in 4.8.0](Yatra-4.8.0-web-guide.md)

## Rebuilding the browser game

After editing a game module or browser62.template, run `python3 pack62.py` with Node.js installed. Commit the new bundles under fast62 together with the updated index and PWA manifests. For a new release, also update the cache name in media-sw.js. The preview textures and shopfront atlas are included. Only rerun `CHROME=/path/to/chromium python3 bake62.py` before packing if the source artwork or facade generator changes. That optional step uses Python Playwright and a Devanagari font.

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


## 4.7.1 Quiet Driving Edition
See Yatra-4.7.1-web-guide.md for benchmark scope and exact changes. All 309 automated checks passed. Matrix sweep was about 76% faster in a controlled software-rendered browser benchmark; physical Android FPS and battery remain unverified.

### 4.7.1 audio hotfix
Background street, passing traffic, wind, rain and thunder sounds are muted. Both recorded and synthetic vehicle engines play at half their previous volume; brake/mechanical noises and player horn levels are reduced. Voice and radio paths are unchanged.
