# App Download Website

A responsive static website with:
- A home page (`index.html`) containing app information.
- A separate download page (`download.html`) showing the app icon, version, and download button.
- English and Khmer language switching.
- Your supplied app icon in `assets/app-icon.png`.
- A single configuration file for future app updates.

## Change the app name, version, or download link

Open `app-config.js` and edit these values:

```js
window.APP_CONFIG = {
  appName: "My App",
  version: "1.7.8",
  downloadUrl: "PASTE_YOUR_GITHUB_DOWNLOAD_URL_HERE",
  // descriptions follow...
};
```

For `downloadUrl`, paste the direct URL of your APK file from the GitHub Release asset (not just the repository homepage). The download button will open that URL.

## Replace the app icon

1. Open the `assets` folder.
2. Replace `app-icon.png` with your new PNG icon.
3. Keep the exact filename `app-icon.png` so the website finds it.

## Publish with GitHub Pages

1. Create a GitHub repository and upload all files and the `assets` folder, keeping the same folder structure.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your main branch and the `/ (root)` folder, then save.
4. GitHub Pages will show your website address after publishing.

## Release a new app version

1. Upload the new APK to a GitHub Release.
2. Copy the direct download URL for the APK asset.
3. Update `version` and `downloadUrl` in `app-config.js`.
4. Replace `assets/app-icon.png` only when your icon changes.
5. Upload/commit the changed files to your website repository.

The starter version is set to **1.7.8**. The download URL is intentionally left as a placeholder until you add your own GitHub APK link.
