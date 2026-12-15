# 🇫🇷 Petit Français

A French learning game for elementary kids. Plain HTML/CSS/JS, no build step, no server database.
Stars are saved in the browser on each device (localStorage).

## Games
| Game | What the kid does |
|---|---|
| 🔤 Missing Letter | Fills a gap in the alphabet (A B _ D) or in a word (ch_t) |
| 🔁 Translate | English → French or French → English, by topic |
| 📝 Fill the Sentence | Picks the missing word in a French sentence |
| ✈️ Jet Fighter | Flies a jet and shoots the falling word that matches |

Topics: colors, clothes, transport, animals, food, numbers, basic words.
French words are spoken aloud (browser voice). Edit `js/data.js` to add words.

## Players and stars
- Pick a player or type a new nickname. No password.
- Each player's stars are kept in this browser on this device.
- The 🏆 Scores page ranks the players on this device.
- Clearing the browser's site data deletes the stars.

## Try it on your PC
ES modules need a web server (double-clicking `index.html` will not work):

```
cd french-game
npx http-server -a 127.0.0.1 -p 8000
```
Open http://127.0.0.1:8000.

## Host on GitHub Pages
Upload the files to a public repo, then **Settings → Pages → Deploy from branch → main / (root)**.
Your game: `https://<you>.github.io/<repo>/`.
