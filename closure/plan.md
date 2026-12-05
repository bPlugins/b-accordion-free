# B Accordion: WordPress.org closure fix plan

Review ID: `GUIDELINES ❗SRC b-accordion/bplugins/4Dec26/T1 4Dec26/4.5A1`
Closed: 2026-12-04 · Deadline to pass re-review: about 2027-02-02 (60 days)
Current live version: 2.1.3 → ship as **2.1.4**

---

## 1. Why the plugin was closed

### 1.1 Main violation: no human-readable source (Guideline 4)

**Root cause (verified against SVN):** every version in SVN, from `tags/1.0.8` through `tags/2.1.3` and `trunk`, ships only:

```
accordion-block.php  assets/  build/  dist/  includes/  index.php  languages/  readme.txt  vendor/
```

There is **no `src/`, `package.json` or `webpack.config.js`** in SVN. The source exists locally in `b-accordion-free/src/`, but the release package leaves it out. The readme doesn't link to a public repo either. Reviewers see only minified `build/*.js`.

**Second cause (the hidden one):** the admin dashboard doesn't build from this plugin alone. `src/Admin/Dashboard.js` and `src/Admin/Component/App.js` import a sibling folder that sits outside the plugin:

```js
import DealPage from '../../../bpl-tools/Admin/DealPage';
import Pricing  from '../../../../bpl-tools/Admin/Pricing';
// + Blocks, Demos, FeatureCompare, Activation, OurPlugins, Welcome, Header ...
```

`build/admin-dashboard.js.map` confirms that about 30 modules come from `../bpl-tools/...`, including all the `fetch('https://api.bplugins.com/...')` calls. **Even if we add `src/`, the dashboard source would still be incomplete** unless bpl-tools is also included or linked. bpl-tools is public at https://github.com/bPlugins/bpl-tools (GPL-2.0, HTTP 200). `github.com/bPlugins/b-accordion` does **not** exist (404).

Files flagged, and where their source lives:

| Shipped (minified) | Source |
|---|---|
| `build/admin-dashboard.js` / `.css` | `src/Admin/**` + `../bpl-tools/Admin/**`, `../bpl-tools/Components/Button`, `../bpl-tools/hooks/useWPAjax.js`, `../bpl-tools/utils/**` |
| `build/shortcode.js` / `.css` | `src/blocks/accordion/Shortcode/shortcode.js` + `shortcode.scss` |
| `build/blocks/accordion/*` (not flagged yet, but same problem) | `src/blocks/accordion/**` |

Other minified files that will be flagged at re-review, because the team re-checks the whole plugin:

| File | Problem | Fix |
|---|---|---|
| `assets/js/zebra_accordion.min.js` | 3rd-party lib, minified only | Add the unminified `zebra_accordion.js` next to it, or link https://github.com/stefangabos/Zebra_Accordion in the readme |
| `vendor/freemius-lite/build/*.js, *.css` | our SDK, minified, no source in plugin | Ship the freemius-lite `src/` or link its public repo in the readme |
| `../bpl-tools/Admin/lib/fs.js` (bundled) | Freemius checkout lib, already minified in bpl-tools | Name it in the readme with its upstream (Freemius checkout JS) |

### 1.2 Technical issue: block apiVersion 2 → 3 (WP 7.0 requirement)

All 7 `block.json` files use `"apiVersion": 2`:

- `src/blocks/accordion/block.json:2` (the only free block shipped to wp.org)
- `src/blocks/accordion-parent/block.json:3`, `circle-accordion`, `magnetic-accordion`, `nested-accordion`, `steps`, `tabs` (Pro only, but fix them all to keep things consistent)

### 1.3 Technical issue: undocumented external services

`readme.txt` has no `== External services ==` section. These calls are shipped:

| Service | Where | Data sent | When |
|---|---|---|---|
| **bPlugins product API** `https://api.bplugins.com/wp-json/bpl/v1/products/{id}` | `bpl-tools/Admin/Pricing/index.js:63`, `FeatureCompare/index.js:33`, `DealPage/index.js:103` | Product ID only (GET) | When an admin opens the Pricing / Feature Compare / Deal page in the dashboard |
| **bPlugins / Freemius-lite telemetry** `https://api.bplugins.com/wp-json/freemius/v1/middleware/` and `.../data/v1/accept-data`, `https://wp.freemius.com/action/service/user/install/` | `vendor/freemius-lite/inc/Base/Freemius_Lite.php:7`, `FSActivate.php:6-7` | Site URL, site title, PHP version, plugin version, language, admin email/name (on opt-in) | Only after the admin opts in through the opt-in form. **Not flagged this time, but it's the same rule. Disclose it now.** |
| **templates.bplugins.com** images | `src/blocks/accordion/utils/options.js:23-80` | Visitor IP / user agent (image request) | When the editor shows the theme picker |
| **Freemius checkout / license** links | `bpl-tools/Admin/Activation/index.js`, `FSCheckoutForm` | Purchase/licence data entered by the user | Only on user action |
| WordPress.org plugin API | `bpl-tools/Admin/OurPlugins/index.js:182` | none | Exempt, per the reviewer |

