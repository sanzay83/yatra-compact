# Yatra Compact Web

Browser edition based on Yatra Compact 3.2.0. Serve the repository root with a static web server. No build step is required.

    python3 -m http.server 8000 --directory .

Open http://localhost:8000 in a WebGL-enabled browser. Use HTTPS for motion controls on a phone. Turn the screen sideways. Use Fullscreen in the garage or the fullscreen icon in the driving toolbar. Press F to toggle fullscreen. Web · ? opens the control guide. Choose Explore to drive, or pick a shift.

Use WASD or arrow keys, C for the camera, R to reverse while stopped, Space to pause and Enter to board. Driver progress is stored per browser and origin. Use My Yatra → Save transfer and Import driver to move profiles. Android native FM and device music picking are unavailable on the web.

Keep the attribution files with the game. See MAP-LICENSE.txt, THREE-LICENSE.txt and NEPALI-VOICE.txt. This tree contains no Android signing material.

GitHub Pages target: https://sanzay83.github.io/yatra-compact/

GitHub Pages publishes from gh-pages, /(root). Keep relative asset paths intact.

Run the fullscreen state tests with `node --test tests/fullscreen.test.cjs`.
