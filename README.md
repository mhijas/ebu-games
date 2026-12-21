# 🌍 Ebu's Language Land

Language games for elementary kids. Plain HTML/CSS/JS, no build step, no server database.
Stars are saved in the browser on each device (localStorage).

Flow: pick a player → pick a language → pick a game.

## Games
| Game | What the kid does |
|---|---|
| 🔤 Missing Letter | Fills a gap in the alphabet (A B _ D) or in a word (ch_t) |
| 🔁 Translate | English → language or language → English, by topic |
| 📝 Fill the Sentence | Picks the missing word in a sentence |
| ✈️ Jet Fighter | Flies a jet and shoots the falling word that matches |

Words are spoken aloud with the browser's voice for that language.

## Languages
| Code | Language | File |
|---|---|---|
| fr | 🇫🇷 French | `js/languages/fr.js` |
| ar | 🇸🇦 Arabic | `js/languages/ar.js` |
| en | 🇬🇧 English (Grade 1 reading and grammar) | `js/languages/en.js` + `js/english-games.js` |

English has its own games: Story Time, Grammar Quiz, Spot the Word, Word Sort, Has/Have/Is/Are, Fix the Sentence and Word Jet.

### Add a language
1. Copy `js/languages/fr.js` to a new file, for example `js/languages/es.js`.
2. Translate each `word` (keep `en` and `emoji`). Rewrite the sentences.
3. Change `ALPHABET`, `LETTERS`, `ARTICLES` and `PRAISE` for that language.
4. Add one line in `js/languages/index.js`:
   ```js
   es: { name: "Español", label: "Spanish", flag: "🇪🇸", voice: "es-ES", load: () => import("./es.js") },
   ```

## Players and stars
- Pick a player or type a new nickname. No password.
- Stars are kept per player and per language, in this browser on this device.
- The 🏆 Scores page ranks the players on this device for the chosen language.
- Clearing the browser's site data deletes the stars.

## Try it on your PC
ES modules need a web server (double-clicking `index.html` will not work):

```
npx http-server -a 127.0.0.1 -p 8000
```
Open http://127.0.0.1:8000.

## Host on GitHub Pages
**Settings → Pages → Deploy from branch → main / (root)**.
Game link: `https://<you>.github.io/ebu-games/`.
