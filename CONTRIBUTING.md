# Working on Tide (Blood)

## Reporting a bug

Open an [issue](https://github.com/bwmannering/tide-blood/issues) with what you did, what happened, and your version of Windows. Please leave private notes out of screenshots.

## Build and test

The [README](README.md#install) has how to set it up. `BLOOD_SRC` says where the Blood sources are.

    sh build.sh check
    sh build.sh test
    sh build.sh build "dist/Tide (Blood).exe"

It is built among the Blood sources because `tools/ui.patch` changes Blood's `ui` library: which graphics card is used, two frames in flight, a wheel that glides, how fonts are read, sharp moving text, the cursor in text boxes, the window buttons, the icon on shortcuts, how the window opens, and drawing while the window is being resized.

## Where things are

| | |
|---|---|
| `vault.blood` | The files |
| `page.blood`, `marks.blood` | The text being written, and what Markdown marks mean |
| `paper.blood` | Which words go on which row |
| `code.blood` | Colors of code |
| `web.blood` | The map |
| `offer.blood` | The menus while writing |
| `export.blood` | Exporting |
| `system.blood` | What Windows is asked |
| `app.blood` | What happens on each press |
| `draw.blood`, `views.blood`, `sea.blood` | What is drawn |
| `main.blood` | The window |

## Different from the Rust one

- Two windows of the same notes see each other's changes within a few seconds, not at once.
- When an older note was made is worked out from its name, its earliest version and when its file last changed. Blood cannot read when a file was made.
- Settings are in a file of their own, `blood-tide-settings.txt`, and it offers itself to Windows as "Open in Tide (Blood)", so both apps can be used side by side.
- Italics are real ones. The Rust one slants its upright letters.

## Switches

- `"Tide (Blood).exe" FOLDER` uses that folder. Without one it is `Blood Tide` in the home folder.
- `--open FOLDER FILE` opens one file with the look of that folder.
- `FOLDER --bench` types 400 letters and times them. `FOLDER --look --headless-render FILE.png` draws a picture, and `TIDE_LOOK` picks of what: `map`, `settings`, `beside`, `export` or the name of a note. Neither opens a window.
- `TIDE_KEYS=Software\SomeTestKey` keeps "Open in Tide" away from the real registry entries.
