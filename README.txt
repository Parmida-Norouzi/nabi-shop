Nabi — English static cosmetic shop (client-side)

Files:
- index.html — main page (open in browser)
- styles.css — styles (pink theme + dark/light)
- app.js — client logic (products, cart, localStorage, checkout simulation)
- README.txt — this file

How to run locally:
1. Extract the ZIP.
2. Open index.html in any browser (desktop or mobile) — no server required.
3. To publish online, see the "Publish on GitHub Pages" section below.

Publish on GitHub Pages (quick):

1. Create a GitHub account (if you don't have one).
2. Create a new repository named `nabi-shop` (public).
3. Upload all files from the ZIP to the repository (you can drag & drop in the web UI).
4. In the repo, go to Settings → Pages
   - Under "Source" choose "Deploy from a branch"
   - Select branch: `main` and folder: `/ (root)`
   - Click Save. GitHub will build and publish the site.
5. After a minute, your site will be available at:
   https://YOUR_GITHUB_USERNAME.github.io/nabi-shop/

Notes:
- Images are loaded from Unsplash, so the site displays product images only when the device has internet access.
- This project is entirely static. If you want real payments or order persistence, I can help add a backend and payment gateway integration.