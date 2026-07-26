# Engage Support Services — draft site (preview build)

Static multi-page draft built by **Max K Media / Max Builds Websites** for Josh Gage (Engage Support Services, Bathurst NSW).

## What this is
A design/structure preview covering everything in the client brief:
Home · About Us · Our Services · Meet the Team · Careers · Contact (+ enquiry form) · Online referral form.
Mobile-first, basic on-page SEO scaffolding, no build step — plain HTML/CSS/JS.

**All copy, names, photos and services are placeholders** (marked with [square brackets]) — the client's supplied logo, branding, photos and written content drop straight in.

## Deploy to GitHub Pages (preview)
1. Create a repo under the `yherhr` account, e.g. `engage-support-preview`.
2. Push the contents of this folder to the `main` branch.
3. Repo → Settings → Pages → Source: "Deploy from a branch" → `main` / root.
4. Preview URL: `https://yherhr.github.io/engage-support-preview/` (all links are relative, so a subpath works).

## Before production go-live
- Remove the `.preview` banner div from every page.
- Remove `<meta name="robots" content="noindex, nofollow">` from every page (marked with a comment).
- Replace `WEB3FORMS_ACCESS_KEY_HERE` in `contact.html` and `referral.html` with a real Web3Forms access key (free — https://web3forms.com) pointed at the client's inbox.
- Swap fonts/colours to match the client's supplied brand kit; drop in logo, photos, real copy.
- Add `sitemap.xml` + `robots.txt`, set up Google Search Console + Business Profile (quoted as an extra).
- Decide final hosting (Cloudflare Pages recommended, per the proposal) and point `engagesupport.com.au` (or chosen domain) at it.

## Editability after handover
The proposal offers two paths: (a) stay static + a Max K Media care plan handles updates, or (b) add a free git-based CMS (e.g. Decap) so the client edits pages themselves. See the proposal document for detail.
