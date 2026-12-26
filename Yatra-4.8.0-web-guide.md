# Yatra 4.8.0 · Cinematic driving

Play at https://sanzay83.github.io/yatra-compact/. If you still see 4.7.1 on the home screen, close other Yatra tabs and refresh. Keep your browser storage to retain your driver.

## Try golden hour

Open Settings → Display & performance → Visual realism → Cinematic. Under Settings → Sound & weather, select Dusk for a low western sun, or Cycle for changing light. Timetabled trips follow their own clock.

* Procedural detail, normal maps and roughness vary across asphalt, gravel, grass, masonry, plaster and painted vehicles. Rain softens the asphalt grain and increases reflected light.
* Low sunlight warms the horizon. Filtered shadows follow the vehicle. Ambient occlusion shades contact areas. A thin-leaf subsurface scattering model lets sunlight shine through foliage.
* Cinematic traces nearby reflections on rivers and wet roads using the visible scene. Mountain and sky reflections fill in off-screen areas. Volumetric fog samples the air between the camera and the scenery, including shade from the sun shadow map.
* Bloom softens intense highlights. Motion blur follows camera movement at speed and skips stationary shots, camera cuts and photo mode. Both have controls in Visual realism. ACES filmic tone mapping handles the final brightness and colour.

## Performance

The full driving effects use WebGL 2. The renderer uses high dynamic range buffers when supported. Balanced reduces sampling and uses environment reflections. Adaptive mode sheds costly passes when rendering slows. Battery saver and Maximum performance bypass the new post-processing. The HUD, garage and mirrors use separate rendering paths.

This release covers the browser game and source. The signed Android download is 4.5.0. The Android project in the source archive requires a separate signing key to build.
