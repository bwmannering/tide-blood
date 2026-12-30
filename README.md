# Tide (Blood)

**A daily note-taking app.** Good for work, school and journaling.

This is [Tide](https://github.com/bwmannering/tide), written only in [Blood](https://github.com/anomalyco/blood). An experiment to see how fast a notes app can be. The Rust Tide is the one to rely on.

It uses the same Markdown files (`days/2026-12-29.md`, `pages/**/Name.md`), so both can open the same vault.

It is free. If it is good to you, you can [buy me a coffee](https://www.buymeacoffee.com/bwmannering).

## Pick your Tide

The same app, written twice. Both open the same folder of notes, so you can try one, then the other, and keep whichever you like.

| | [Tide](https://github.com/bwmannering/tide) | **Tide (Blood)** (you are here) |
|---|---|---|
| Written in | Rust, with a JavaScript text editor | Blood, all of it |
| Runs on | Windows and Linux | Windows |
| Pick it for | Every day. This is the steady one | Speed, and the fun of a brand new language |
| A letter on the screen | 10.8 ms | 6.1 ms |
| Only here | Open windows update each other at once | Blood Tide, a dark red theme |

## State

Everything the Rust one does for writing and finding notes is here: live Markdown with marks that hide, to-dos to check, links, #tags and @people, the `/` and `[[` menus, code blocks in color with a Copy button, a formatting bar, focus mode, photos, tabs, two notes side by side, extra windows, folders, bookmarks, drag and drop, renaming that fixes links, a trash folder, earlier versions, search, All notes, the calendar with its slide and year jump, the notes made on each day, the 2D and 3D map with physics and a time bar, vaults, export (Markdown, one file, web page, JSON), "Open in Tide" for files from anywhere, the cloud page, themes, accents, fonts, and a top bar that is part of the window.

The window sizes like the Rust one: at 760 points wide or less the sidebar is a drawer over the page and two notes are one above the other, at 700 high or less the whole sidebar scrolls, and 360 by 420 is the smallest.

Different from the Rust one:

- Two windows of the same notes see each other's changes through the saved files, within a few seconds, not at once.
- Cut-off card previews in All notes have no "…".
- There is a sixth theme, Blood Tide, which also changes the titles to Grenze. Deep is the default.
- The day an older note was made is worked out from its name, its earliest version and when its file last changed, as Blood cannot read when a file was made. The Rust one can. Both keep the answer in the vault's `made.txt`.
- It offers itself to Windows under its own name, "Open in Tide (Blood)", so both can be switched on.
- Italics are real ones. The Rust one slants its upright letters.
- Only Windows. Settings are in a file of their own, `blood-tide-settings.txt`.

## Speed

30 December 2026, same PC, a real 1180 by 800 window on a 360 Hz screen, both apps in turn. Times run from the press until Windows showed the change, seen by recording the window. Middle values of 2 to 16 tries. This was before code blocks went in.

| | Rust Tide | Tide (Blood) |
|---|---|---|
| Start until something is drawn | 581 ms | 431 ms |
| A letter on the screen | 10.8 ms | 6.1 ms |
| The slowest letter | 20.1 ms | 9.5 ms |
| Opening a note, first change | 17.3 ms | 6.4 ms |
| Settings, first change | 32.5 ms | 34 ms |
| Scrolling | 360 a second | 360 a second |
| Longest gap while scrolling | 38.9 ms | 13.9 ms |
| Longest gap while the sidebar slides | 5.6 ms | 11.1 ms |
| Memory, small vault | 118 MB | 111 MB |
| Doing nothing, of one core | 1.9 % | 0.0 % |
| The map moving, of one core | 155 % | 13 % |
| Program size | 11.4 MB | 4.5 MB, and fonts |

With 3,000 notes: a letter 10.9 and 7.1 ms, All notes 50.2 and 22.9 ms, search 19.1 and 13.4 ms, memory 172 and 128 MB.

## Build

Needs Blood 0.0.26 or later, LLVM and the Visual Studio build tools.

It is built among the Blood sources with `tools/ui.patch` applied (which graphics card, two frames in flight, the wheel, how fonts are read, sharp moving text, the cursor in text boxes, the window buttons, how the window opens, and a message loop of its own, so that the window keeps drawing while Windows holds it to resize or move). `BLOOD_SRC` says where they are.

    sh build.sh check
    sh build.sh test
    sh build.sh build "dist/Tide (Blood).exe"

The fonts are copied next to the program. Then `"Tide (Blood).exe" FOLDER`, where the folder holds vaults, or is one. Without a folder it uses `Blood Tide` in your home folder. `--open FOLDER FILE` opens one file with the look of that folder; `TIDE_KEYS=Software\SomeTestKey` keeps the switch in Settings away from the real registry entries. `--bench` after it types 400 letters and times them; `--look --headless-render FILE.png` draws a picture. Neither opens a window.

`vault.blood` is the files, `page.blood` the text being written, `marks.blood` what Markdown marks mean, `code.blood` the colors of code (the same rules as `editor/code.js` in the Rust app), `paper.blood` which words go on which row, `web.blood` the map, `offer.blood` the menus while writing, `export.blood` exporting, `system.blood` what Windows is asked, `app.blood` what happens on each press, `draw.blood`, `views.blood` and `sea.blood` what is drawn, `main.blood` the window.

`TIDE_LOOK` picks what `--look` draws: `map`, `settings`, `marks`, `beside`, `export` and so on. `TIDE_LOOK=map` with `--bench` times the map.

## License

MIT, see `LICENSE`.

Fonts: Literata, STIX Two, Source Serif, Plex Serif and Grenze, all under the SIL Open Font License (see `fonts`).

`tools/ui.patch` changes parts of Blood itself, which is Copyright (c) 2026 Anomaly under the MIT License.
