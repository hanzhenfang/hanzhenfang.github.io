### FancyOS

[Visit FancyOS](https://hanzhenfang.github.io/) · [中文](https://hanzhenfang.github.io/?lang=zh)

A Mac-inspired desktop by Zhenfang Han (Fancy). Explore [Just Todo](https://hanzhenfang.github.io/#todo) and [Just Shot](https://hanzhenfang.github.io/#shot), try their interactive demos, or switch to night mode from the menu bar.

### Share an app

Open an app’s details and copy the address bar link. The fragment opens the same dialog on a fresh visit. For Chinese-language videos, use [Just Todo](https://hanzhenfang.github.io/?lang=zh#todo) or [Just Shot](https://hanzhenfang.github.io/?lang=zh#shot). Both pages let visitors choose when to download the latest Mac installer.

### Run locally

Serve the repository with `python3 -m http.server 49871 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:49871/). No build step is required.

### Site files

- `index.html` contains the desktop, Dock, and window controls.
- `i18n.js` defaults to English and remembers the visitor’s language choice. Add `?lang=zh` or `?lang=en` to share a language-specific view.
- `common.js` and `common.css` provide the demos, download links, and coffee dialog.
- `showcase.js` and `showcase.css` provide the app details and media gallery. Opening an app’s details loads the version and DMG size from its latest stable public GitHub release. If the API is unavailable, Just Todo links to its latest release and Just Shot shows the fallback version and size in `showcase.js`. Update that fallback at release time using the DMG size in decimal MB. Download and checksum links work independently of the API.
- `assets/tour/` contains app previews. Just Shot uses `recording-en.png` for the English recording preview and `recording.png` for Chinese. Videos load on demand. Both Just Shot (59.6 seconds) and Just Todo (59.9 seconds) use a landscape film (`*-wide.mp4`, 1920 × 1080) and a portrait film (`*-mobile.mp4`, 1080 × 1920). The player chooses one when you press play. Resizing or rotating keeps playback in progress. Reopen the preview to select a new orientation. Both films have Mandarin audio, Chinese captions in the picture and selectable Chinese and English WebVTT tracks. The English site enables English subtitles by default.

### Deployment

GitHub Pages serves the root of the `main` branch at [hanzhenfang.github.io](https://hanzhenfang.github.io/).
