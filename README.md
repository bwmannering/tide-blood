<img src="docs/logo.svg" alt="" width="96">

# Tide (Blood)

**A daily note-taking app.** Good for work, school, journaling and code.

![Today's page in the Blood Tide theme](docs/today.png)

This is [Tide](https://github.com/bwmannering/tide) written again, only in [Blood](https://github.com/anomalyco/blood), a language that came out in December 2026. It started as a test of how fast a notes app can be. A letter is on the screen 6 ms after you press the key.

[Install](#install) · [For developers](#for-developers) · [Speed](#speed) · [Tide in Rust](https://github.com/bwmannering/tide)

<a href="https://www.buymeacoffee.com/bwmannering"><img src="docs/coffee.svg" alt="Buy me a coffee" height="44"></a>

## Pick your Tide

The same app, written twice. Both open the same folder of notes, so you can try both and keep the one you like.

| | [Tide](https://github.com/bwmannering/tide) | **Tide (Blood)** (you are here) |
|---|---|---|
| Made with | Rust, with a JavaScript text editor | Blood, all of it |
| Runs on | Windows and Linux | Windows |
| Pick it for | Every day. This is the steady one | Speed, and a brand new language |
| Download | [Yes](https://github.com/bwmannering/tide/releases/latest) | Not yet, build it yourself |

## Install

There is no download yet: the app is not signed, and Windows Defender has flagged a build of it, which looks like a false alarm. All the code is here to read. For something ready to run, get [the Rust one](https://github.com/bwmannering/tide#install).

To build it you need Windows (tested on 11), [Git](https://git-scm.com), [Blood 0.0.26](https://github.com/anomalyco/blood/releases/tag/v0.0.26), LLVM and the Visual Studio build tools. In Git Bash:

    git clone https://github.com/bwmannering/tide-blood
    git clone -c core.autocrlf=false --depth 1 -b v0.0.26 https://github.com/anomalyco/blood blood-src
    cd blood-src && git apply ../tide-blood/tools/ui.patch && cd ../tide-blood
    BLOOD_SRC=../blood-src sh build.sh build "dist/Tide (Blood).exe"

Then open `dist/Tide (Blood).exe`. Your notes are kept in `Blood Tide` in your home folder.

## Features

- A page for every day, a calendar, and notes that link to each other
- Bold, lists, to-dos, photos, and code blocks with colors
- Tabs, two notes side by side, folders and bookmarks
- A 2D and 3D map of your notes
- Earlier versions, a trash folder, and export to Markdown, web page or JSON
- Six color themes, one of them Blood Tide, five typefaces, and an icon that matches the theme

![The brain map](docs/map.png)

## For developers

![A note with Python code in color](docs/code.png)

- **Code blocks** with colors for over 20 languages and a Copy button. Type three backticks and a language, or use the `/` menu.
- **Plain Markdown files** in normal folders, so your notes work with Git, grep and your editor.
- **Keyboard first.** `Ctrl+K` to search, `Ctrl+N` for a note, `Ctrl+Tab` between tabs.
- **Yours to change.** MIT licensed, and a whole desktop app in Blood to read through. [Where things are](CONTRIBUTING.md).

## Speed

| | Tide (Rust) | Tide (Blood) |
|---|---|---|
| A letter on the screen | 10.8 ms | **6.1 ms** |
| Opening a note | 17.3 ms | **6.4 ms** |
| Starting | 581 ms | **431 ms** |
| The map moving, of one core | 155 % | **13 %** |
| Longest gap while the sidebar slides | **5.6 ms** | 11.1 ms |

This is not Rust against Blood. The Rust one draws in a web view, this one draws on the graphics card itself. [All the numbers, and how they were measured](docs/SPEED.md).

## Questions

**Is it safe for real notes?** It keeps earlier versions and is tested, but Blood itself is very new. Keep a backup, or use the Rust one.

**Does it send anything anywhere?** No.

**Was AI used?** Yes. The code was written with Claude, and directed and tested by a person.

## Contributing

Bug reports and ideas are welcome in [Issues](https://github.com/bwmannering/tide-blood/issues). [CONTRIBUTING.md](CONTRIBUTING.md) has where things are and how it differs from the Rust one.

## License

[MIT](LICENSE). The fonts are under the SIL Open Font License (see `fonts/`). `tools/ui.patch` changes parts of Blood itself, Copyright (c) 2026 Anomaly, also MIT.
