# Hosting GROWFLUENCE on Hostinger

This project builds into a production-ready static bundle in `dist/` with Apache/LiteSpeed `.htaccess` routing, asset caching, and Firebase client integration.

## Option 1: Hostinger Shared / Cloud Web Hosting (`public_html`)

1. **Build the production bundle**:
   ```bash
   npm install
   npm run build
   ```
2. **Open Hostinger hPanel -> Websites -> File Manager** and navigate to `public_html/`.
3. **Upload everything inside `dist/`** (not the `dist` folder itself) into `public_html/`, ensuring hidden files like `.htaccess` are included:
   - `index.html`
   - `.htaccess`
   - `favicon.ico`
   - `robots.txt`
   - `assets/` (compiled JS and CSS bundles)
   - `src/assets/` (studio photography assets)

## Option 2: Hostinger Git / Automated Frontend Deployment

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node Version**: 22.x

## Required: Enable Google Sign-In on Your Custom Domain

For **Studio Admin (`#admin`)** Google Sign-In to work on your Hostinger domain:
1. Open the [Firebase Console](https://console.firebase.google.com/) for project `propane-trilogy-gdrm3`.
2. Go to **Authentication -> Settings -> Authorized domains**.
3. Click **Add domain** and add your Hostinger domain (e.g., `yourdomain.com` and `www.yourdomain.com`).
