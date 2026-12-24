# Yatra 4.7.0 — Smooth Driving Edition

Play: https://sanzay83.github.io/yatra-compact/

## What's new
- **Warm map streaming:** reuses up to four recently retired scenery tiles on higher settings or two on lower non-battery settings. The estimated geometry/texture budget is limited to 12 MiB; cache is disabled on battery, maximum-performance and adaptive pressure. Detached tiles are absent from scene, collision and light indexes. World/forced resets evict them. This reduces rebuilding when returning to recently visited tiles; first-time cold tile generation is still synchronous.
- **Original vehicle trim:** small detailed geometry batches on compatible selected procedural coaches, trucks and vans; existing imported body shapes are not altered. Distinct instanced coach, truck, electric and other cabin control panels follow the right-hand-drive layout. The earlier microbus console remains. Extra cabin geometry is hidden in low and battery modes. These are hand-authored procedural models, not complete photorealistic replicas.
- **Traffic:** junctions check the full emerging vehicle length and gap, including traffic still completing a turn. Moving leaders can open a predicted gap on approach, but the final transition requires actual clearance. Prior short-edge exception and red-light, motorcycle and merge logic remain.
- **Frame diagnostics:** Settings → Graphics & traffic → Detailed frame diagnostics. Live rolling rendered FPS, p95/p99 frame interval, work-time p95, frames over 50 ms, draw calls, geometries/textures, JS heap where available, live and warm tile counts, estimated warm memory, reuse and render width. Frame intervals are measured from actual delivered animation-frame timestamps. Work time is wall-clock time spent processing/render-submitting a frame, not GPU time. Geometry/texture counts and warm estimate are not GPU memory consumption. Diagnostics are optional and reset when paused/hidden. No analytics are uploaded.
- All existing vehicle selections, routes, four speech options (synthetic neural voices where previously supplied), rental/ownership, controls, saves and prior web FM are retained. No new voices or music are implied.

## Recommended phone settings
Open Graphics & traffic and select Maximum performance · 30 FPS for minimum render cost. Enable detailed diagnostics only while investigating; 30 FPS is a target, not a guaranteed phone result. Balanced/Ultra can use warm tiles; battery and maximum-performance discard them to conserve memory. For a browser app, open in Chrome, rotate landscape, use Fullscreen or install via the browser menu.

## Android
The browser/source update is 4.7.0. The existing signed Android 4.5.0 APK remains available; the original signing key is not available, so no incompatible APK is substituted. Keep the existing app. Export your driver profile through Settings → Save transfer → Export driver; import the backup into the browser via Settings → Save transfer → Import backup. Confirm your cash, vehicles and active shift before depending on the migrated profile. Export a backup of any existing browser profile first; transfer is not live synchronization.

## Verification
312 automated regression checks (including junction clearance, warm-cache limits and cabin design). Browser checks verify a real city tile can detach/rejoin without stale colliders, paid Banepa touch throttle/brake, actual rendered-frame timing and pause behavior. Cloud Chromium uses software rendering, so it is not a representative Android FPS measurement. No physical handset benchmark. The update changes nine shell assets (about 127 KiB of asset content), excluding cache metadata; the original media bundles are unchanged.
