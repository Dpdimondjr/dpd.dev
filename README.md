# dpd.dev

Zero-build static personal research site for David Dimond (`dpd.dev`).

## Local Preview
Open `index.html` directly in any browser, or run:
```bash
python3 -m http.server 8000
```

## Deploy to Cloudflare Pages ($0, 1 minute)
1. Push this `site/` folder to a GitHub repo (e.g., `dpd-site`).
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Leave Build Command blank, set **Build output directory** to `/` (or `site`), and deploy.
4. Under **Custom domains**, add `dpd.dev` (auto-configures DNS + HTTPS in ~30 seconds since you registered on Cloudflare!).
