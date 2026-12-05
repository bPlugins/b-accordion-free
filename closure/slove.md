# B Accordion: closure issues, solve status

Review ID: `GUIDELINES ❗SRC b-accordion/bplugins/4Dec26/T1 4Dec26/4.5A1`
Checked: 2026-12-05 · Release version: **2.1.4**

## Summary

| # | Issue from the review email | Status |
|---|---|---|
| 1 | No public source for compiled JS/CSS (Guideline 4) | ✅ Solved in code. ⚠️ Push to GitHub + SVN still pending |
| 2 | Block `apiVersion` is 2 (WP 7.0 needs 3) | ✅ Solved |
| 3 | Undocumented external service (api.bplugins.com) | ✅ Solved |
| 4 | Version bump / Stable tag / changelog (required for re-review) | ✅ Solved today |
| 5 | Readme cleanup (typo, duplicate changelog) | ✅ Solved today |

### Re-check (2026-12-05, 2nd pass)

| Item | Status |
|---|---|
| `src/`, `package.json`, `package-lock.json`, `webpack.config.js` in plugin | ✅ |
| Readme `== Source Code ==` + build steps; repo links return HTTP 200 | ✅ |
| `src` + `build` `block.json` → apiVersion 3, version 2.1.4 | ✅ |
| Readme `== External services ==` (5 services), all ToS/Privacy links 200 | ✅ |
| `Version: 2.1.4`, `Stable tag: 2.1.4`, changelog 2.1.4 | ✅ |
| Plugin Check: `$_POST['data']` sanitized (`includes/class_babAjax.php:31`) | ✅ |
| Plugin Check: plugin name mismatch, header now matches readme title (`index.php:3`) | ✅ |
| Plugin Check: `library_core_files`, unused `src/blocks/accordion/Shortcode/ClipBoard.js` deleted | ✅ |
| `build/` is a **development** build again (`npm start` at 16:45: 6 MB `index.js`, `.map` files, `../bpl-tools/` paths inside) | ❌ Stop `npm start`, run `npm run build`, delete `build/**/*.map` |
| GitHub `bPlugins/b-accordion-free` has the old code (`block.json` apiVersion **2**, last commit "free version code push") | ❌ Commit + push local changes |
| SVN `trunk/src/` → 404 (2.1.4 not uploaded) | ❌ Upload trunk + `tags/2.1.4` |
| Plugin Check re-run, clean install test with `WP_DEBUG`, reply email | ❌ Pending |

---

## 1. No publicly documented source (Guideline 4)

**Flagged:** `build/admin-dashboard.js`, `build/shortcode.js`

**How it is solved**

- Human-readable source is shipped inside the plugin:
  - `src/Admin/**` → builds `build/admin-dashboard.js` / `.css`
  - `src/blocks/accordion/Shortcode/shortcode.js` + `shortcode.scss` → builds `build/shortcode.js` / `.css`
  - `src/blocks/accordion/**` → builds `build/blocks/accordion/*`
  - Build files: `package.json`, `package-lock.json`, `webpack.config.js`, `.eslintrc.js`
- `readme.txt` → `== Source Code ==` section (lines ~210–227) links:
  - Plugin source: https://github.com/bPlugins/b-accordion-free (public, HTTP 200, has `src/`)
  - Shared dashboard components (`../bpl-tools` imports): https://github.com/bPlugins/bpl-tools (public, HTTP 200)
  - Zebra Accordion (`assets/js/zebra_accordion.min.js`): https://github.com/stefangabos/Zebra_Accordion (HTTP 200)
  - **Added today:** Freemius Lite SDK (`vendor/freemius-lite/build/*.js|css` is minified too and would be flagged at re-review): https://github.com/bPlugins/freemius-lite (public, has `src/`)
  - Step-by-step "How to build" (Node 18+, clone bpl-tools next to the plugin, `npm install`, `npm run build`)
- **Fixed today:** `build/` was a development build (`npm start`): 6 MB `index.js` plus `.map` files. It has been rebuilt as a production build (`wp-scripts build`), and the `.map` files are removed.

**Still to do (manual)**

- [ ] The GitHub repo `bPlugins/b-accordion-free` holds only the commit "free version code push". Today's local changes (apiVersion 3, iframe fix, readme, 2.1.4) are **not pushed**. Commit and push them, so the repo matches the SVN release.
- [ ] Make sure the SVN package includes `src/`, `package.json`, `package-lock.json` and `webpack.config.js`. Right now https://plugins.svn.wordpress.org/b-accordion/trunk/src/ returns **404**. Note: `wp-scripts plugin-zip` leaves `src/` out by default.

## 2. Block apiVersion 2 → 3

**Flagged:** `build/blocks/accordion/block.json` - apiVersion 2

**How it is solved**

