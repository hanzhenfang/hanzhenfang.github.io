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
- `showcase.js` and `showcase.css` provide the app details and media gallery. Just Todo loads its version and DMG size from the latest public GitHub release when details open. Download and checksum links also work if the API is unavailable. Keep the Just Shot version and disk image size in sync manually.
- `assets/tour/` contains app previews. Videos load on demand. Both Just Shot (59.6 seconds) and Just Todo (59.9 seconds) use a landscape film (`*-wide.mp4`, 1920 × 1080) and a portrait film (`*-mobile.mp4`, 1080 × 1920). The player chooses one when you press play. Resizing or rotating keeps playback in progress. Reopen the preview to select a new orientation. Both films have Mandarin audio, Chinese captions in the picture and selectable Chinese and English WebVTT tracks. The English site enables English subtitles by default.

### Deployment

GitHub Pages serves the root of the `main` branch at [hanzhenfang.github.io](https://hanzhenfang.github.io/).