---

## 2. Fix steps

### Step 1: Make the source public and complete (main fix)

Do **both** A and B. That's the safest route, and reviewers accept it.

**A. Ship the source inside the plugin (SVN)**

1. Add to the release package:
   - `src/` (only the free parts: `src/Admin/`, `src/blocks/accordion/`; the `@fs_premium_only` header already strips the pro block folders)
   - `package.json`, `package-lock.json`, `webpack.config.js`, `.eslintrc.js`
2. Fix the `bpl-tools` dependency so the source is self-contained. Pick one:
   - **(Recommended)** Copy the used bpl-tools files into the plugin, e.g. `src/bpl-tools/` (Admin/Activation, Blocks, DealPage, Demos, FeatureCompare, Header, OurPlugins, Overview, Pricing, Welcome, lib, utils, Components/Button, hooks/useWPAjax.js, utils/*), and change the imports from `../../../bpl-tools/...` to `../bpl-tools/...`. Optionally add a webpack alias `'bpl-tools': path.resolve(__dirname, 'src/bpl-tools')`.
   - Or: add bpl-tools as an npm/git dependency (`"bpl-tools": "github:bPlugins/bpl-tools"`) and import from `bpl-tools/Admin/...`.
3. Find out why `src/` was never packaged (every SVN tag since 1.0.8 lacks it). Note: `wp-scripts plugin-zip` excludes `src/` by default. If the zip comes from that or from the Freemius deploy, add a `"files"` list to `package.json` (or the gulp/Freemius deploy config) that includes `src/`, `package.json` and `webpack.config.js`.
4. Add the unminified `assets/js/zebra_accordion.js` and the freemius-lite source (or links, see B).
5. Keep `.map` files out of the package (optional). They don't count as source.

**B. Public repository + readme section**

1. Create a public GitHub repo, e.g. `https://github.com/bPlugins/b-accordion`, with the free source plus build instructions. Make sure it's **public**: the reviewer will open it.
2. Add this to `readme.txt` (after Description, before Installation):

```
== Source Code & Build ==

This plugin's JavaScript and CSS are compiled with @wordpress/scripts (webpack).
The full, human-readable source is included in the plugin's `src/` folder and is
also available publicly at: https://github.com/bPlugins/b-accordion

Shared admin dashboard components (bpl-tools): https://github.com/bPlugins/bpl-tools
Zebra Accordion library: https://github.com/stefangabos/Zebra_Accordion
Freemius Lite SDK source: <public link>

To build:
1. Install Node.js 18+ and npm.
2. Run `npm install`
3. Run `npm run build` (output goes to /build)
```

### Step 2: Bump apiVersion to 3

1. In all `src/blocks/*/block.json`, set `"apiVersion": 3`.
2. Rebuild (`npm run build`) so `build/blocks/*/block.json` update too.
3. Check the editor in the iframe (apiVersion 3 always renders inside an iframe):
   - `src/blocks/accordion/Components/Common/Schema.js:35-42` uses the global `document` (it adds FAQ schema to `document.head`). In the editor that's the parent document. This is harmless, but better to skip schema injection in the editor or use `ownerDocument`.
   - `Settings/Panel/TinyEditor.js:62,78` uses `window.tinymce`. It's in the sidebar (parent frame), so it should be OK. Test it.
   - `Common/animation/animaton.js` uses `window.getComputedStyle(el)`. Change to `el.ownerDocument.defaultView.getComputedStyle(el)` to be iframe-safe.
   - `zebra_accordion` / jQuery: confirm the scripts load **inside** the editor iframe (they're registered through `block.json` `editorScript`/`viewScript`, and the iframe only gets assets declared in block.json or `enqueue_block_assets`).
   - The editor CSS (`editorStyle`) must style the iframe content. Verify there are no unstyled blocks.

### Step 3: Document external services in readme.txt

Add this section:

```
== External services ==

This plugin connects to the following external services:

= bPlugins Product API =
Used on the plugin's admin dashboard (Pricing, Feature Comparison and Deal pages) to
show current plan prices and features. When an administrator opens one of these pages,
the plugin sends a request containing only the product ID to
https://api.bplugins.com/wp-json/bpl/v1/products/{id}. No personal or site data is sent.
Provided by bPlugins: Terms https://bplugins.com/terms-and-conditions/ ,
Privacy https://bplugins.com/privacy-policy/

= bPlugins / Freemius usage data (opt-in only) =
If, and only if, the administrator clicks "Allow & Continue" on the opt-in notice,
the plugin sends the site URL, site title, admin name and email, WordPress/PHP/plugin
version and language to https://api.bplugins.com (relayed to Freemius,
https://wp.freemius.com) to provide updates, security notices and support.
Nothing is sent if the user skips the opt-in.
bPlugins: Terms https://bplugins.com/terms-and-conditions/ , Privacy https://bplugins.com/privacy-policy/
Freemius: Terms https://freemius.com/terms/ , Privacy https://freemius.com/privacy/

= bPlugins Templates (theme preview images) =
The block's theme picker in the editor loads preview images from
https://templates.bplugins.com. The image request sends the visitor's IP address and
browser user agent, as with any image. Only shown inside the block editor.
Terms/Privacy: same bPlugins links as above.

= Freemius Checkout / Licensing =
When an administrator chooses to buy or activate a Pro licence from the dashboard, the
Freemius checkout/licensing service is loaded and receives the data the user enters.
Freemius: Terms https://freemius.com/terms/ , Privacy https://freemius.com/privacy/
```

**Action:** open every terms/privacy URL above and confirm it exists with real content. The reviewer will check them. Adjust the URLs if bplugins.com uses different paths.

Optional hardening (recommended): bundle the 8 template preview PNGs in `assets/images/` instead of loading them from `templates.bplugins.com`. That removes one external service entirely.

### Step 4: Readme/header cleanup (cheap, avoids new flags)

- `readme.txt` line 1 says `=== Accordion – ... ===` while the plugin header says `Plugin Name: Accordion Free`. Make them consistent.
- Fix the FAQ typo `es. You can use multiple...` → `Yes. ...`
- Remove the duplicate `1.0.6` changelog entry.
- `index.php:22`: `BAB_PLUGIN_VERSION` uses `$_SERVER['HTTP_HOST']` unsanitized. Wrap it in `sanitize_text_field( wp_unslash( ... ) )` or drop the localhost trick.
- Bump `Version: 2.1.4` in `index.php` (and the `2.1.3` fallback constant on line 22). Set `Stable tag: 2.1.4` in readme.txt and add a changelog entry.

### Step 5: Full review & test (required by their checklist)

1. Run **Plugin Check** (the plugin-check plugin) on the packaged zip. Fix all errors.
2. Run PHPCS + WPCS on `*.php` and `includes/`.
3. Install the **built zip** on a clean WordPress (latest + 7.0 beta if available) with `WP_DEBUG`, `WP_DEBUG_LOG` and `SCRIPT_DEBUG` set to true:
   - Insert the Accordion block, try all free themes, vertical and horizontal, save, view on the front end
   - Shortcode copy button in admin (`build/shortcode.js`)
   - Dashboard tabs: Welcome, Blocks, Demos, Pricing, Feature Compare, Our Plugins, Deal page
   - Opt-in notice: skip → confirm no outgoing request
   - Check `debug.log` and the browser console: no notices or errors
4. Confirm from a fresh unzip that `npm install && npm run build` reproduces `build/` with no files from outside the plugin folder (proves the source is complete).

### Step 6: Release to SVN

```
svn up
# copy the new package into trunk/ (including src/, package.json, webpack.config.js)
svn add --force trunk
svn cp trunk tags/2.1.4
svn ci -m "2.1.4: include source code, apiVersion 3, document external services"
```

Then check https://plugins.svn.wordpress.org/b-accordion/trunk/src/ (it should list folders now, not 404).

### Step 7: Reply to the review email (short)

```
Hi,

Thanks for the review. Version 2.1.4 has been uploaded to SVN (trunk + tags/2.1.4):

- Source: the full uncompiled source (src/, package.json, webpack.config.js) is now
  included in the plugin and published at https://github.com/bPlugins/b-accordion.
  Shared dashboard components come from https://github.com/bPlugins/bpl-tools and are
  also included under src/. Build steps are in the readme ("Source Code & Build").
- All blocks now use apiVersion 3 and were tested in the iframed editor.
- Added an "External services" section to the readme covering the bPlugins product API,
  the opt-in usage data (bPlugins/Freemius) and the template preview images.

Tested on a clean install with WP_DEBUG enabled and checked with Plugin Check.

Thanks,
bPlugins
```

---

## 3. Checklist

- [ ] Create public repo `bPlugins/b-accordion` (free source + README build steps)
- [ ] Bring bpl-tools into `src/` (or as a dependency); update imports; build works standalone
- [ ] Release package includes `src/`, `package.json`, `package-lock.json`, `webpack.config.js`
- [ ] Unminified `zebra_accordion.js` added, or its source linked
- [ ] Freemius-lite source included or linked
- [ ] `readme.txt`: `== Source Code & Build ==` section
- [ ] All `block.json` → `"apiVersion": 3`; rebuild; iframe editor tested
- [ ] `readme.txt`: `== External services ==` section; all ToS/privacy links verified
- [ ] Readme name/typo/changelog cleanup; `$_SERVER['HTTP_HOST']` sanitized
- [ ] Version 2.1.4 in header + constant; Stable tag 2.1.4; changelog
- [ ] Plugin Check + PHPCS clean
- [ ] Clean-install test with WP_DEBUG; no notices or console errors
- [ ] SVN trunk + tags/2.1.4 committed; `trunk/src/` visible
- [ ] Reply to the review email

## 4. Prevent this in other bPlugins plugins

The same build pattern (sibling `../bpl-tools` imports, packages without `src/`) is probably used in other bPlugins wp.org plugins. Audit each plugin's SVN trunk for a `src/` folder and a source link in the readme before their next review.
