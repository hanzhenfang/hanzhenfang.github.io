### FancyOS

[Visit FancyOS](https://hanzhenfang.github.io/) · [中文](https://hanzhenfang.github.io/?lang=zh)

A Mac-inspired desktop by Zhenfang Han (Fancy). Explore [Just Todo](https://hanzhenfang.github.io/#todo) and [Just Shot](https://hanzhenfang.github.io/#shot), try their interactive demos, or switch to night mode from the menu bar.

### Share an app

Open an app’s details and copy the address bar link. The fragment opens the same dialog on a fresh visit. For Chinese-language videos, use [Just Todo](https://hanzhenfang.github.io/?lang=zh#todo) or [Just Shot](https://hanzhenfang.github.io/?lang=zh#shot). Both pages let visitors choose when to download the latest Mac installer.

### Run locally

Serve the repository with `python3 -m http.server 49871 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:49871/). No build step is required.

### Site files

- `index.html` serves the desktop, profile, Dock and both DMG links as static HTML. The page includes the styles and language selector needed for the first paint. It defaults to English, remembers the visitor’s choice and accepts `?lang=zh` or `?lang=en`. The local preview layouts still use `i18n.js`.
- The homepage requests only the HTML, `assets/avatar.webp` and `assets/lake.svg` for the first screen. Six small icons, including the favicon, use Base64 data URLs. After replacing an icon in `assets/`, run `node tools/inline-icons.mjs` to refresh its `data-icon` entries. Check them with `node tools/inline-icons.mjs --check`.
- Opening Coffee or an app loads `common.js` and `common.css`. Opening an app also loads the showcase files. Keep the homepage descriptions and download URLs in sync with `common.js`, and update the resource query string in `index.html` when changing the deferred files.
- `showcase.js` and `showcase.css` provide the app details and media gallery. Opening an app’s details loads the version and DMG size from its latest stable public GitHub release. If the API is unavailable, Just Todo links to its latest release and Just Shot shows the fallback version and size in `showcase.js`. Update that fallback at release time using the DMG size in decimal MB. Download and checksum links work independently of the API.
- `assets/tour/` contains app previews. Just Shot uses `recording-en.png` for the English recording preview and `recording.png` for Chinese. The gallery loads screenshots as they scroll into view. Both Just Shot (59.6 seconds) and Just Todo (59.9 seconds) use a landscape film (`*-wide.mp4`, 1920 × 1080) and a portrait film (`*-mobile.mp4`, 1080 × 1920). The player uses the screen orientation at the time you press play. Resizing or rotating keeps playback in progress. Reopen the preview to select a new orientation. Both films have Mandarin audio, Chinese captions in the picture and selectable Chinese and English WebVTT tracks. The English site enables English subtitles by default.

### Video buffering

After the homepage has loaded and remained visible for two seconds, the browser can buffer both previews when idle. Only the current orientation is requested, up to 37 MB in landscape or 38.1 MB in portrait if the browser fetches both complete files. Data Saver and reported 3G or slower connections skip this step. Clicking play reuses the buffered video when possible. A direct app link, a failed preload or a change of orientation can start playback on demand.

### Check the first load

With the browser cache disabled, reload `/` and `/?lang=zh`. The desktop should appear without external JavaScript, CSS, release API calls, or gallery requests. With JavaScript disabled, the profile and both installer links should still be available in English. With JavaScript enabled, open `/?lang=zh#shot` and `/#todo` directly to verify that each link opens the correct details.

### Deployment

GitHub Pages serves the root of the `main` branch at [hanzhenfang.github.io](https://hanzhenfang.github.io/).
