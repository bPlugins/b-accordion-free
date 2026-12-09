# B Accordion (free)

A Gutenberg block that shows content as collapsible sections: FAQs, documentation, product details. Vertical and horizontal layouts, three themes, optional FAQ schema.

- WordPress.org listing text: [readme.txt](readme.txt)
- Product page: https://bplugins.com/products/b-accordion/
- Live demo: https://bblockswp.com/demo/b-accordion-all-demo/
- Repository: https://github.com/bPlugins/b-accordion-free

This file is for developers. It is not shipped to WordPress.org (see [.distignore](.distignore)).

---

## 1. Quick start

### What you need

- A local WordPress site (6.5+), PHP 7.4+
- Node.js 18+ and npm
- WP-CLI, only for the translation scripts

### Setup

The plugin's source imports shared components from `../bpl-tools`, so **bpl-tools must sit next to the plugin folder**, checked out at the version this release uses (the tag is in [.bpl-tools-ref](.bpl-tools-ref), currently `v2.0.1`):

```
wp-content/plugins/
├── b-accordion/      ← this plugin
└── bpl-tools/        ← shared components, at tag v2.0.1
```

```bash
cd wp-content/plugins
git clone https://github.com/bPlugins/b-accordion-free.git b-accordion
git clone --branch v2.0.1 https://github.com/bPlugins/bpl-tools.git

cd b-accordion
npm install
npm start          # watch mode while developing
```

Then activate **Accordion** in WP Admin → Plugins and add the **B Accordion** block in any post.

### npm scripts

| Command | What it does |
|---|---|
| `npm start` | Builds into `build/` and rebuilds on every save |
| `npm run build` | Production build into `build/` |
| `npm run lint` | ESLint on `src/` |
| `npm run i18n` | Regenerates `languages/b-accordion.pot` (+ JSON, MO) — needs WP-CLI |
| `npm run plugin-zip` | Makes an installable zip |
| `npm run bundle` | lint → build → i18n → zip, in one go |

Build options for slow or low-memory machines: `DISABLE_ESLINT=true npm run build` skips ESLint, `LOW_MEM=true npm run build` builds one file at a time. (Bash / Git Bash syntax; in PowerShell use `$env:LOW_MEM="true"; npm run build`.)

> `build/` is committed. After changing anything in `src/`, run `npm run build` and commit `build/` too, or the site will keep running the old code.

---

## 2. Folder structure

```
b-accordion/
├── index.php                  Plugin header + bootstrap (constants, loads includes)
├── accordion-block.php        Registers the block; prints the Google Fonts flag for JS
├── uninstall.php              Clean-up when the plugin is deleted
├── includes/
│   ├── class_babPlugin.php    Loads the other classes; shortcode; admin/editor asset enqueue
│   ├── class_babAdmin.php     "Accordion" post type, "Demo & Help" menu, shortcode column
│   ├── class_babAjax.php      AJAX: enable/disable blocks list
│   ├── class_babOptions.php   Settings (Google Fonts, delete data on uninstall) + their AJAX
│   └── class_babBlockCategory.php   "B Accordion" category in the block inserter
├── src/                       Source (edit here)
│   ├── blocks/accordion/
│   │   ├── block.json         Block name, attributes and defaults, asset files
│   │   ├── index.js           registerBlockType (editor entry)
│   │   ├── view.js            Front-end entry: renders the accordion with React
│   │   ├── render.php         Server render: sanitizes attributes, prints a <div data-attributes>
│   │   ├── Components/
│   │   │   ├── Backend/       Editor UI (Edit.js, sidebar Settings: General / Style / items)
│   │   │   └── Common/        Shared by editor + front end: themes, Style.js (CSS), Schema.js
│   │   ├── utils/             Options, icons, defaults, themes list
│   │   └── Shortcode/         JS/CSS for the shortcode copy box in the post list
│   └── Admin/                 "Demo & Help" dashboard (React, uses bpl-tools/Admin pages)
├── build/                     Compiled output (generated, but committed)
├── assets/js/zebra_accordion.min.js   Third-party accordion script (LGPL-3.0)
└── languages/b-accordion.pot  Translation template
```

