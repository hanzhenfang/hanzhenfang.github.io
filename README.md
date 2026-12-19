### FancyOS

[Visit FancyOS](https://hanzhenfang.github.io/) · [中文](https://hanzhenfang.github.io/?lang=zh)

A Mac-inspired desktop by Zhenfang Han (Fancy). Explore [Just Todo](https://hanzhenfang.github.io/#todo) and [Just Shot](https://hanzhenfang.github.io/#shot), try their interactive demos, or switch to night mode from the menu bar.

### Run locally

Serve the repository with `python3 -m http.server 49871 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:49871/). No build step is required.

### Site files

- `index.html` contains the desktop, Dock, and window controls.
- `i18n.js` defaults to English and remembers the visitor’s language choice. Add `?lang=zh` or `?lang=en` to share a language-specific view.
- `common.js` and `common.css` provide the demos, download links, and coffee dialog.
- `showcase.js` and `showcase.css` provide the app details and media gallery. Keep the version numbers and disk image sizes in sync with the app releases.
- `assets/tour/` contains app previews. The videos load on demand, with English or Chinese titles and the original app interfaces.

### Deployment

GitHub Pages serves the root of the `main` branch at [hanzhenfang.github.io](https://hanzhenfang.github.io/).
