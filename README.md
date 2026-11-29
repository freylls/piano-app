# Piano Note Quiz (Android Mobile App)

A mobile-landscape piano sight-reading quiz wrapped with Capacitor and configured to build an Android APK automatically via GitHub Actions.

## Features
- **Classic Mode**: Read random notes on the treble staff and tap the matching piano key.
- **Slide Test Mode**: Guitar Hero–style scrolling notes with **Slow**, **Normal**, and **Fast** speeds, up to 5 notes on screen at once, and separate high scores for each speed.
- **Beginner & Expert Modes**: Beginner displays staff line labels on the left (`E G B D F`), space labels on the right (`F A C E`), and note names on the keys.
- **Sharps Toggle**: Include or exclude sharp notes (`♯`).

## Building the APK on GitHub
1. Upload all files (including `.github/workflows/build-apk.yml`, `capacitor.config.json`, `package.json`, and `www/index.html`) to your GitHub repository.
2. Open the **Actions** tab on GitHub and wait for the **Build Android APK** workflow to finish.
3. Download **`app-debug`** from the **Artifacts** section at the bottom of the workflow summary.
