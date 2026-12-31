# Capsulutely website

Public landing page for **Capsulutely — Dosing & Drug Safety Assistant**, hosted on GitHub Pages at:

**https://abdulrahmannasef562002-bot.github.io/capsulutely/**

## Pages

- `index.html` — Arabic landing page (RTL)
- `en.html` — English landing page
- `privacy.html` / `privacy-en.html` — privacy policy
- `terms.html` / `terms-en.html` — terms of use

The site is static: HTML, CSS, JS and the Capsulutely logo assets. No build step, no server and no tracking.
`version.json` is the update manifest used by the app's optional "Check for updates" button.

## Current release

[Capsulutely v3.7.0](https://github.com/abdulrahmannasef562002-bot/capsulutely/releases/tag/v3.7.0)

- Android APK (arm64-v8a): `CAPSULUTELY-3.7.0.apk` — 41.55 MB
- Windows 64-bit: `CAPSULUTELY-3.7.0-Windows.zip` — 63.06 MB
- SHA-256 hashes and download URLs are in [`version.json`](version.json).

This public repository holds the website and the release downloads. The app source code is kept
separately in a private repository. Patient data is never part of this site or its releases.

## Local preview

```powershell
py -m http.server 8080
# open http://localhost:8080/
```

## Updates

1. Build the new app version.
2. Create a release in this repository and upload the versioned APK and Windows ZIP.
3. Update `version.json` with version, download URLs, sizes and SHA-256 hashes.
4. Update the static fallbacks in `index.html` and `en.html` if needed (version, dates, sizes and hashes).

The app sends no patient data. Its update check only reads `version.json` over HTTPS when the user taps the button.
