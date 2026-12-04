# Referee Rules Trainer

A phone-friendly study app for grappling referees working NAGA events, with a
certification test for **Apprentice Referees**.

- **Study**: every rule section (referee conduct, how matches are won, No-Gi and Gi
  scoring, penalties, legal/illegal techniques by age and belt, divisions and skill
  levels, match times, ties and overtime, blood and hygiene, sandbagging).
- **Section quizzes**: 166 questions with instant feedback and a link back to the rule.
- **Lookup**: search any rule at the mat side ("heel hook", "blood", "overtime").
- **Apprentice Referee test**: 25 random questions covering every section, 80% to pass,
  printable certificate.
- **Progress tracking**: each referee has a profile on the phone (several people can
  share one phone). Backups can be exported and imported.
- **Works offline** once opened, and can be added to the home screen like an app.

Unofficial study aid. Content is summarised from the NAGA Rules (2023) and NAGA's
divisions list. The official NAGA rules always take priority.

## Change the settings

Open `js/config.js` to change the number of test questions, the pass marks, or
whether every section quiz must be passed before the final test.

## Change rules or questions

- Rule text lives in `js/guide.js`.
- Questions live in `js/questions.js`. Each one has the section id (`s`), question (`q`),
  options (`o`), the number of the correct option counting from 0 (`a`) and an
  explanation (`e`).
- After any change, open `sw.js` and bump `VERSION` (for example `v1` to `v2`) so phones
  download the new version.

## Publish on GitHub Pages (no coding tools needed)

1. Sign in at github.com (create a free account if needed).
2. Click **+** (top right) then **New repository**. Name it, for example,
   `referee-trainer`. Choose **Public** (free GitHub Pages needs a public repository
   unless you pay for GitHub Pro). Click **Create repository**.
3. On the new repository page click **uploading an existing file**.
4. Unzip `referee-trainer.zip` on your computer, open the folder, select **everything
   inside it** (index.html, sw.js, manifest.webmanifest and the css, js and icons
   folders) and drag it into the browser window. Click **Commit changes**.
5. Go to **Settings** then **Pages** (left menu). Under **Build and deployment**, set
   **Source** to **Deploy from a branch**, branch **main**, folder **/ (root)**. Click
   **Save**.
6. Wait a minute or two and refresh. GitHub shows the address, like
   `https://YOUR-NAME.github.io/referee-trainer/`.

## Install on a phone

- **iPhone (Safari)**: open the address, tap **Share**, then **Add to Home Screen**.
- **Android (Chrome)**: open the address, tap the **⋮** menu, then **Install app** or
  **Add to Home screen**.

After the first visit the app works with no signal.

## Good to know

- Progress is stored on each phone. Clearing browser data erases it, so referees should
  use **Export backup** (tap their name at the top) now and then.
- Certificates are produced on the phone, so they are a record of study, not a
  tamper-proof credential. A supervisor should confirm the result in person or the app
  needs a server later.
