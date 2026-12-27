### FancyOS

[Visit FancyOS](https://hanzhenfang.github.io/) · [中文](https://hanzhenfang.github.io/?lang=zh)

A Mac-inspired desktop by Zhenfang Han (Fancy). Explore [Just Todo](https://hanzhenfang.github.io/#todo), [Just Shot](https://hanzhenfang.github.io/#shot) and [Just Mark](https://hanzhenfang.github.io/#mark), try their interactive demos, or switch to night mode from the menu bar.

### Share an app

Open an app’s details and copy the address bar link. The fragment opens the same dialog on a fresh visit. For Chinese-language previews, use [Just Todo](https://hanzhenfang.github.io/?lang=zh#todo), [Just Shot](https://hanzhenfang.github.io/?lang=zh#shot) or [Just Mark](https://hanzhenfang.github.io/?lang=zh#mark). All three pages let visitors choose when to download the latest Mac installer.

### Run locally

Serve the repository with `python3 -m http.server 49871 --bind 127.0.0.1` and open [the local site](http://127.0.0.1:49871/). No build step is required.

### Site files

- `index.html` serves the desktop, profile, Dock and app list as static HTML. Each View button opens the corresponding app window with its demo and DMG link. With JavaScript disabled, the list offers direct downloads. The page includes the styles and language selector needed for the first paint. It defaults to English, remembers the visitor’s choice and accepts `?lang=zh` or `?lang=en`. The local preview layouts still use `i18n.js`.
- The homepage requests only the HTML, `assets/avatar.webp` and `assets/lake.svg` for the first screen. Seven small icons, including the favicon, use Base64 data URLs. After replacing an icon in `assets/`, run `node tools/inline-icons.mjs` to refresh its `data-icon` entries. Check them with `node tools/inline-icons.mjs --check`.
- Opening Coffee or an app loads `common.js` and `common.css`. Opening an app also loads the showcase files. Keep the homepage descriptions and fallback download URLs in sync with `common.js`, and update the resource query string in `index.html` when changing the deferred files.
- `showcase.js` and `showcase.css` provide the app details and media gallery. Opening an app’s details loads the version and DMG size from its latest stable public GitHub release. If the API is unavailable, each app shows the fallback version and size in `showcase.js`. Update that fallback at release time using the DMG size in decimal MB. Download and checksum links work independently of the API.
- `assets/tour/` contains app previews. Just Shot uses `recording-en.png` for the English recording preview and `recording.png` for Chinese. The gallery loads WebP thumbnails from `assets/tour/thumbs/` as cards scroll into view. Opening a screenshot loads its original PNG. After changing screenshots or covers, run `node tools/build-thumbnails.cjs` with Sharp installed (tested with 0.35.6), then commit the updated WebPs. Use `--check` to verify them. Both Just Shot (59.6 seconds) and Just Todo (59.9 seconds) use a landscape film (`*-wide.mp4`, 1920 × 1080) and a portrait film (`*-mobile.mp4`, 1080 × 1920). The player uses the screen orientation at the time you press play. Resizing or rotating keeps playback in progress. Reopen the preview to select a new orientation. Both films have Mandarin audio, Chinese captions in the picture and selectable Chinese and English WebVTT tracks. The English site enables English subtitles by default.

The Just Mark sample is an interactive chart. Focus the chart and try A (pencil), S (rectangle), F (spotlight), T (text) and D (highlighter). Press X to clear and Z to undo. Switch to Audience to preview the same annotations without the controls or text draft. Its gallery uses local example images. Opening it does not preload a video.

### Video buffering

After two seconds on the visible homepage, idle time is used to fetch the first 500,000 bytes of each film for the current orientation. Hovering over Just Todo or Just Shot for 400 ms or opening it raises that film’s target to 1,500,000 bytes. An ordinary visit therefore uses up to 1 MB of video data before interaction, and up to 2 MB after choosing one app. Opening a shared app link directly warms only the selected app. Data Saver and reported 3G or slower connections skip speculative requests.

The page keeps one prefix per film in Cache Storage and reuses it for ten minutes. The first deliberate interaction with either video app registers `film-worker.js`. It only handles the four video URLs marked `?preview`. It supplies cached bytes to the native player and streams the remainder with HTTP Range requests. Clicking Play can interrupt an unfinished preload. Playback falls back to the original MP4 if buffering is unavailable.

### Check the first load

- In a fresh browser profile, load `/` or `/?lang=zh`. Expect three initial requests. Click View on each app and check that its window opens without a download. Hover over the Dock icons on the profile and in all three app windows to check their names. With JavaScript disabled, check the three direct download links on the English profile.
- Use HTTPS or localhost with a server supporting byte ranges to check buffering. The simple Python server above is sufficient for checking layout, but may ignore ranges.
- On a fast connection, expect two `206` responses for `bytes=0-499999` while idle. After hovering over Just Todo or Just Shot, only its video should request `bytes=500000-1499999`. Wait for that response before starting playback. The worker’s upstream request should start at byte 1500000. A player request served by the worker does not represent a second network download.
- Check `/?lang=zh#shot` and `/#todo` in fresh tabs. Verify play, seek, subtitles, switching between previews, and opening screenshots at full resolution.
- Open `/?lang=zh#mark` and `/#mark`. Check the details, filters, cross-links, installer and keyboard navigation. Close details and switch between the two chart views.

### Deployment

GitHub Pages serves the root of the `main` branch at [hanzhenfang.github.io](https://hanzhenfang.github.io/).