---

## 3. How it works

### PHP load order

1. WordPress loads `index.php`. It does **nothing yet** except hook `bab_free_bootstrap()` to `plugins_loaded` (priority 1).
2. `bab_free_bootstrap()` returns early if **B Accordion Pro** is running (it checks `BAB_DIR_PATH`, which only Pro defines). Otherwise it defines the `BABF_*` constants and creates `babPlugin`.
3. `babPlugin::pluginsDependency()` loads the files in `includes/` and `accordion-block.php`.
4. On `init`, `accordion-block.php` registers the block from `build/blocks/accordion/block.json`.

Constants (free plugin only):

| Constant | Value |
|---|---|
| `BABF_PLUGIN_VERSION` | Plugin version, used as the asset version |
| `BABF_DIR_PATH` / `BABF_DIR_URL` | Plugin folder path / URL |
| `BABF_ASSETS_DIR` | URL of `assets/` |
| `BABF_PLUGIN_BASENAME` | `b-accordion/index.php` |

### How a block reaches the page

```
Editor (src/blocks/accordion/index.js → Edit.js)
   │  saves only attributes (save() returns null)
   ▼
render.php  → cleans every attribute (wp_kses / sanitize) → <div class="wp-block-bab-accordion" data-attributes="{…}">
   ▼
view.js     → reads data-attributes, renders the theme with React, adds the CSS (Style.js) and FAQ schema (Schema.js)
```

The editor and the front end use the same components from `Components/Common/`, so a design change there shows in both places.

### Themes

The free plugin has three themes: `default`, `themeSix`, `themeOne` (list in [src/blocks/accordion/utils/themes.js](src/blocks/accordion/utils/themes.js)). A block saved with any other theme (for example a Pro theme) is shown as `default`; the saved value is not changed.

### Shortcode

Every accordion saved under **Accordion** in the admin menu (post type `accordion_block`) can be placed anywhere with:

```
[accordion id="123"]       original name, kept for old sites
[bab_accordion id="123"]   same output
```

It prints only the B Accordion blocks of that post, and only if the post is published and not password-protected.

### Data the plugin stores

| Where | Name | What |
|---|---|---|
| Post type | `accordion_block` | Saved accordions (for the shortcode) |
| Option | `bab_options` | `google_fonts` (off by default), `delete_data` (off by default) |
| Option | `bab_disabled_blocks` | Blocks turned off in the dashboard (shared with Pro) |

On delete ([uninstall.php](uninstall.php)): accordions and settings are removed **only** if the admin turned on "Delete plugin data on uninstall", and never while B Accordion Pro is installed.

### AJAX actions (all admin-only, nonce-checked)

| Action | File | Purpose |
|---|---|---|
| `bab_get_blocks` | class_babAjax.php | Read / save the disabled blocks list |
| `bab_save_google_fonts` | class_babOptions.php | Turn Google Fonts on/off |
| `bab_save_uninstall_option` | class_babOptions.php | Turn "delete data on uninstall" on/off |

### JS globals printed by PHP

| Global | Printed by | Meaning |
|---|---|---|
| `babgooglefonts` | accordion-block.php | `true` only when an admin turned Google Fonts on |
| `babgooglefontsurl` | accordion-block.php (editor only) | Link to the Settings page, shown in the Typography panel |

No visitor's browser contacts Google unless `babgooglefonts` is `true`.

---

## 4. Where to change what

| I want to… | Edit |
|---|---|
| Add a new block setting | `block.json` (attribute + default) → control in `Components/Backend/Settings/` → use it in `Components/Common/` |
| Change the design / CSS of a theme | `Components/Common/theme/*.js` and `Components/Common/Style.js` |
| Change what is printed on the front end, or how it is cleaned | `src/blocks/accordion/render.php` |
| Change FAQ schema output | `Components/Common/Schema.js` |
| Change the dashboard (Demo & Help) | `src/Admin/` (texts and links in `src/Admin/utilsData/data.js`) |
| Add a setting on the Settings page | `includes/class_babOptions.php` + `src/Admin/Component/` |
| Change the post type, menu or shortcode column | `includes/class_babAdmin.php` |
| Change the shortcode | `includes/class_babPlugin.php` → `bab_shortcode_handler()` |

