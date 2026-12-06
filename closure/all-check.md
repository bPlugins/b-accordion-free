# B Accordion: full check against the "All Issues" sheet

Checked: 2026-12-06 · Plugin version 2.1.4 · Sheet: All Issues (31 issues) + bpl-tools tab

Status key: ✅ Solved · ❌ Issue (still open) · ➖ Not found in this plugin · ⚠️ Needs a manual check

## Summary

| # | Sheet issue (short) | Status |
|---|---|---|
| 0 | **Freemius Lite removal (this task)** | ✅ Solved |
| 1 | Remote images / sample media | ❌ Issue |
| 2 | Human-readable source | ⚠️ In place, but `build/` is a dev build again |
| 3 | Google Fonts loaded without consent | ❌ Issue |
| 4 | GPL-incompatible libraries | ➖ Not found |
| 5 | Phoning home (template library) | ➖ Not found |
| 6 | Trialware (free code locked behind Pro) | ➖ Not found |
| 7 | Remote CDN files | ➖ Not found (see #1 for the html5shiv string) |
| 8 | Unused Pro-lock code/CSS | ❌ Issue (small) |
| 9 | Artificially capped analytics | ➖ Not applicable |
| 10 | WP_PLUGIN_DIR / WP_PLUGIN_URL | ➖ Not found |
| 11 | Text domain does not match slug | ❌ Issue |
| 12 | Requires at least / header mismatch | ❌ Issue |
| 13 | Dashboard images from ps.w.org, Freemius pricing | ⚠️ Mostly OK; one readme line missing |
| 14 | Shortcode output not escaped | ➖ Not found |
| 15 | Translation call without domain | ❌ Issue (part of #11) |
| 16 | Missing capability checks | ➖ Not found |
| 17 | Plugin deactivates other plugins | ✅ Solved (Freemius removed) |
| 18 | Outdated 3rd-party libraries | ⚠️ Needs check |
| 19 | Undocumented external services | ❌ Issue |
| 20 | Direct core file loading | ✅ Solved (Freemius removed) |
| 21 | High admin menu position | ➖ Not found |
| 22 | PHP files without ABSPATH guard | ❌ Issue (small) |
| 23 | Redirect after activation / admin assets on every page | ✅ Solved (Freemius removed) |
| 24 | Shortcode shows draft/private/password posts | ❌ Issue (password only) |
| 25 | CSS injection through style values (+ stored XSS) | ❌ Issue (**high**) |
| 26 | Shortcode renders saved content unchecked | ❌ Issue (small) |
| 27 | Requires PHP missing / newer-PHP syntax | ❌ Issue (header only) |
| 28 | Clean activation with WP_DEBUG | ⚠️ Needs manual test |
| 29 | Dashboard demo iframes not documented | ❌ Issue |
| 30 | Readme links return 404 | ✅ No 404 (all 22 links return 200) |
| 31 | Public analytics collector | ➖ Not applicable |
| 32 | CPT `template_lock 'all'` blocks core blocks | ❌ Issue |

---

## 0. Freemius Lite removal ✅ Solved

**Where (what changed):**
- `vendor/` deleted (it only held `vendor/freemius-lite`: opt-in screen, admin notice, telemetry to api.bplugins.com and wp.freemius.com).
- `index.php`: removed the `@fs_free_only` header, the `ba_fs()` function, the Freemius config (id, public key), `fs_lite_dynamic_init()`, `set_basename()` and `do_action('ba_fs_loaded')`.
- `includes/function.php`: `bab_is_premium()` now returns `false` directly (it used to call `ba_fs()->can_use_premium_code()`, which was always false in free).
- `readme.txt`: removed the "Usage data (bPlugins / Freemius) opt-in" external-service section and the Freemius Lite source link, and added a changelog line. The "Freemius Checkout and Licensing" section stays, because the dashboard (bpl-tools Pricing/Activation) still contains checkout code.

**Existing users (no breakage):**
- **Free only:** the block, the `[accordion id=…]` shortcode, the Accordion CPT and the dashboard work as before. `BAB_HAS_PRO` is still defined (`false`), and the dashboard `data-info` keys (`isPremium`, `hasPro`, `licenseActiveNonce`, `nonce`, `action`) are unchanged, so the dashboard JS and bpl-tools needed no change.
- **Free + Pro both active:** WordPress loads `b-accordion` before `b-accordion-pro`. Before, Pro saw the free `ba_fs()` and Freemius-lite deactivated plugins. Now the free plugin boots on `plugins_loaded` (priority 1). If Pro already defined `BAB_DIR_PATH`, the free copy stays idle, so there are no "constant already defined" warnings or duplicate classes. Pro's own guard (`function_exists('ba_fs')`) now sees no free `ba_fs()`, so Pro loads normally with its own Freemius.
- **Leftover options:** `b-accordion-opt_in`, `b-accordion-info-check`, `b-accordion-marketing-allowed`, `b-accordion-redirect` stay in the database. Nothing reads them any more, so they are harmless. `fs_lite_accounts` and `unique_id` are shared with other bPlugins plugins, so **do not delete them**.

**Verified:**
- `php -l` (PHP 8.2) passes on every PHP file.
- No `ba_fs` / `freemius` / `vendor/` reference is left in any PHP file.
- `http://wordpressdev.local/accordion/` renders 29 accordion blocks, with assets from `plugins/b-accordion/`.
- No Freemius markup in the page, and no new `debug.log` entries (WP_DEBUG on).

**Still to test by hand:**
- [ ] Activate Pro next to Free, then open the editor and the front end, and confirm Pro features work.
- [ ] Open the "Demo & Help" dashboard while logged in.

**Optional:** `package.json` still lists the dev dependency `gulp-freemius-deploy`, and the readme has `freemius` in Contributors. Neither ships code. Remove them with `npm uninstall gulp-freemius-deploy` if wanted.

---

## 1. Remote images / sample media ❌ Issue

**Where:**
- `src/blocks/accordion/utils/options.js:18,25,32`: theme-picker preview images load from `templates.bplugins.com`. This is documented in the readme, but the sheet's other plugins fixed the same issue by bundling the images.
- `build/blocks/accordion/index.js`: contains an html5shiv `<script src="https://cdnjs.cloudflare.com/...">` snippet string. It comes from ace-builds / react-ace snippets bundled through a bpl-tools component (the sheet flags the same string in other plugins).

**How to fix:**
- Download the 3 PNGs to `assets/images/` (or `src/.../images/`), `import` them in `options.js`, and remove the readme "bPlugins Templates" section.
- For ace: import only the bpl-tools components the block actually uses (for example `bpl-tools/Components/X` instead of the `bpl-tools/Components` barrel). The code editor and its snippets then drop out of the build. That change is in this plugin's imports, not in bpl-tools.

## 2. Human-readable source ⚠️

**Where:** `src/`, `package.json`, `webpack.config.js` and the readme `== Source Code ==` section are all in place, and the repo links return 200. But `build/` is a **development** build again (built 2026-12-06 08:18):
- `build/blocks/accordion/index.js` is 6.1 MB.
- `.map` files sit next to every build file.

**How to fix:** stop `npm start`, run `npm run build`, delete `build/**/*.map`, then push the same code to `github.com/bPlugins/b-accordion-free` before uploading to SVN.

## 3. Google Fonts without consent ❌ Issue

**Where:**
- Front end: `src/blocks/accordion/Components/Common/Style.js:40-41, 74-75` prints `getTypoCSS(...).googleFontLink`. When a font family is picked, the visitor's browser loads `fonts.googleapis.com` (the link is built in `build/blocks/accordion/view.js`).
- Admin: `build/admin-dashboard.css` line 1 has `@import url(https://fonts.googleapis.com/...Lato...Roboto)`, which comes from `bpl-tools/Admin/style.scss`.
- The readme does not mention Google Fonts.

**How to fix (plugin side; bpl-tools stays unchanged):**
- Front end: remove the two `googleFontLink` lines from `Style.js` (system fonts only), or add "Google Fonts" to the readme's External services with what is sent (visitor IP/user agent), when (only if a font family is picked), and links to Google's Terms and Privacy.
- Dashboard: add a small webpack plugin in `webpack.config.js` that strips the remote `@import`, the same way HTML5 Audio Player's `StripRemoteFontImports` does.

## 4. GPL-incompatible libraries ➖ Not found
Zebra Accordion (LGPL-3.0), lucide-react (ISC), react-router-dom (MIT), immer (MIT) and ace (BSD) are all GPL-compatible. No GSAP or Fancybox.

## 5. Phoning home / Template Library ➖ Not found
No template library. The dashboard's `api.bplugins.com/.../products/{id}` request sends only the product ID and is documented in the readme.

## 6. Trialware ➖ Not found
The block ships only free themes (`utils/themes.js`: default, themeSix, themeOne). Unknown saved themes fall back to Default with no lock. The dashboard lists Pro blocks only as an upsell (`src/Admin/utilsData/blocks.js`); their code is not in free.

## 7. Remote CDN files ➖ Not found
`zebra_accordion.min.js` is loaded locally. The only CDN reference is the html5shiv string in #1.

## 8. Unused Pro-lock code ❌ Issue (small)
**Where:** `src/blocks/accordion/utils/panel/style.scss:12-34`. The `.labelPro` and `.labelProActive` "Pro" badge CSS has no element using it.
**How to fix:** delete those two rules and rebuild. (The dashboard's `isPremium` branches in `src/Admin/Component/App.js:52,61` and `Layout.js:27` were left alone, as asked. They are always false in free.)

## 9. Analytics caps ➖ Not applicable

## 10. WP_PLUGIN_DIR / URL ➖ Not found
The plugin uses `plugin_dir_path()` and `plugin_dir_url()`.

## 11 + 15. Text domain / translation calls ❌ Issue
**Where:** the slug is `b-accordion`, but the JS uses other domains:
- `'accordion'` ×15 (e.g. `Settings/Genaral/Genaral.js:36,38,77`, `utils/options.js:4-5`)
- `'cards-block'` ×3 (`Genaral.js:81,83,89`)
- `'advanced-post-block'` ×2 in the block, plus ×2 in `Shortcode/shortcode.js:9,11`
- `'b-blocks'` ×1 (`Genaral.js:58`)
- no domain ×2: `__('Border')`, `__('Active Border')`

PHP strings that are not translatable: `includes/class_babAdmin.php` (CPT labels, "Demo & Help", "ShortCode", "Date", "Copy To Clipboard") and `class_babPlugin.php` ("Please provide a valid ID.", "Invalid accordion ID."). The `.pot` / `.po` files are named `accordion*` and not `b-accordion*`.

**How to fix:**
- Replace every JS domain with `'b-accordion'`, and wrap the PHP strings in `__( '…', 'b-accordion' )` / `esc_html__()`.
- Rename the `package.json` i18n output to `languages/b-accordion.pot`.

## 12 + 27. Requires at least / Requires PHP ❌ Issue (header)
**Where:** `readme.txt` has `Requires at least: 6.5` and `Requires PHP: 7.4` (both valid), but the `index.php` plugin header has neither. The PHP 7.1+ typed code (`: void`, `?int`) was inside freemius-lite, which is now removed.
**How to fix:** add ` * Requires at least: 6.5` and ` * Requires PHP: 7.4` to the `index.php` header.

## 13. Dashboard images / Freemius pricing ⚠️
**Where:** `src/Admin/utilsData/data.js:60-61,393` loads plugin icons from `ps.w.org`. The Freemius checkout is documented in the readme.
**How to fix:** add `ps.w.org` (plugin icons) to the readme's "WordPress.org Plugin Directory" section.

## 14. Shortcode output escape ➖ Not found
`bab_shortcode_handler()` returns fixed strings or `do_blocks()`, and the admin column uses `esc_attr()`.

## 16. Capability checks ➖ Not found
`class_babAjax.php` checks the nonce and `current_user_can('manage_options')`. The dashboard page checks `manage_options`.

## 17. Deactivating other plugins ✅ Solved
Freemius-lite `set_basename()` called `deactivate_plugins()` on b-accordion / b-accordion-pro. That code was removed with `vendor/` (see #0).

## 18. Outdated libraries ⚠️ Needs check
**Where:** `assets/js/zebra_accordion.min.js` has no version or license header. The ace-builds / react-ace inside `build/blocks/accordion/index.js` come from the bundle (see #1).
**How to fix:** compare against the latest Zebra_Accordion release on GitHub, ship the unminified file with a version/license header, and list the library and version in the readme.

## 19 + 29. Undocumented external services ❌ Issue
**Where:** the readme's External services section is missing:
- the bblockswp.com demo iframes on the dashboard (`src/Admin/utilsData/data.js:305-387`, rendered by bpl-tools `Admin/Demos` as `type: "iframe"`)
- Google Fonts (#3)
- ps.w.org icons (#13)

**How to fix:** add a "bPlugins demo site (bblockswp.com)" section: loaded only when an admin opens the Demos tab, sends the IP and user agent, with Terms and Privacy links. Do the same for Google Fonts if they are kept.

## 20. Direct core file loading ✅ Solved
freemius-lite `FS_Lite.php` did `require_once ABSPATH . 'wp-admin/includes/plugin.php'`. That file was removed with `vendor/`. No other direct core includes remain.

## 21. Admin menu position ➖ Not found
The `accordion_block` CPT sets no `menu_position`, so it uses the WordPress default.

## 22. ABSPATH guard ❌ Issue (small)
**Where:** `build/admin-dashboard.asset.php`, `build/shortcode.asset.php`, `build/blocks/accordion/index.asset.php`, `build/blocks/accordion/view.asset.php`, `dist/editor.asset.php`, `dist/script.asset.php`. The whole `dist/` folder is unused leftovers that nothing loads.
**How to fix:** delete `dist/`. For the generated `*.asset.php` files, add a post-build step that prepends `<?php if ( ! defined( 'ABSPATH' ) ) { exit; }`, or accept them, since they only return an array.

## 23. Activation redirect / admin assets everywhere ✅ Solved
freemius-lite `admin_head()` redirected to the opt-in page after activation (including bulk activation). It also loaded `admin-notice.js` on every admin page and opt-in CSS on `plugins.php`. All of that was removed with `vendor/`. The plugin's own assets load only on the `accordion_block` screens and the dashboard (`class_babPlugin.php:26-46`).

## 24. Shortcode shows protected posts ❌ Issue (password only)
**Where:** `includes/class_babPlugin.php:64-71`. It checks `post_status === 'publish'` but not the post password.
**How to fix:** add `|| post_password_required( $post )` to the invalid-ID check.

## 25. CSS injection + stored XSS ❌ Issue (high)
**Where:**
- `src/blocks/accordion/render.php` prints all attributes as JSON with no server-side sanitizing.
- `view.js` then injects color, size and typography values unchecked into `<style>` (`Components/Common/Style.js`).
- Item HTML goes into the page unfiltered:
  - `Accordions.js:10,74`, `theme/ThemeFive.js:108`, `theme/ThemeSix.js:110`: `dangerouslySetInnerHTML` on `accordion.title` and `content`
  - `theme/Default.js:20`: `innerHTML = renderToString(...)`
  - `Common/Schema.js:3`: `innerHTML` on a detached `div`, which still runs `<img onerror>`

  A Contributor or Author without `unfiltered_html` can save `<img src=x onerror=…>` in an accordion item, and it runs for every visitor.

**How to fix:**
- In `render.php`, before `wp_json_encode`, run `wp_kses_post()` on every `accordions[*].title` and `content`, and `sanitize_hex_color()` or a strict regex on color and size values.
- In `Schema.js`, replace `innerHTML` with `new DOMParser().parseFromString(html, 'text/html').body.textContent` (DOMParser does not run scripts).

## 26. Shortcode renders saved content unchecked ❌ Issue (small)
**Where:** `includes/class_babPlugin.php:74`: `do_blocks( $post->post_content )` renders the whole post.
**How to fix:** run `parse_blocks()` and render only `bab/accordion` blocks with `render_block()`.

## 28. Clean activation with WP_DEBUG ⚠️ Needs manual test
Front-end load produced no `debug.log` entries. Activation was not tested on a fresh site.
**How to test:** fresh WordPress with WP_DEBUG and WP_DEBUG_LOG on. Upload the built zip, activate it, then open the editor, the front end and the dashboard. `debug.log` and the console must stay empty.

## 30. Readme 404 links ✅ No 404
All 22 readme links were checked with curl and return HTTP 200.

## 31. Analytics collector ➖ Not applicable

## 32. CPT template_lock ❌ Issue
**Where:**
- `includes/class_babAdmin.php:36-37`: `'template' => [['bab/accordion']]`, `'template_lock' => 'all'`
- `class_babAdmin.php:46-53`: `bab_allowed_block_types()` allows only `bab/accordion`

This is the same pattern the reviewer flagged in the Viewer and Radio post types.

**How to fix:**
- Remove `template_lock` (keep `template`, so a new post still starts with the accordion block) and remove the `allowed_block_types_all` filter.
- Combine with #26, so the shortcode still prints only the accordion block.

---

## Next steps (in order)
1. Fix #25 (security) first, then #3, #19/#29, #11, #12, #24, #26, #32, #8, #22, #1.
2. `npm run build` (production), delete `.map` files (#2).
3. Run Plugin Check. Do the manual tests in #0 and #28.
4. Per the sheet's guideline: re-check the fixes with another AI model, then commit and push to GitHub and SVN.
