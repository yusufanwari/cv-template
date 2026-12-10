# Responsive CV & Portfolio Website Template

A clean, single-file responsive CV and portfolio website template with:
- **Bilingual Toggle (`EN / ID`)** with `data-i18n` dictionary
- **Dark / Light Theme Switcher** persisted in `localStorage`
- **Print / Save as PDF** optimized `@media print` layout
- **Zero Build Tools Required** — pure HTML, CSS, and Vanilla JavaScript
- **Free Hosting Options** via **Google Apps Script + Cloudflare Workers** or **GitHub Pages**

---

## Preview

### Light Mode
![CV Website Template — Light Mode](./assets/preview-light.png)

### Dark Mode
![CV Website Template — Dark Mode](./assets/preview-dark.png)

---

## Repository Structure

```text
public/
├── Index.html    # Main CV website (HTML + CSS + JS single-file template)
├── Code.gs       # Google Apps Script Web App entry point (serves Index.html + ?raw=1)
├── worker.js     # Cloudflare Worker reverse proxy for a clean *.workers.dev URL
├── README.md     # Setup & deployment guide
└── .gitignore
```

---

## Step 1: Customize Your Personal Data

Open `Index.html` in any code editor and replace the sample placeholder content with your own details:

1. **Identity & Contact:**
   - Search for `Alex Rivera`, `you@example.com`, `+62 812-0000-0000`, `Jakarta, Indonesia`, and `https://www.linkedin.com/in/your-profile/`.
   - Update both the HTML markup and the `i18n` JavaScript dictionary (`en` and `id` objects) near the bottom of `Index.html`.
2. **Profile Photo:**
   - Replace the `<img src="data:image/svg+xml;utf8,..." />` inside `.portrait-frame` with either:
     - A hosted image URL (`https://...`), or
     - A Base64-encoded JPEG/PNG (`data:image/jpeg;base64,...`) so the entire CV stays self-contained in a single file.
3. **Experience, Systems, Skills & Education:**
   - Edit the `#experience`, `#systems`, `#skills`, and `#education` sections to match your background.

---

## Step 2: Deploy via Google Apps Script (Free Backend)

1. Go to [Google Apps Script](https://script.google.com/) and click **New project**.
2. Replace the default `Code.gs` content with the contents of [`Code.gs`](./Code.gs).
   - Update `.setTitle('Your Name | Your Role')` if desired.
3. Click **+** next to **Files** ➔ **HTML**, name it `Index` (which creates `Index.html`), and paste the contents of [`Index.html`](./Index.html).
4. Click **Deploy** ➔ **New deployment**:
   - **Type:** Web app
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Click **Deploy** and copy your **Web app URL** (`https://script.google.com/macros/s/.../exec`).

> **Why `?raw=1`?** Google Apps Script normally wraps HTML inside an iframe. Calling `?raw=1` returns pure HTML text so Cloudflare Workers can serve it cleanly without iframe restrictions.

---

## Step 3: Proxy with Cloudflare Workers (Clean Custom URL)

1. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/) ➔ **Workers & Pages** ➔ **Create** ➔ **Create Worker**.
2. Paste the contents of [`worker.js`](./worker.js) into the Worker editor.
3. Replace `GAS_EXEC_URL` with your Google Apps Script Web App URL from Step 2:
   ```js
   const GAS_EXEC_URL = "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";
   ```
4. Click **Deploy**. Your CV website is now live on `https://<worker-name>.<subdomain>.workers.dev/`.

---

## Alternative: Deploy via GitHub Pages (Static Hosting)

If you prefer hosting directly on GitHub without Google Apps Script or Cloudflare:

1. Rename `Index.html` to `index.html` (lowercase) if you want it served automatically at `/`.
2. Push your changes to GitHub.
3. Go to **Repository Settings** ➔ **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.

---

## Updating Your Repository

Whenever you edit `Index.html`, `Code.gs`, or `worker.js`:

```bash
git add .
git commit -m "Update CV content"
git push origin main
```
