# Checklist App

Tap any of the 26 tiles to put a check on it. Progress is saved on the device.

## Get the APK
1. Push this repo to GitHub (branch `main`).
2. Open the **Actions** tab. The *Build Android APK* workflow runs on every push (or run it manually).
3. When it finishes, download `checklist-apk` from the run's **Artifacts** and install `app-debug.apk` on your phone.

## Use it in a browser / as a PWA
Host the `www/` folder with GitHub Pages and "Add to Home Screen".

## Customize
- Tile images: `www/img/01.jpg` … `26.jpg` (replace to change them)
- App name / ID: `capacitor.config.json`
