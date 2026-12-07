# Deploying `quijano.dev` on Cloudflare Pages ($0/month)

This static site requires **zero build step** and deploys globally on **Cloudflare Pages** (Free Tier: unlimited bandwidth, automatic HTTPS, instant Git push deploys) in ~3 minutes.

---

## Step 1 — Register `quijano.dev` on Cloudflare Registrar (~2 min)

1. Sign in to [dash.cloudflare.com](https://dash.cloudflare.com/) (create a free account if you don't have one yet).
2. In the left sidebar, go to **Domain Registration → Register Domains**.
3. Search for **`quijano.dev`** (at-cost wholesale renewal pricing — no markup, free WHOIS privacy, `.dev` includes HTTPS/HSTS by default).
4. Complete checkout. Cloudflare automatically creates your DNS zone for `quijano.dev`.

---

## Step 2 — Connect `114juan/quijano-dev` to Cloudflare Pages (~1 min)

1. In Cloudflare Dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Authorize GitHub and select the repository **`114juan/quijano-dev`**.
3. Configure the build settings:
   - **Project name:** `quijano-dev`
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(leave blank)*
   - **Build output directory:** `/` *(or `.`)*
4. Click **Save and Deploy**. Within ~20 seconds, your preview site will be live at `https://quijano-dev.pages.dev`.

---

## Step 3 — Bind Custom Domain `quijano.dev` + `www.quijano.dev`

1. Inside your Cloudflare Pages project (`quijano-dev`), open the **Custom domains** tab.
2. Click **Set up a custom domain**, type **`quijano.dev`**, and click **Continue → Activate domain**.
   - Because `quijano.dev` is on Cloudflare DNS, Cloudflare automatically creates the flattened root `CNAME` record pointing to `quijano-dev.pages.dev` and provisions an SSL certificate in under 1 minute.
3. (Optional) Repeat for **`www.quijano.dev`** and add a Cloudflare Redirect Rule (`www.quijano.dev/*` → `https://quijano.dev/$1`, status 301).

---

## CNAME Note (Cloudflare Pages vs. GitHub Pages)

- **Why there is no `CNAME` file in this repository:** Cloudflare Pages manages custom domains directly in the dashboard and DNS zone, so omitting a root `CNAME` file ensures `*.pages.dev` preview deployments never conflict.
- **If you ever deploy to GitHub Pages instead:** simply add a single-line file named `CNAME` in the repo root containing `quijano.dev`, then enable GitHub Pages (`Settings → Pages → Branch: main / root`).

---

## Bilingual Share Links

Once live on `https://quijano.dev`:
- **International Recruiters / FDE Applications (English default):** `https://quijano.dev/`
- **Colombian / LATAM Automation Clients (Spanish direct):** `https://quijano.dev/?lang=es`
- **Direct to 5-Day WhatsApp Automation Sprint (Spanish):** `https://quijano.dev/?lang=es#sprint`
- **Update GitHub Profile Website:** Once DNS resolves, run:
  ```bash
  gh api --method PATCH user -f blog="https://quijano.dev"
  ```
