# Deploying `quijano.dev` on Cloudflare Pages ($0/month)

This static site needs **no build step** and deploys on **Cloudflare Pages** (free tier: unlimited bandwidth, automatic HTTPS, Git push deploys) in about 3 minutes.

---

## Step 1: Register `quijano.dev` on Cloudflare Registrar (~2 min)

1. Sign in to [dash.cloudflare.com](https://dash.cloudflare.com/) (create a free account if you do not have one yet).
2. In the left sidebar, go to **Domain Registration -> Register Domains**.
3. Search for **`quijano.dev`** (at-cost wholesale renewal pricing, free WHOIS privacy, `.dev` enforces HTTPS/HSTS by default).
4. Complete checkout. Cloudflare creates your DNS zone for `quijano.dev` automatically.

---

## Step 2: Connect `114juan/quijano-dev` to Cloudflare Pages (~1 min)

1. In Cloudflare Dashboard, go to **Workers & Pages -> Create -> Pages -> Connect to Git**.
2. Authorize GitHub and select **`114juan/quijano-dev`**.
3. Use these build settings:
   - **Project name:** `quijano-dev`
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(leave blank)*
   - **Build output directory:** `/` *(or `.`)*
4. Click **Save and Deploy**. In ~20 seconds, your preview site will be live at `https://quijano-dev.pages.dev`.

---

## Step 3: Bind Custom Domain `quijano.dev` + `www.quijano.dev`

1. Open your Cloudflare Pages project (`quijano-dev`) and go to **Custom domains**.
2. Click **Set up a custom domain**, enter **`quijano.dev`**, and click **Continue -> Activate domain**.
   - Since `quijano.dev` uses Cloudflare DNS, Cloudflare creates the flattened root `CNAME` pointing to `quijano-dev.pages.dev` and issues an SSL certificate in under a minute.
3. (Optional) Repeat for **`www.quijano.dev`** and add a 301 Redirect Rule (`www.quijano.dev/*` -> `https://quijano.dev/$1`).

---

## CNAME Note (Cloudflare Pages vs. GitHub Pages)

- **Why there is no `CNAME` file in this repo:** Cloudflare Pages manages custom domains in the dashboard and DNS zone, so leaving out a root `CNAME` file avoids conflicts on `*.pages.dev` preview URLs.
- **If you mirror this on GitHub Pages later:** add a single-line `CNAME` file in the repo root with `quijano.dev`, then enable GitHub Pages (`Settings -> Pages -> Branch: main / root`).

---

## Bilingual Share Links

Once live on `https://quijano.dev`:
- **English default:** `https://quijano.dev/`
- **Spanish direct:** `https://quijano.dev/?lang=es`
- **Direct to 5-Day WhatsApp Automation Sprint (Spanish):** `https://quijano.dev/?lang=es#sprint`
- **Update GitHub Profile Website:** Once DNS resolves, run:
  ```bash
  gh api --method PATCH user -f blog="https://quijano.dev"
  ```
