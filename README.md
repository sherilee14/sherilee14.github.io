# CommonPlace Studio — portfolio site

Sheri Lee's portfolio as a plain static website: HTML, CSS and a little JavaScript. There's no build step, so GitHub Pages can serve this folder as it is.

## Put it online with GitHub Pages

### 1. Create the repository
1. Sign in at github.com, or create a free account.
2. Click **+ → New repository**.
3. Name it **`<your-username>.github.io`**, using your exact GitHub username, for example `sherilee.github.io`. This name gives you the clean address `https://<your-username>.github.io`.
4. Set it to **Public**, leave everything else unchecked, and click **Create repository**.

### 2. Upload the files (easiest: GitHub Desktop)
The site has about 200 files, and GitHub's web uploader only takes 100 at a time, so the free GitHub Desktop app is easier:
1. Install GitHub Desktop from desktop.github.com and sign in.
2. **File → Clone repository** and pick your new `…github.io` repo.
3. Copy **everything inside this folder** into the cloned folder: `index.html`, the other pages, `assets/` and `.nojekyll`. Copy the contents, not the folder itself.
4. In GitHub Desktop, type a summary such as "Launch portfolio", click **Commit to main**, then **Push origin**.

*No-install alternative:* on the repo page, click **Add file → Upload files** and drag files in. Upload the pages and `assets/site.css`, `site.js` and `favicon.svg` first, then the image folders in a few batches of under 100 files.

### 3. Turn on Pages
1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, then **Save**.
3. After about a minute, your site is live at `https://<your-username>.github.io`.

### 4. Optional: use commonplacestudio.co
1. In **Settings → Pages → Custom domain**, enter `commonplacestudio.co` and save.
2. Wherever you bought the domain, change its DNS records:
   - **A records** for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - A **CNAME record** for `www` pointing to `<your-username>.github.io`
3. Remove the old records that point to Adobe Portfolio. Once DNS updates, which can take a few hours, tick **Enforce HTTPS** in the Pages settings.

Do this only once the new site looks right at the github.io address, since the switch replaces your Adobe site.

Saving the custom domain adds a file named `CNAME` to the repository. Keep it there: when you upload updated files later, don't delete it, or the domain disconnects.

Recommended: in your GitHub account (not the repo), go to **Settings → Pages → Add a domain** and verify `commonplacestudio.co` with the TXT record it gives you. This stops anyone else from claiming your domain on GitHub.

## Before you cancel Adobe Portfolio
Three videos on the Video page play from Adobe's video player: the Exkursion welcome video, Testimony Video for Safe Families, and SaltBlock Ad. Re-upload those to YouTube or Vimeo, send the links, and they can be swapped in. Everything else, including all images, is stored in this folder.

## What's here
| File | What it is |
|---|---|
| `index.html` | Home: intro and the 10 work categories |
| `branding.html` … `writing-communications.html` | One page per category, with a role tag on every project |
| `about.html` | Behind the Work |
| `contact.html` | Contact (email button) |
| `404.html` | "Page not found" page |
| `assets/site.css` | All styling; the color palette is at the top |
| `assets/site.js` | Role filter buttons and the image viewer |
| `assets/img/` | Web-sized images, one folder per page |