- `src/blocks/accordion/block.json:2` → `"apiVersion": 3`
- `build/blocks/accordion/block.json:2` → `"apiVersion": 3` (rebuilt today, verified)
- Fixes so the block works in the iframed editor:
  - `src/blocks/accordion/utils/functions.js` → `runAccordion(attributes, id, isBackend, custom, el)` now takes the accordion **element**, not a selector string. A selector run through the parent window's jQuery can't reach elements inside the editor iframe. The horizontal layout now uses `$acc.children('dt'/'dd')` instead of global selectors.
  - `src/blocks/accordion/Components/Common/theme/Default.js:22` → passes `babAccordion.current` to `runAccordion`.
  - `src/blocks/accordion/Components/Common/animation/animaton.js:4,41` → `(el.ownerDocument.defaultView || window).getComputedStyle(el)` (iframe-safe).
  - `Components/Common/Schema.js` uses the global `document`, but it is only called from `view.js` (front end), not in the editor, so it's fine.
- The only free block is `accordion` (`accordion-block.php` → `$blocks = ['accordion']`).

**Still to do (manual)**

- [ ] Test in the block editor on WP 7.0+: insert the block, try vertical and horizontal layouts and all free themes, then check the console for errors.

## 3. Undocumented external services

**Flagged:** `build/admin-dashboard.js` → `fetch("https://api.bplugins.com/wp-json/bpl/v1/products/…")` (api.wordpress.org is exempt)

**How it is solved:** `readme.txt` → `== External services ==` section (lines ~230–262) documents each service. For each one it covers what the service is, what data is sent, when it is sent, and the ToS and privacy links:

| Service | Covered in readme |
|---|---|
| bPlugins Product API `api.bplugins.com/wp-json/bpl/v1/products/{id}` (Pricing / Feature Compare / Deal) | ✅ product ID only, admin dashboard only |
| templates.bplugins.com theme preview images (editor) | ✅ IP/user agent, editor theme picker only |
| bPlugins / Freemius usage data (opt-in only) | ✅ lists the data and states nothing is sent without opt-in |
| Freemius Checkout / Licensing | ✅ only on user action |
| WordPress.org plugin API | ✅ (exempt, mentioned anyway) |

Links checked today, all HTTP 200: https://bplugins.com/terms-of-service/, https://bplugins.com/privacy-policy/, https://freemius.com/terms/, https://freemius.com/privacy/

## 4. Version bump (required by "Upload your changes to SVN")

Done today:

- `index.php:5` → `Version: 2.1.4`
- `index.php:21` → `BAB_PLUGIN_VERSION` fallback `'2.1.4'` (`$_SERVER['HTTP_HOST']` was already sanitized with `sanitize_text_field( wp_unslash() )`)
- `src/blocks/accordion/block.json:5` → `"version": "2.1.4"` (also in `build/`)
- `readme.txt:7` → `Stable tag: 2.1.4`
- `readme.txt` → added a `= 2.1.4 - 2026-12-05 =` changelog entry

## 5. Readme cleanup

Done today:

- FAQ typo `es. You can use multiple…` → `Yes. You can use multiple…`
- Removed the duplicate `= 1.0.6 =` changelog entry

Not changed (optional): the readme title `=== Accordion – Organize Content… ===` vs the plugin header `Plugin Name: Accordion Free`. Reviewers sometimes flag a name mismatch.

---

## Remaining checklist before replying

- [ ] Run `npm run lint` (today's build ran with `DISABLE_ESLINT=true`)
- [ ] Run Plugin Check + PHPCS/WPCS on the package
- [ ] Clean WordPress install, `WP_DEBUG` + `WP_DEBUG_LOG` + `SCRIPT_DEBUG` on: block editor, front end, shortcode copy button, every dashboard tab, opt-in skip (no outgoing request), and no notices in `debug.log` or the console
- [ ] Push to GitHub `bPlugins/b-accordion-free`
- [ ] SVN: copy into `trunk/` (with `src/`, `package.json`, `package-lock.json`, `webpack.config.js`; without `node_modules`, `closure/`, `.map`), then `svn cp trunk tags/2.1.4` and commit. Confirm `trunk/src/` is no longer 404.
- [ ] Reply to the review email:

```
Hi,

Thanks for the review. Version 2.1.4 is uploaded to SVN (trunk + tags/2.1.4).

- Source code: the uncompiled source (src/, package.json, webpack.config.js) is now
  included in the plugin and is public at https://github.com/bPlugins/b-accordion-free.
  Shared dashboard components: https://github.com/bPlugins/bpl-tools. Build steps are
  in the readme ("Source Code" section).
- The block now uses apiVersion 3 and was tested in the iframed editor.
- Added an "External services" section to the readme covering the bPlugins product API,
  template preview images, opt-in usage data (bPlugins/Freemius) and Freemius checkout.

Tested on a clean install with WP_DEBUG enabled and checked with Plugin Check.

Thanks,
bPlugins
```
