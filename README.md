# Piano Note Quiz (Android Mobile App)

This repository packages the **Piano Note Quiz** web app into a native Android APK automatically using **Capacitor** and **GitHub Actions**—no local Android Studio setup required.

## Included Files
- `www/index.html`: Responsive landscape piano sight-reading quiz (Beginner & Expert modes, left-side line labels, right-side space labels, sharps toggle, Web Audio synthesizer, and persistent high score).
- `package.json`: Capacitor dependencies (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`).
- `capacitor.config.ts`: App ID (`com.pianonotequiz.app`), app name (`Piano Note Quiz`), and web directory (`www`).
- `.github/workflows/build-apk.yml`: GitHub Actions workflow that generates the Android project, locks the app to landscape mode (`sensorLandscape`), compiles `app-debug.apk`, and uploads it as a downloadable artifact.

## How to Build Your APK on GitHub
1. Create a new repository on GitHub and push all files from this folder to the `main` branch.
2. Open the **Actions** tab in your GitHub repository.
3. Click the **Build Android APK** workflow run (or click **Run workflow**).
4. Once complete, scroll down to **Artifacts** and download **PianoNoteQuiz-debug-apk** to install on your Android device.
