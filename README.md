# Subject the Solver — App Download Website

This is the complete static website for **Subject the Solver**. It has:

- A home page (`index.html`) with app information.
- A download page (`download.html`) with the app icon, current version, and APK button.
- English and Khmer language switching.
- Your supplied app icon at `assets/app-icon.png`.
- One settings file (`app-config.js`) for future name, version, and download-link changes.

## Current app settings

- App name: **Subject the Solver**
- Version: **1.7.8**
- Version code: **16**
- APK: GitHub's latest-release download URL for `app-release.apk`

## Change the app name, version, or download link

Open `app-config.js`. Edit these lines:

```js
appName: "Subject the Solver",
version: "1.7.8",
versionCode: "16",
downloadUrl: "https://github.com/tankuch701-aoo/Subject-the-solver.apk/releases/latest/download/app-release.apk",
releasePageUrl: "https://github.com/tankuch701-aoo/Subject-the-solver.apk/releases/latest",
```

When you publish a new GitHub release, keep using the `releases/latest/download/app-release.apk` link as long as the APK asset in each release keeps the same filename. Then update `version` (and `versionCode`, if you want to track it) in `app-config.js` and publish the changed website files.

The download button gets its link as soon as the page loads; it does not wait for a click handler to assign the link.

## Replace the app icon

Replace `assets/app-icon.png` with your new PNG icon. Keep the same filename and folder location.

## Publish with GitHub Pages

1. Create a GitHub repository for the website.
2. Upload every file and the `assets` folder, keeping the folder structure unchanged.
3. Open the repository's **Settings → Pages**.
4. Choose **Deploy from a branch**, select your main branch and `/ (root)`, then save.
5. Open the GitHub Pages URL after it finishes publishing.

Important: upload the contents of this folder, not just the ZIP file.
