# Across the Aisle

One project for the website (acrosstheaisle.app) and the Android app.

**Saving a change to the `main` branch publishes it.** GitHub checks the project, updates the website, and puts up a copy that the app downloads in the background and shows the next time it is reopened. If the check fails, nothing is published and the previous version stays live.

## Where things are

| To change | Edit |
| --- | --- |
| Leaders | `src/data/leaders*.ts` and the matching `-ko.ts` file |
| Quiz questions | `src/data/questions.ts` and `src/data/questions-ko.ts` |
| Page wording | the page's file in `src/routes/`; text is written as `t("English", "한국어")` |
| Colors and fonts | `src/styles.css` |
| Privacy policy | `src/data/privacy.ts` |
| PDF lessons | replace the file in `public/lessons/` (`module-01.pdf` to `module-15.pdf`; keep all 15, or the section hides itself). Titles are in `src/data/civics-modules.ts` |
| A leader's portrait | `public/portraits/<slug>.webp`, plus its credit in `src/data/portrait-credits.json` |

## Changes that need a new Google Play upload

The app icon or name, phone permissions, and new native features (anything in `android/`, or a new `@capacitor` package). For those:

1. Raise `versionCode` in `android/app/build.gradle` by 1.
2. Put `upload-keystore.jks` and `keystore.properties` in `android/`. They are never committed.
3. Run `npm run android` with Android Studio installed. The file is `android/app/build/outputs/bundle/release/app-release.aab`.
4. If website code now depends on the new native feature, set `minAppBuild` in `package.json` to that `versionCode`, so older installs keep the version they have.

## Commands

`npm install`, then `npm run dev` (preview), `npm run check` (types and tests), `npm run site` (build the website into `site/`).

New Korean characters outside the bundled fonts fall back to the phone's own Korean font.
