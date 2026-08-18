# Deploying andreastechgroup.com

Stack: Next.js 16 (App Router) → Vercel → DNS at Cloudflare.

## Before you start

- **Never commit `.env.local`.** It holds the live Resend API key. `.gitignore`
  excludes it; `.env.local.example` is committed instead as documentation.
- Environment variables **do not travel with a git push.** They're set in the
  hosting provider. Miss this and the contact form fails silently in production —
  the page still says "Message sent," but no email is delivered.

---

## 1. Push the code to GitHub

The repo is already initialized and committed locally. Create an empty repo on
GitHub (**Private** is fine — Vercel can read private repos once connected), then:

```bash
git remote add origin https://github.com/<your-username>/atg-website.git
git branch -M main
git push -u origin main
```

Do **not** initialize the GitHub repo with a README/.gitignore/license — that
creates a conflicting first commit. Create it empty.

## 2. Connect Vercel

1. Sign in at vercel.com with the GitHub account that owns the repo.
2. **Add New → Project**, import `atg-website`.
3. Framework preset: **Next.js** (auto-detected). Build command, output dir, and
   install command all stay at their defaults — nothing custom is needed.
4. **Before clicking Deploy**, add the environment variables in step 3.

## 3. Environment variables (Vercel → Settings → Environment Variables)

Required for the contact form:

| Name | Value | Environments |
|---|---|---|
| `RESEND_API_KEY` | your key from resend.com | Production, Preview, Development |
| `RESEND_FROM_EMAIL` | `Andreas Technology Group <no-reply@andreastechgroup.com>` | Production, Preview, Development |

Optional:

| Name | Value | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://andreastechgroup.com` | Defaults to this already. Set it on preview deploys if you want them to advertise their own origin in metadata/sitemap. |
| `NEXT_PUBLIC_ANALYTICS_SRC` | e.g. `https://plausible.io/js/script.js` | Leave unset and no analytics script loads at all. |
| `NEXT_PUBLIC_ANALYTICS_DOMAIN` | `andreastechgroup.com` | Paired with the above. |

> Analytics assumes a **cookieless** provider (Plausible, Fathom, Umami). The
> privacy page is written to match. Switching to a cookie-setting provider such
> as Google Analytics means updating `/privacy` and adding consent handling
> first — see `app/privacy/page.tsx`.

Changing an env var does **not** redeploy automatically. Redeploy after adding them.

## 4. Point Cloudflare at Vercel

1. In Vercel: **Settings → Domains → Add**, enter `andreastechgroup.com`.
   Add `www.andreastechgroup.com` too and let Vercel redirect one to the other.
2. Vercel shows the DNS records it wants. In Cloudflare DNS, add them:
   - Apex `andreastechgroup.com` → **A** record to Vercel's IP, or CNAME-flatten
     if Cloudflare offers it
   - `www` → **CNAME** to `cname.vercel-dns.com`
3. **Set the Cloudflare proxy to "DNS only" (grey cloud), not proxied (orange).**
   Vercel terminates TLS and runs its own CDN; leaving Cloudflare's proxy on in
   front of it commonly causes redirect loops and certificate-issuance failures.
   Turn proxying back on later only if you have a specific reason and know how to
   configure SSL mode Full (strict).
4. Wait for Vercel to show the domain as **Valid** and issue the certificate.

## 5. Verify in production

Once the domain resolves, check each of these against the **live** URL:

- [ ] All pages load: `/`, `/services`, `/industries`, `/solutions`, `/about`, `/contact`, `/privacy`
- [ ] Three example pages load under `/solutions/...`
- [ ] `/sitemap.xml` lists 10 URLs, all on `https://andreastechgroup.com`
- [ ] `/robots.txt` points at the sitemap
- [ ] `/opengraph-image` returns a PNG
- [ ] Paste the URL into LinkedIn/Slack — the share card shows the ATG mark and tagline
- [ ] **Submit the contact form and confirm the email actually arrives** at
      contact@andreastechgroup.com. This is the one that breaks silently.
- [ ] Unknown URL (e.g. `/solutions/nope`) returns a 404, not a 500

## 6. After launch

- Submit the sitemap in Google Search Console.
- Decide on analytics (see step 3).

---

## Local development notes

Two failure modes that cost time on this project:

1. **Never run `npm run build` while `npm run start`/`next dev` is running.** They
   share `.next`. The running server ends up serving HTML that references chunk
   hashes no longer on disk, the stylesheet 500s, and the site renders completely
   unstyled — which looks like "the CSS change broke everything" when nothing is
   wrong with the CSS. Stop the server, `rm -rf .next`, rebuild, restart.
2. **Verify the stylesheet actually serves** before trusting a screenshot:
   ```bash
   CSS=$(curl -s http://localhost:3000/ | grep -o '/_next/static/chunks/[^"]*\.css' | head -1)
   curl -s -o /dev/null -w "%{http_code}\n" "http://localhost:3000$CSS"   # expect 200
   ```