When you add a new attribute, always give it a **default** in `block.json`, so blocks saved before the change still work.

---

## 5. Rules for every change

1. **Old users must not break.** Never rename or remove a block attribute, option, post type, or shortcode. Saved blocks from older versions must render the same.
2. **The site must never break.** No PHP fatals, no missing files, no JS errors. Guard every class and function with `class_exists` / `function_exists`.
3. **Never edit `bpl-tools`.** It is shared by many plugins. If something there needs to be different, make a copy inside this plugin (for example under `src/`) and change the copy.
4. **Keep free and Pro apart.** The free plugin uses `BABF_*` constants; Pro uses `BAB_*`. Do not use `BAB_*` names in the free plugin: Pro defines them without checking, and activating Pro while free is active would fail with a fatal error.
5. **Escape and sanitize.** Everything printed goes through `esc_*` / `wp_kses`; everything received goes through `sanitize_*`, a nonce check and `current_user_can()`.
6. **Translatable text** uses the `b-accordion` text domain.

---

## 6. Releasing a new version

1. Update the version number in **all** of these places:
   - `index.php` → `Version:` header and `BABF_PLUGIN_VERSION`
   - `src/blocks/accordion/block.json` → `version`
   - `readme.txt` → `Stable tag:` and a new `= x.y.z - YYYY-MM-DD =` entry under `== Changelog ==`
2. Make sure bpl-tools is clean and at a released tag:
   `bash ../bpl-tools/bin/source-ref.sh check`
3. Build: `npm run lint && npm run build && npm run i18n`
4. Record the bpl-tools version used for the build (updates `.bpl-tools-ref` and the line in `readme.txt`):
   `bash ../bpl-tools/bin/source-ref.sh stamp`
5. Test on a local site (see the checklist below), then commit `build/` with the source.
6. Before pushing: `bash ../bpl-tools/bin/source-ref.sh verify` and, at release, `... confirm`.
7. Push the source to GitHub. `readme.txt` ("Source Code") links reviewers to the repository, so it must hold the code of this release.
8. Upload to WordPress.org SVN. Files listed in [.distignore](.distignore) are left out, including `src/` and the build configuration: the source lives in the GitHub repository.

### Test checklist

- [ ] Fresh install: add the block, change settings, save, check the front end
- [ ] A page saved with the previous version still looks the same
- [ ] `[accordion id="…"]` shortcode works
- [ ] Google Fonts off → nothing loads from `fonts.googleapis.com`; on → chosen font loads
- [ ] With `WP_DEBUG` on: no PHP notices/warnings, no browser console errors
- [ ] Free active → install and activate B Accordion Pro → no error, Pro takes over
- [ ] Deactivate and delete the plugin → accordions are kept (unless "delete data" is on)

---

## 7. Troubleshooting

| Problem | Cause / fix |
|---|---|
| `npm run build` fails with "Module not found: ../bpl-tools/…" | bpl-tools is missing next to the plugin, or at the wrong tag. See [Setup](#setup). |
| Change in `src/` doesn't show on the site | `build/` wasn't rebuilt, or the browser cached the old file. Run `npm run build`, hard-refresh. |
| Build runs out of memory | `LOW_MEM=true DISABLE_ESLINT=true npm run build` |
| Fatal error when activating Pro while free is active | Something in the free plugin uses a `BAB_*` constant. Use `BABF_*` (rule 4). |
| Font chosen in Typography doesn't load | Google Fonts are off by default. Turn on in Accordion → Demo & Help → Settings. |
| `npm run i18n` fails | WP-CLI (`wp`) must be installed and on the PATH. |

---

## License

GPLv3 or later. Bundled: Zebra Accordion 1.3.0 (LGPL-3.0). Details in [readme.txt](readme.txt).
