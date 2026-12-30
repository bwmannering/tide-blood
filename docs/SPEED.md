# Speed

30 December 2026, same PC, a real 1180 by 800 window on a 360 Hz screen, both apps in turn. The Rust one draws in a web view, this one draws on the graphics card itself, so this compares two apps and not two languages. Times run from the press until Windows showed the change, seen by recording the window. Middle values of 2 to 16 tries. This was before code blocks went in.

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
