# Wayback Filter

Reskin any web page like it's 1998 on GeoCities, live, in your browser. No server, no AI, no dependencies.

It comes as a **Chrome extension** (one toolbar button, works everywhere) and as a **bookmarklet**. Both run the same script, `src/wayback.js`.

Press the button and the page you're on gets:

- a period theme (Deep Space, Parchment, Hot Pink Argyle, Matrix Green, Sky and Clouds, Disco Checker) with a tiled background
- Comic Sans, classic link colors, rainbow dividers, outset-bordered pictures
- modern flex/grid layouts flattened into plain stacked blocks, cards and shadows stripped
- a scrolling marquee, "Under Construction" blinker, visitor counter, 88x31 badges, webring footer
- sparkle cursor trail, an "ENTER" splash screen, and optional chiptune "MIDI" music (WebAudio)

Press it again to restore the page exactly as it was.

## Chrome extension

The extension lives in `extension/`; `dist/wayback-filter-extension.zip` is the same folder zipped.

1. Open `chrome://extensions` and switch on **Developer mode**.
2. Click **Load unpacked** and choose the `extension` folder (or the unzipped download).
3. Pin **Wayback Filter**, open any site, and click the rainbow **W** (or press `Alt+Shift+G`).

Right-click the button and choose **Options** to pick a theme, turn the splash screen, music and sparkles on or off, and switch on **live Wayback mode**, which geocitifies every page as you browse.

How it works:

- A click grants the extension access to that one tab (`activeTab`), and the background worker injects `wayback.js`. It asks for nothing else up front.
- Live Wayback mode needs access to every site, so Chrome asks for that permission when you switch it on, and the extension hands it back when you switch it off.
- The script runs in the extension's own isolated world, so a site's Content Security Policy does not block it. This is what the bookmarklet cannot do.
- Chrome's own pages (`chrome://`, the Web Store) cannot be reskinned; the button shows `n/a` there.

## Bookmarklet

Open `index.html`, drag the **Geocitify!** button to your bookmarks bar, then click it on any site. `demo.html` is a deliberately modern sample site to try it on. Sites with a strict Content Security Policy (GitHub, some banks) block bookmarklets; use the extension there.

## Build and test

```
npm install                # only needed for terser (minifier)
node build.js              # dist/, index.html, and extension/wayback.js from src/wayback.js
pip install playwright     # then: playwright install chromium
python3 tools/test/run.py "$PWD" /tmp/shots
```

The test loads the extension into Chromium and checks the toggle, the options, live Wayback mode, and three versions of the demo page, two of them behind a strict Content Security Policy. Its copy of the manifest holds site permission up front, because a script cannot perform the toolbar click that grants `activeTab`.

## Known limits

- Tested on the bundled demo page, not yet across real sites. Heavily scripted pages may need per-site fixes.
- Flattening is blunt: fixed headers, cookie banners and pop-up menus all end up in the page flow.

## Ideas

- More themes (Windows 95 teal, Under the Sea, Vaporwave) and 90s fonts
- Era slider: 1996 (grey background, Times) to 2004 (dark with glow text)
- Image dithering to a 256-color palette
- Chrome Web Store listing
