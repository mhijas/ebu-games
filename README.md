# 🇫🇷 Petit Français

A French learning game for elementary kids. Plain HTML/CSS/JS, no build step.
Hosted on GitHub Pages. Sign-in and stars saved in Firebase.

## Games
| Game | What the kid does |
|---|---|
| 🔤 Missing Letter | Fills a gap in the alphabet (A B _ D) or in a word (ch_t) |
| 🔁 Translate | English → French or French → English, by topic |
| 📝 Fill the Sentence | Picks the missing word in a French sentence |
| ✈️ Jet Fighter | Flies a jet and shoots the falling word that matches |

Topics: colors, clothes, transport, animals, food, numbers, basic words.
French words are spoken aloud (browser voice). Edit `js/data.js` to add words.

## 1. Try it on your PC
ES modules need a web server (double-clicking `index.html` will not work):

```
cd french-game
python -m http.server 8000 --bind 127.0.0.1
```
Open http://127.0.0.1:8000. Without Firebase it runs in offline mode.

## 2. Set up Firebase (free Spark plan)
1. Go to https://console.firebase.google.com → **Add project**.
2. **Build → Authentication → Get started** → enable **Email/Password** and **Google**.
3. **Build → Firestore Database → Create database** (production mode).
4. **Firestore → Rules**: paste `firestore.rules` → **Publish**.
5. **Project settings → Your apps → Web (</>)** → register app → copy the config.
6. Paste it into `js/firebase-config.js`.
7. **Authentication → Settings → Authorized domains** → add `<your-github-user>.github.io`.

## 3. Host on GitHub Pages
```
git init
git add .
git commit -m "Petit Français game"
git branch -M main
git remote add origin https://github.com/<you>/petit-francais.git
git push -u origin main
```
Then on GitHub: **Settings → Pages → Deploy from branch → main / (root)**.
Your game: `https://<you>.github.io/petit-francais/`.

## Data stored
`users/{uid}`: `name`, `totalPoints`, `games.{letters|translate|sentences|jet}`.
The leaderboard shows nickname and stars only.

## Note on kids' privacy
Use a parent's email for sign-in and a nickname, not the child's real name.
