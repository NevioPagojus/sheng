# Shēng 声 – Mandarin Phase 0

Offline trainer for tones, pinyin and your first words. Vanilla HTML/CSS/JS, no build step.

## Put it on your phone (GitHub Pages, free, ~5 min)

1. Create a new **public** repo on GitHub, e.g. `sheng`.
2. Upload everything in this folder: on the repo page, **Add file → Upload files**, drag in all files and folders, then commit.
3. Go to **Settings → Pages**. Under *Source*, pick **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After about a minute the app is live at `https://<your-username>.github.io/sheng/`.
5. Open that link on your phone:
   - **Android (Chrome):** ⋮ menu → **Add to home screen / Install app**
   - **iPhone (Safari):** Share → **Add to Home Screen**
6. Open it from the home-screen icon once while online and wait until the thin loading bar at the top disappears (audio, ~8 MB). After that, everything works offline.

The app has to be served over https (or localhost) so offline mode and the microphone work. Opening `index.html` directly as a file will not work.

To test locally: run `python3 -m http.server 8000` in this folder and open http://localhost:8000.

## Your save

- Progress saves automatically in the browser (`localStorage`), with one daily backup copy.
- **Settings → Export** downloads `sheng-backup-YYYY-MM-DD.json`. The app reminds you every 2 weeks.
- The save has a `schema` number. When a future update changes the save format, `MIGRATIONS` in `app.js` converts old saves automatically, so old exports stay importable.
- App updates never touch your progress: the service worker only caches code and audio.

## Releasing an update

1. Change the files.
2. Bump `SHELL` in `sw.js` (and `APP_VERSION` in `app.js`). Bump `AUDIO` only if the audio pack changed.
3. Upload the changed files to the repo. The app shows "Update available → Reload" the next time you open it.

## Adding content (Phase 1+)

All content lives in `content.js`: phases → chapters → lessons → blocks. Block types: `text`, `rule`, `grid`, `contour`, `words`, `speak`, `drill` (kinds: `tone`, `choose`, `dictate`, `mark`, `mc`, `sandhi`, `pattern`, `meaning`). **Never rename an existing id**, because saves reference them.

## Pacing rules (anti-rush)

- At most 1–3 new lessons per day (default 2). The day starts at 04:00.
- If reviews are due, you do a review session before any new lesson.
- Lessons need 80% to pass. Chapter tests need 85% and unlock the day *after* the chapter's last lesson.
- Spaced repetition: learned items come back after 1, 2, 4, 7, 15, 30 and 60 days. A wrong answer resets an item to 1 day.

## Credits

Audio: [audio-cmn](https://github.com/hugolpz/audio-cmn) by Hugo Lopez. Syllables recorded by Chen Wang, words by Yue Tan (Shtooka project), licensed CC BY-SA. Trimmed and loudness-normalized for this app.
