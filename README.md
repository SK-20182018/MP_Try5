# AquaWise – Smart Water Conservation Tracker
Static site (HTML + CSS + JavaScript) hosted on GitHub Pages. Login and data are stored in Firebase,
so your data follows you to any phone or computer.

## 1. Set up Firebase (free, ~5 minutes)
1. Go to console.firebase.google.com > Add project (skip Google Analytics).
2. Build > Authentication > Get started > Sign-in method > enable **Email/Password**.
3. Build > Firestore Database > Create database (production mode, any region).
4. Firestore > Rules tab > paste the contents of `firestore.rules` > Publish.
5. Project settings (gear icon) > Your apps > Web (</>) > register app > copy the `firebaseConfig`
   values into `firebase-config.js`.

## 2. Test locally
Open the folder in VS Code and use the "Live Server" extension (opening the file directly won't work).

## 3. Deploy on GitHub Pages
1. Create a new public repo on GitHub and upload all files (index.html must be in the root).
2. Repo > Settings > Pages > Source: "Deploy from a branch" > Branch: main, folder: / (root) > Save.
3. After a minute your site is live at https://<username>.github.io/<repo>/
4. In Firebase > Authentication > Settings > Authorized domains > Add `<username>.github.io`.
