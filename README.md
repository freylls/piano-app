# Piano Note Quiz (Android Mobile App)

A mobile-landscape piano sight-reading quiz wrapped with Capacitor and configured to compile an Android `.apk` automatically using GitHub Actions.

## Features
- **Classic Mode (1 to 5 Notes):** Read 1–5 notes on the staff at a time with red target highlighting on the next note to play.
- **Slide Test Mode:** Guitar Hero–style sight-reading with up to 5 sliding notes, Slow/Normal/Fast speed presets, and separate high scores per speed.
- **Beginner & Expert Modes:** Beginner mode shows staff line labels on the left, space labels on the right, and piano key labels.
- **Sharps Toggle & Acoustic Piano Synthesizer:** Multi-harmonic Web Audio synthesis with unison string chorus and hammer transient.

## How to Build APK on GitHub
1. Upload all files (including `.github/workflows/build-apk.yml`) to your GitHub repository.
2. Open the **Actions** tab and wait for **Build Android APK** to complete.
3. Download **`app-debug`** from the **Artifacts** section at the bottom of the workflow run.
