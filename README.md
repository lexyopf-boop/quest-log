# Quest log

A habit tracker game. Finish a habit, take a photo as proof, and earn points. Level up, keep streaks, spend points in the shop, and team up with friends in groups.

It's an installable web app (PWA). It works offline, and once it's online you can add it to your phone's home screen.

## Setup (about 15 minutes, free)

### 1. Create a Firebase project
1. Go to https://console.firebase.google.com and click **Create a project**. Google Analytics isn't needed.
2. **Build > Authentication > Get started**, then enable **Email/Password** and **Google**.
3. **Build > Firestore Database > Create database**. Pick a location near you and start in **production mode**.
4. In Firestore, open the **Rules** tab, replace everything with the contents of [`firestore.rules`](firestore.rules), and click **Publish**.
5. **Project settings** (gear icon) > **Your apps** > the web icon `</>`. Register an app (no hosting needed) and copy the `firebaseConfig` values.
6. Paste them into [`docs/firebase-config.js`](docs/firebase-config.js):
   ```js
   window.FIREBASE_CONFIG = { apiKey: "...", authDomain: "...", projectId: "...", appId: "..." };
   ```
   These values are meant to be public. The security rules protect the data.

### 2. Put it online with GitHub Pages
1. Push this repo to GitHub.
2. Repo **Settings > Pages**: set Source to **Deploy from a branch**, Branch `main`, folder **`/docs`**, then Save.
3. After a minute your app is at `https://<your-username>.github.io/<repo-name>/`.
4. Back in Firebase: **Authentication > Settings > Authorized domains > Add domain** `<your-username>.github.io`. Without this step, Google sign-in won't work.

### 3. Install on your phone
- **Android (Chrome):** open the link, then tap **Install app** (or ⋮ > *Add to Home screen*).
- **iPhone (Safari):** open the link, then tap **Share > Add to Home Screen**.

## Features
- **Today:** quests with difficulty, photo proof, streaks with a 50% bonus, and Undo.
- **Focus:** a timer that earns 1 point per minute.
- **Shop:** your own rewards, a streak saver, and colour themes. Spending never lowers your level.
- **Groups:** public or invite-only groups with a feed (proofs are shared automatically, which you can turn off in your profile), posts, cheers, a weekly leaderboard and a member list.
- **Profile:** banner, picture, name, bio, stats and badges.
- **Progress, Proof wall, Badges.**
- Works signed out (saved on the device). Signing in syncs everything and uploads your progress from that device.

## Developing
```bash
npm install
npm run build        # bundles src/app.js -> docs/app.js
npm run emulators    # local Firebase (needs Java); open http://localhost:<port>/?emu
```
Edit `src/app.js` and `docs/index.html`, then run `npm run build` again.
