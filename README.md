# QRCraft

A lightweight, zero-build QR code generator web app with live styling controls, curated design examples, scannability checks, and vector/raster exports.

## Features

### Content Types
- **URL** — Website links with live character counter and payload preview.
- **Plain Text** — Arbitrary text, promo codes, or notes.
- **Wi-Fi** — Network SSID, password, security mode (`WPA`, `WEP`, `nopass`), and hidden network toggle (`WIFI:T:...`).
- **Contact (vCard)** — Name, organization, phone, email, and website (`BEGIN:VCARD` v3.0).
- **Email** — Recipient, subject, and body (`mailto:`).
- **SMS / Call** — Pre-filled SMS (`SMSTO:`) or direct call (`tel:`).
- **WhatsApp** — Phone number with country code and optional pre-filled greeting (`https://wa.me/...`).

### Design & Styling Studio
- **Colors & Gradients** — Solid color, linear gradient (adjustable angle), or radial gradient fills; background color or transparent background; optional custom corner-eye color.
- **Module & Finder Shapes** — Five data module styles (`square`, `rounded`, `dots`, `leaf`, `bars`), four outer finder eye frames (`square`, `rounded`, `circle`, `leaf`), and three inner eye dot shapes.
- **Center Logo / Badge** — Built-in vector icon badges (`link`, `wifi`, `coffee`, `star`, `heart`, `shop`, `whatsapp`) or custom image upload (`PNG`/`SVG`), with adjustable size (`12%–28%`) and automatic module cutout.
- **Frames & Call-to-Action Labels** — `None`, `Clean Card`, `Bottom Pill`, or `Bold Banner` with customizable text and accent color.
- **Technical Controls** — Error correction (`L`, `M`, `Q`, `H`), quiet zone margin (`1–6` modules), and export resolution (`512`, `1024`, or `2048` px).

### Design Examples & Utilities
- **9 Curated Design Templates** — Filterable by `All`, `Brand`, `Print`, and `Creative`, each with **Apply Style** and **Try Sample** actions:
  - *Minimalist Print* (`Print`)
  - *Indigo SaaS Gradient* (`Brand`)
  - *Espresso Cafe Wi-Fi* (`Print`)
  - *Neon Cyber Dark* (`Creative`)
  - *Botanical Eco* (`Creative`)
  - *Luxury Gold & Slate* (`Brand`)
  - *Coral Pop Retail* (`Creative`)
  - *Swiss Grid Editorial* (`Print`)
  - *WhatsApp Support Chat* (`Brand`)
- **Live Scannability & Contrast Meter** — Computes WCAG contrast ratios between foreground and background colors and warns if a center logo is paired with low error correction (`L`).
- **Exports & Persistence** — Download `PNG`, download true vector `SVG`, copy PNG to clipboard, randomize styles with **Sparkle Design**, toggle Light/Dark UI theme, and save/restore snapshots via `localStorage`.

## Project Structure

```text
qr-studio/
├── index.html       # App layout, content tabs, styling controls, and preview stage
├── styles.css       # Responsive light/dark UI styling and transparency checkerboard
├── app.js           # Payload builders, Canvas & SVG renderers, design presets, history
├── qr-fallback.js   # Pure-JS ISO/IEC 18004 offline fallback encoder (Versions 1-6)
├── LICENSE          # MIT License
├── .gitignore       # Ignore OS, editor, log, and dependency artifacts
└── .nojekyll        # Skip Jekyll processing on GitHub Pages
```

## Running Locally

No build tools or package installs are required:

1. Open `index.html` directly in your browser, **or**
2. Serve the folder over HTTP:
   ```bash
   python3 -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

### Offline Support
The app uses `qrcode-generator` (Versions 1–40) from jsDelivr when online and automatically falls back to the built-in pure-JS `QRFallback` encoder (`qr-fallback.js`, Versions 1–6) when offline.

## Deploying to GitHub Pages

1. Push the repository contents to GitHub (`main` branch).
2. Open **Settings -> Pages** in your repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch** and select `main` / `(root)`.
4. Click **Save** — your site will be available at `https://<your-username>.github.io/<repo-name>/`.

## License

Released under the [MIT License](LICENSE).
