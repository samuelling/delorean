# Wayback Filter

Put an era dial on any web page and turn it. The page keeps its own words, links and pictures; everything else changes decade. It runs live in your browser with no server, no AI and no dependencies.

It comes as a **Chrome extension** (one toolbar button, works everywhere) and as a **bookmarklet**. Both run the same script.

| Stop | Era | What you get |
|---|---|---|
| 1985 | Dial-up BBS | 80 columns, 16 colors, a lettered main menu, a modem handshake, pictures as 8-color dithers |
| 1993 | The first web pages | Grey background, Times, blue links, no tables, full-width text |
| 1996 | Early commercial web | Narrow fixed page, section buttons down the left, a "widen your window" ruler |
| 1999 | GeoCities home page | Tiled backgrounds, Comic Sans, flames, a spinning @, a guestbook, a webring, MIDI-style music |
| 2002 | Dot-com portal | Tabs, boxed modules, 11 px Arial, a banner ad, a poll |
| 2006 | Social profile page | Stars, hot pink, a Top 8, a profile song, friends' comments |
| 2009 | Web 2.0 | Gloss, rounded corners, a BETA badge, a tag cloud |
| 2014 | Flat design | One color, thin type, a hero band, a hamburger menu |
| NOW | The present | The page as shipped |
| 2030 | The answer page | A guess: you ask the page, and it briefs you from its own headings |
| 2040 | The agent web | A guess: software read the page for you, and you get the receipt |

The stops from 1996 on were tuned against a study of one long-lived site: [nytimes.com from 1996 to 2026](docs/nytimes-study.md). The two future stops are extrapolations of the trend that study ends on, and are built by rule from the page's own headings, links and buttons.

## Using it

Press the toolbar button (or `Alt+Shift+G`). A small dial appears at the bottom of the page:

- **◀ ▶**, or the `[` and `]` keys: one era earlier or later. The dots jump straight to an era.
- **♪**: play or stop that era's music. Nothing plays until you ask.
- **Real 1999 ↗**: opens the Internet Archive's actual capture of this page for that year.
- **Never here**: exempt this site from live mode (extension only).
- **✕**: back to the present. Pressing the toolbar button again does the same.

The page is restored exactly as it was.

## Chrome extension

The extension lives in `extension/`; `dist/wayback-filter-extension.zip` is the same folder zipped.

1. Open `chrome://extensions` and switch on **Developer mode**.
2. Click **Load unpacked** and choose the `extension` folder (or the unzipped download).
3. Pin **Wayback Filter**, open any site, and click the rainbow **W**.

Right-click the button and choose **Options** for the starting era, the 1999 theme, the extras, and **live Wayback mode**, which applies the filter to every page as you browse.

- A click grants the extension access to that one tab (`activeTab`). It asks for nothing else up front.
- Live mode needs access to every site, so Chrome asks when you switch it on, and the extension hands the permission back when you switch it off.
- Live mode skips sign-in pages (any page with a password field) and the sites on the exceptions list, which starts with mail, calendar, documents and claude.ai.
- In live mode the page is held blank until the filter is on, so the modern version never flashes up. If anything goes wrong it is shown after four seconds regardless.
- The visitor counter and the guestbook are real but local: they are stored on your computer, per site.
- Chrome's own pages (`chrome://`, the Web Store) cannot be changed; the button shows `n/a` there.

## Bookmarklet

Open `index.html`, drag the **Wayback Filter** button to your bookmarks bar, then click it on any site. Sites with a strict Content Security Policy (GitHub, some banks) block bookmarklets; use the extension there.

## How it works

`src/` holds the script in numbered parts, which `build.js` joins into one file.

1. **Read the page first** (`00-core.js`). Before any restyling, note what the page is hiding (closed menus, dialogs, off-screen drawers), which elements use flex or grid, which images are real pictures, and what its navigation, headings and buttons are. Overlays pinned to the window, empty ad slots and icon-only buttons are set aside.
2. **Strip and flatten** (`30-engine.js`). One shared stylesheet removes modern styling and stacks the layout. The styles sit in cascade layers and are all `!important`, which makes them beat the page's own CSS, including its `!important` utility classes, whatever their specificity.
3. **Dress for the era** (`50-`, `51-`, `52-eras-*.js`). Each era is a block of CSS plus a function that builds its furniture (masthead, sidebar, footer) from the page's own navigation.
4. **Keep up** (`90-main.js`). When the page adds content later, the new parts are read with the page's own layout briefly back in force.

The animated pixel art (`10-sprites.js`) is drawn on small canvases, and the music and modem sounds (`20-audio.js`) are synthesized, so there are no image or sound files to load. Pictures get their 216-color look from an SVG dithering filter.

## Build and test

```
npm install                       # only needed for terser (minifier)
node build.js                     # wayback.js, dist/, index.html, extension/wayback.js
pip install playwright pillow     # then: playwright install chromium
python3 tools/test/run.py "$PWD" /tmp/shots                       # the extension, end to end
python3 tools/test/eras.py "$PWD" /tmp/shots "$PWD/tools/test/news.html"   # a screenshot of every era
```

`tools/test/news.html` is a stand-in for a modern news front page, built from the things that trip a restyler. The end-to-end test loads the extension into Chromium; its copy of the manifest holds site permission up front, because a script cannot perform the toolbar click that grants `activeTab`.

## Known limits

- Self-contained widgets (shadow DOM) keep their modern look.
- Flattening is blunt. Carousels become lists, and page-level app interfaces (mail, maps, editors) are not worth trying.
- The dithering filter costs some scrolling speed on pages with many large pictures.

## Ideas

- A Safari build (the same extension wrapped with Apple's converter) and a Chrome Web Store listing
- A page with its own address bar that shows any site through the dial, for phones
- More stops: 1989 Gopher, 2018 dark-mode app
