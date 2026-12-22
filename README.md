# Florida MeshCore website

The Florida MeshCore community website, hosted through Cloudflare from this GitHub repository. It uses plain HTML, CSS, and a small optional search script: no framework, database, build step, or runtime dependencies are required.

## Editing content

- `index.html` — home page and links to core resources.
- `get-started.html` — beginner's guide.
- `hardware.html` — device and antenna comparisons and vendor links.
- `settings.html` — Florida radio settings, paths, scopes, and channels.
- `guides.html` — repeater and observer setup guides.
- `tools.html` — Florida maps, analyzer, health check, and observer resources.
- `community.html` — support, projects, and technical resources.
- `preparedness.html` — preparedness and emergency-management guidance.
- `find.html` — browsable topic directory.
- `search.js` — filters the topic directory in the browser.
- `style.css` — shared layout and visual styles.
- `img/` — existing site images.

Edit the relevant file in GitHub or locally. The navigation and footer are shared visually but repeated in each HTML page; update each page when changing them. Keep technical claims linked to their sources and update the review date when verifying a guide. Confirm Florida-specific settings and observer broker details with local operators before changing recommendations.

When adding or changing a guide, update its entry in `find.html` with a descriptive title, summary, and relevant `data-keywords`. Search filters these entries rather than indexing every word on the site; the directory remains browsable without JavaScript.

Keep `sitemap.xml` and page canonical and Open Graph URLs aligned with the production URLs. Cloudflare redirects `.html` page URLs to extensionless URLs; `find.html` is intentionally excluded from the sitemap and marked `noindex`.

Run the search behavior tests with `node --test tests/search.test.js` when Node.js is available. The website itself does not require Node.js.

## Preview and publish

Open `index.html` in a browser to preview the site, or serve the repository with any local static HTTP server. Follow the existing GitHub-to-Cloudflare deployment workflow; the repository root is the site output and no build command is needed. Verify the Cloudflare deployment configuration before changing it.

### Launch checks

Before publishing or after significant updates:

1. Review the content and links with Florida operators. Confirm current radio settings and the observer reporting requirements for raw packets, transmitted packets, and neighbor reports; leave uncertain guidance clearly marked.
2. Bench-test the companion, repeater, and observer instructions with the relevant hardware and firmware. Check message receipt between real endpoints and confirm observer reports in the intended tools, not just broker connectivity. Record device and firmware versions and update the guides when verified.
3. Run `node --test tests/search.test.js` and `git diff --check`. Check internal links and old home-page bookmarks, then exercise search and key navigation paths on mobile and desktop. Verify the topic directory is usable with JavaScript disabled.
4. Check keyboard navigation, focus visibility, scrollable tables and code blocks, and screen-reader access. Have a new user and, when possible, an emergency-management reviewer check the language and preparedness guidance. Automated or browser checks alone do not establish accessibility.
5. Confirm external services, product details, pricing, availability, and links still work. Previously supplied reference sites and selected linked resources were reviewed, but not every linked page; review additional relevant sources as needed.
6. Confirm the Cloudflare project, production branch, output directory, preview workflow, and rollback procedure before making deployment changes. Test an approved preview: open the guides, search, images, legacy links, and all four hosted tools. Publish only after review and authorization, then repeat the key checks on the live site.

Do not include passwords, tokens, or other private credentials in these files, test logs, or screenshots.
