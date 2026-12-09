
import { __ } from '@wordpress/i18n';

// Plugin logo is bundled with the plugin (not loaded from ps.w.org).
import pluginLogo from "../images/icon-128x128.png";

const slug = "b-accordion";

// Dashboard hero banner — self-contained inline SVG (vector, crisp at any
// DPI). 900x560 dark
// gradient layout: brand name + feature pills + stats on the left, browser
// mockup with live accordion items, theme swatches & feature cards on the
// right. Rendered as an <img> so it scales to cover the dashboard banner box.
const dashboardThumbnailSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 560" width="900" height="560" fill="none" font-family="-apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" role="img" aria-label="B-Accordion — flexible accordion layouts for WordPress"><defs><linearGradient id="bg" x1="0" y1="0" x2="900" y2="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0B1030"/><stop offset="0.55" stop-color="#160C3E"/><stop offset="1" stop-color="#0A0922"/></linearGradient><radialGradient id="glow" cx="0" cy="0" r="1" gradientTransform="translate(760 70) rotate(120) scale(340)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#6155F5" stop-opacity="0.45"/><stop offset="1" stop-color="#6155F5" stop-opacity="0"/></radialGradient><linearGradient id="accent" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6155F5"/><stop offset="1" stop-color="#E052A0"/></linearGradient><linearGradient id="numG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C6C0FF"/></linearGradient><linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151A44"/><stop offset="1" stop-color="#0F1234"/></linearGradient></defs><!-- backdrop --><rect x="0" y="0" width="900" height="560" rx="28" fill="url(#bg)"/><rect x="0" y="0" width="900" height="560" rx="28" fill="url(#glow)"/><rect x="0.75" y="0.75" width="898.5" height="558.5" rx="27.25" stroke="#FFFFFF" stroke-opacity="0.08"/><!-- ============ LEFT PANEL ============ --><!-- top badge --><rect x="48" y="44" width="176" height="34" rx="17" fill="#6155F5" fill-opacity="0.16" stroke="#8B7FFF" stroke-opacity="0.35"/><rect x="59" y="53" width="16" height="16" rx="4" fill="#8B7FFF"/><rect x="62.5" y="56.5" width="9" height="2.4" rx="1.2" fill="#FFFFFF"/><rect x="62.5" y="61" width="9" height="2.4" rx="1.2" fill="#FFFFFF" fill-opacity="0.7"/><text x="85" y="66" font-size="12" font-weight="700" letter-spacing="1.5" fill="#C9C3FF">ACCORDION BLOCK</text><!-- title --><text x="47" y="132" font-size="47" font-weight="800" fill="#FFFFFF" letter-spacing="-0.5">B-Accordion</text><text x="49" y="162" font-size="15" font-weight="500" fill="#A6ADD6">Flexible · Responsive · Lightweight</text><rect x="49" y="176" width="120" height="4" rx="2" fill="url(#accent)"/><!-- feature pills --><!-- row 1 --><g><rect x="48" y="200" width="158" height="40" rx="12" fill="#FFFFFF" fill-opacity="0.06" stroke="#FFFFFF" stroke-opacity="0.10"/><rect x="59" y="210" width="20" height="20" rx="6" fill="#6155F5"/><rect x="63" y="214" width="5" height="5" rx="1" fill="#fff"/><rect x="70" y="214" width="5" height="5" rx="1" fill="#fff"/><rect x="63" y="221" width="5" height="5" rx="1" fill="#fff"/><rect x="70" y="221" width="5" height="5" rx="1" fill="#fff"/><text x="88" y="225" font-size="12.5" font-weight="600" fill="#E9EAF8">Gutenberg Block</text></g><g><rect x="214" y="200" width="158" height="40" rx="12" fill="#FFFFFF" fill-opacity="0.06" stroke="#FFFFFF" stroke-opacity="0.10"/><rect x="225" y="210" width="20" height="20" rx="6" fill="#3BC5E8"/><path d="M231 216 l-3 4 l3 4 M239 216 l3 4 l-3 4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="254" y="225" font-size="12.5" font-weight="600" fill="#E9EAF8">Shortcode</text></g><!-- row 2 --><g><rect x="48" y="252" width="158" height="40" rx="12" fill="#FFFFFF" fill-opacity="0.06" stroke="#FFFFFF" stroke-opacity="0.10"/><rect x="59" y="262" width="20" height="20" rx="6" fill="#E052A0"/><circle cx="66" cy="269" r="2.4" fill="#fff"/><circle cx="72" cy="267" r="2.4" fill="#fff" fill-opacity="0.85"/><circle cx="70" cy="274" r="2.4" fill="#fff" fill-opacity="0.7"/><text x="88" y="277" font-size="12.5" font-weight="600" fill="#E9EAF8">3 Themes</text></g><g><rect x="214" y="252" width="158" height="40" rx="12" fill="#FFFFFF" fill-opacity="0.06" stroke="#FFFFFF" stroke-opacity="0.10"/><rect x="225" y="262" width="20" height="20" rx="6" fill="#38A390"/><circle cx="233" cy="270" r="3.6" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M236 273 l3 3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><text x="254" y="277" font-size="12.5" font-weight="600" fill="#E9EAF8">FAQ Schema</text></g><!-- row 3 --><g><rect x="48" y="304" width="158" height="40" rx="12" fill="#FFFFFF" fill-opacity="0.06" stroke="#FFFFFF" stroke-opacity="0.10"/><rect x="59" y="314" width="20" height="20" rx="6" fill="#E08A3C"/><circle cx="65" cy="319" r="2" fill="#fff"/><path d="M65 321 v6" stroke="#fff" stroke-width="1.5"/><circle cx="65" cy="329" r="2" fill="#fff"/><path d="M68 319 h6 M68 329 h5" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><text x="88" y="329" font-size="12.5" font-weight="600" fill="#E9EAF8">Horizontal</text></g><g><rect x="214" y="304" width="158" height="40" rx="12" fill="#FFFFFF" fill-opacity="0.06" stroke="#FFFFFF" stroke-opacity="0.10"/><rect x="225" y="314" width="20" height="20" rx="6" fill="#4C7EF3"/><rect x="229" y="316" width="5" height="4" rx="1" fill="#fff"/><rect x="235" y="316" width="5" height="4" rx="1" fill="#fff" fill-opacity="0.7"/><rect x="229" y="322" width="12" height="6" rx="1.5" fill="#fff" fill-opacity="0.85"/><text x="254" y="329" font-size="12.5" font-weight="600" fill="#E9EAF8">Custom Icons</text></g><!-- stats --><text x="48" y="392" font-size="30" font-weight="800" fill="url(#numG)">3</text><text x="48" y="410" font-size="11" font-weight="500" fill="#8890BC">Beautiful Themes</text><text x="176" y="392" font-size="30" font-weight="800" fill="url(#numG)">2</text><text x="176" y="410" font-size="11" font-weight="500" fill="#8890BC">Layout Modes</text><text x="278" y="392" font-size="30" font-weight="800" fill="url(#numG)">100%</text><text x="278" y="410" font-size="11" font-weight="500" fill="#8890BC">Responsive</text><!-- small pills --><rect x="48" y="428" width="164" height="30" rx="15" fill="#FFFFFF" fill-opacity="0.05" stroke="#FFFFFF" stroke-opacity="0.08"/><text x="66" y="447" font-size="11.5" font-weight="600" fill="#B9BEE0">Unlimited Accordions</text><rect x="220" y="428" width="100" height="30" rx="15" fill="#FFFFFF" fill-opacity="0.05" stroke="#FFFFFF" stroke-opacity="0.08"/><text x="236" y="447" font-size="11.5" font-weight="600" fill="#B9BEE0">SEO Ready</text><!-- mini performance bars --><text x="48" y="484" font-size="10.5" font-weight="600" letter-spacing="0.5" fill="#6B72A0">FAST &amp; LIGHTWEIGHT</text><rect x="48" y="492" width="14" height="18" rx="3" fill="#6155F5" fill-opacity="0.55"/><rect x="68" y="500" width="14" height="10" rx="3" fill="#6155F5" fill-opacity="0.4"/><rect x="88" y="488" width="14" height="22" rx="3" fill="#8B7FFF" fill-opacity="0.6"/><rect x="108" y="496" width="14" height="14" rx="3" fill="#6155F5" fill-opacity="0.45"/><rect x="128" y="483" width="14" height="27" rx="3" fill="#E052A0" fill-opacity="0.55"/><rect x="148" y="498" width="14" height="12" rx="3" fill="#6155F5" fill-opacity="0.4"/><!-- ============ RIGHT PANEL — browser mockup ============ --><rect x="452" y="44" width="400" height="472" rx="20" fill="url(#win)" stroke="#FFFFFF" stroke-opacity="0.08"/><!-- window header --><circle cx="474" cy="66" r="5" fill="#ED6A5E"/><circle cx="490" cy="66" r="5" fill="#F5BF4F"/><circle cx="506" cy="66" r="5" fill="#61C554"/><rect x="540" y="55" width="292" height="22" rx="11" fill="#FFFFFF" fill-opacity="0.06"/><text x="686" y="70" font-size="11" fill="#8A91B8" text-anchor="middle">yoursite.com/accordion</text><line x1="452" y1="90" x2="852" y2="90" stroke="#FFFFFF" stroke-opacity="0.06"/><!-- active (expanded) item --><rect x="472" y="104" width="360" height="82" rx="12" fill="#241C66" stroke="#6155F5" stroke-opacity="0.6"/><rect x="472" y="104" width="5" height="82" rx="2.5" fill="#8B7FFF"/><text x="492" y="130" font-size="13.5" font-weight="700" fill="#FFFFFF">How do I add an accordion block?</text><path d="M812 122 l6 7 l6 -7" stroke="#8B7FFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="492" y="144" width="296" height="8" rx="4" fill="#FFFFFF" fill-opacity="0.20"/><rect x="492" y="160" width="248" height="8" rx="4" fill="#FFFFFF" fill-opacity="0.12"/><!-- collapsed items --><g><rect x="472" y="200" width="360" height="50" rx="12" fill="#FFFFFF" fill-opacity="0.04" stroke="#FFFFFF" stroke-opacity="0.06"/><text x="492" y="230" font-size="12.5" font-weight="500" fill="#C9CDE8">Can I use it for FAQ sections?</text><rect x="702" y="215" width="54" height="20" rx="10" fill="#6155F5" fill-opacity="0.22"/><text x="729" y="229" font-size="10.5" font-weight="600" fill="#B7AEFF" text-anchor="middle">FAQ</text><path d="M806 220 l6 5 l-6 5" stroke="#7A82AE" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g><g><rect x="472" y="260" width="360" height="50" rx="12" fill="#FFFFFF" fill-opacity="0.04" stroke="#FFFFFF" stroke-opacity="0.06"/><text x="492" y="290" font-size="12.5" font-weight="500" fill="#C9CDE8">Supports horizontal layout?</text><rect x="686" y="275" width="70" height="20" rx="10" fill="#E052A0" fill-opacity="0.20"/><text x="721" y="289" font-size="10.5" font-weight="600" fill="#F19BCB" text-anchor="middle">Layout</text><path d="M806 280 l6 5 l-6 5" stroke="#7A82AE" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g><g><rect x="472" y="320" width="360" height="50" rx="12" fill="#FFFFFF" fill-opacity="0.04" stroke="#FFFFFF" stroke-opacity="0.06"/><text x="492" y="350" font-size="12.5" font-weight="500" fill="#C9CDE8">Is Schema included for SEO?</text><rect x="694" y="335" width="62" height="20" rx="10" fill="#3BC5E8" fill-opacity="0.20"/><text x="725" y="349" font-size="10.5" font-weight="600" fill="#93DCF0" text-anchor="middle">Schema</text><path d="M806 340 l6 5 l-6 5" stroke="#7A82AE" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g><!-- theme swatches --><text x="472" y="396" font-size="11" font-weight="600" letter-spacing="0.4" fill="#7B82AB">3 BEAUTIFUL THEMES</text><rect x="472" y="404" width="52" height="30" rx="8" fill="#4C7EF3"/><rect x="532" y="404" width="52" height="30" rx="8" fill="#E052A0"/><rect x="592" y="404" width="52" height="30" rx="8" fill="#3BC5E8"/><!-- feature cards --><rect x="472" y="450" width="174" height="52" rx="12" fill="#FFFFFF" fill-opacity="0.05" stroke="#FFFFFF" stroke-opacity="0.08"/><rect x="486" y="464" width="24" height="24" rx="7" fill="#E052A0" fill-opacity="0.22"/><circle cx="494" cy="476" r="2" fill="#F19BCB"/><path d="M494 478 v5" stroke="#F19BCB" stroke-width="1.6"/><circle cx="494" cy="484" r="1.6" fill="#F19BCB"/><path d="M497 476 h5 M497 483 h4" stroke="#F19BCB" stroke-width="1.6" stroke-linecap="round"/><text x="520" y="472" font-size="12" font-weight="700" fill="#EDEEF9">Two Layouts</text><text x="520" y="488" font-size="10" fill="#8890BC">Vertical &amp; Horizontal</text><rect x="658" y="450" width="174" height="52" rx="12" fill="#FFFFFF" fill-opacity="0.05" stroke="#FFFFFF" stroke-opacity="0.08"/><rect x="672" y="464" width="24" height="24" rx="7" fill="#6155F5" fill-opacity="0.24"/><path d="M681 470 q3 -4 6 0 q-3 4 -6 8 q-3 -4 -6 -8 q3 -4 6 0" fill="#B7AEFF" transform="translate(3 3) scale(0.75)"/><text x="706" y="472" font-size="12" font-weight="700" fill="#EDEEF9">Smooth Animation</text><text x="706" y="488" font-size="10" fill="#8890BC">Clean transitions</text></svg>`;

const dashboardThumbnail = `data:image/svg+xml,${encodeURIComponent(dashboardThumbnailSvg)}`;

export const gutenbergTabIcon = (
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'>
    <rect x='3' y='3' width='7' height='7' rx='1' />
    <rect x='14' y='3' width='7' height='7' rx='1' />
    <rect x='3' y='14' width='7' height='7' rx='1' />
    <rect x='14' y='14' width='7' height='7' rx='1' />
  </svg>
);

export const shortcodeTabIcon = (
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'>
    <polyline points='16 18 22 12 16 6' />
    <polyline points='8 6 2 12 8 18' />
  </svg>
);

export const elementorTabIcon = (
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'>
    <rect x='3' y='3' width='18' height='18' rx='2' />
    <line x1='9' y1='7' x2='9' y2='17' />
    <line x1='14' y1='7' x2='17' y2='7' />
    <line x1='14' y1='12' x2='17' y2='12' />
    <line x1='14' y1='17' x2='17' y2='17' />
  </svg>
);

export const dashboardInfo = (info) => {
    const { version, adminUrl = '', nonce, action, googleFonts = false, deleteDataOnUninstall = false, settingsNonce = '' } = info;

    const adminBase = adminUrl ? adminUrl : 'wp-admin/';
    const cleanAdminUrl = adminBase.endsWith('/') ? adminBase : `${adminBase}/`;

    return {
        name: 'B-Accordion',
        displayName: `B-Accordion - Flexible Accordion Layouts for Content Display.`,
        description:
            "Easily create stylish and fully customizable accordion for your WordPress sites. Perfect for FAQs, toggle sections, or contents organization. Supports responsive design, smoothly, and dynamic content or images as your needed. No coding required—just add, and customization!",
        slug,
        version,
        adminUrl,
        nonce,
        action,
        displayOurPlugins: true,
        media: {
            logo: pluginLogo,
            thumbnail: dashboardThumbnail,
        },
        pages: {
            org: `https://wordpress.org/plugins/${slug}/`,
            landing: `https://bplugins.com/products/${slug}/`,
            pricing: `https://bplugins.com/products/${slug}/pricing/`,
        },
        freemius: {
            product_id: 20276,
            plan_id: 33669,
        },
        startButton: {
            label: "Start Now",
            url: `${cleanAdminUrl}post-new.php?post_type=accordion_block`,
        },
        // Settings page (see includes/class_babOptions.php).
        googleFonts,
        deleteDataOnUninstall,
        // bpl-tools Admin/Settings posts this as `nonce` with its uninstall toggle.
        uninstallNonce: settingsNonce,
        settingsNonce,
    };
};

/**
 * The Settings page (bpl-tools Admin/Settings). Its Danger Zone toggle saves
 * through this action; see babOptions::saveUninstallOption().
 */
export const settingsInfo = {
    ajaxAction: 'bab_save_uninstall_option',
    cleanupItems: [
        __('All accordions (the Accordion post type) and their revisions', 'b-accordion'),
        __('Plugin settings: Google Fonts and disabled blocks', 'b-accordion'),
    ]
};

export const welcomeInfo = () => {

    return {
        keywords: ['Accordion', 'FAQ', 'Toggle', 'Icons', 'Shortcode'],
        keywordsLabel: 'Features',
        gettingStarted: {
            tabs: [
                {
                    key: 'gutenberg',
                    label: 'Gutenberg',
                    icon: gutenbergTabIcon,
                    steps: [
                        {
                            num: 1,
                            title: 'Add the Block',
                            body: 'Open the block editor. Click <strong>+</strong> or type <strong>/Accordion</strong> to add it.',
                            link: { url: `/wp-admin/post-new.php?post_type=accordion_block`, label: 'Open Editor' }
                        },
                        {
                            num: 2,
                            title: 'Configure Layout',
                            body: 'Pick a theme (Default, Theme One or Theme Two) and a vertical or horizontal layout from the sidebar.'
                        },
                        {
                            num: 3,
                            title: 'Publish',
                            body: 'Hit Publish when ready to make your accordion active.'
                        }
                    ]
                },
                {
                    key: 'shortcode',
                    label: 'Shortcode',
                    icon: shortcodeTabIcon,
                    steps: [
                        {
                            num: 1,
                            title: 'Copy Shortcode',
                            body: 'Navigate to Accordion menu, copy the <code>[accordion id="X"]</code> shortcode from the list.'
                        },
                        {
                            num: 2,
                            title: 'Paste Anywhere',
                            body: 'Paste the shortcode in any page, post, or widget area.'
                        },
                        {
                            num: 3,
                            title: 'Save & View',
                            body: 'Save your page and view the beautiful accordion live!'
                        }
                    ]
                },
                {
                    key: 'elementor',
                    label: 'Elementor',
                    icon: elementorTabIcon,
                    steps: [
                        {
                            num: 1,
                            title: 'Copy Shortcode',
                            body: 'Create and configure your accordion, then copy the shortcode <code>[accordion id="POST_ID"]</code> from the list.'
                        },
                        {
                            num: 2,
                            title: 'Open Elementor',
                            body: 'Open any page or post with the Elementor Editor.'
                        },
                        {
                            num: 3,
                            title: 'Add Shortcode Widget',
                            body: 'Search for the <strong>Shortcode</strong> widget in the Elementor panel and drag it to your section.'
                        }
                    ]
                }
            ]
        },
        changelogs: [
            {
                version: "2.1.4 – 8 Dec, 2026",
                type: 'update',
                list: [
                    '<strong>Update:</strong> Block apiVersion 3, works in the iframed editor (WordPress 7.0).',
                    '<strong>Update:</strong> Source code, build steps and external services documented in the readme.',
                    '<strong>Security:</strong> Accordion output and the [accordion] shortcode are sanitized on the server.',
                ],
            },
            {
                version: "2.1.3 – 2 Dec, 2026",
                type: 'new',
                list: [
                    '<strong>New:</strong> Black Friday deal page in the plugin menu.',
                    '<strong>Update:</strong> Black Friday banner and plugins page link now open the deal page and run until December 7, 2026.',
                ],
            },
            {
                version: "2.1.2 – 17 Nov, 2026",
                type: 'new',
                list: [
                    '<strong>Update:</strong> SDK.',
                ],
            },
            {
                version: "2.1.1 – 29 July, 2026",
                type: 'update',
                list: [
                    '<strong>Update:</strong> New blocks in B Accordion Pro: Steps, Magnetic Accordion, Circle Accordion, Tabs, Nested Accordion',
                ],
            },
            {
                version: "2.1.0 – 27 July, 2026",
                type: 'new',
                list: [
                    '<strong>Update:</strong> New blocks in B Accordion Pro: Steps, Magnetic Accordion, Circle Accordion, Tabs, Nested Accordion',
                ],
            },
            {
                version: "2.0.4 – 8 July, 2026",
                type: 'new',
                list: [
                    '<strong>Update:</strong> Admin Dashboard.',
                ],
            },
            {
                version: "2.0.3 – 7 March, 2026",
                type: 'fix',
                list: [
                    '<strong>Fix:</strong> Security & Standards: Added direct file access protection (ABSPATH check) in PHP files.',
                    '<strong>Improvement:</strong> Prefixed global functions to follow WordPress coding standards.',
                    '<strong>Improvement:</strong> Improved shortcode validation.'
                ],
            },
            {
                version: "2.0.2 – 1 March, 2026",
                type: 'update',
                list: [
                    '<strong>New:</strong> Added new dashboard.'
                ],
            },
            {
                version: "2.0.1 – 05 Feb, 2026",
                type: 'update',
                list: [
                    '<strong>New:</strong> Schema markup support for better SEO and rich results.'
                ],
            },
            {
                version: "2.0.0 – 24 Dec, 2025",
                type: 'update',
                list: [
                    '<strong>Update:</strong> Updated with new a lot of features and major updates of the plugin.'
                ],
            },
            {
                version: "1.0.8 – 15 Jan, 2025",
                type: 'update',
                list: [
                    '<strong>Update:</strong> Support for using multiple accordions on the same page.'
                ],
            },
            {
                version: "1.0.7 – 12 Jan, 2025",
                type: 'fix',
                list: [
                    '<strong>Fix:</strong> Title problem issue fixed.'
                ],
            },
            {
                version: "1.0.6 – 19 Dec, 2024",
                type: 'update',
                list: [
                    '<strong>New:</strong> Created shortcode for accordion.'
                ],
            },
            {
                version: "1.0.5 – 15 Nov, 2024",
                type: 'fix',
                list: [
                    '<strong>Fix:</strong> Fix horizontal content not display.'
                ],
            },
            {
                version: "1.0.4 – 14 Nov, 2024",
                type: 'update',
                list: [
                    '<strong>New:</strong> Added some new features.'
                ],
            },
            {
                version: "1.0.3",
                type: 'improve',
                list: [
                    '<strong>Improvement:</strong> Reduced assets loads.'
                ],
            },
            {
                version: "1.0.2",
                type: 'new',
                list: [
                    '<strong>New:</strong> Support for HTML content.'
                ],
            },
            {
                version: "1.0.1",
                type: 'new',
                list: [
                    '<strong>New:</strong> Added translate feature.'
                ],
            },
            {
                version: "1.0",
                type: 'new',
                list: [
                    '<strong>New:</strong> Initial Release.'
                ],
            },
        ],
        changelogsLimit: 6,
        changelogsReadMoreLabel: 'View More Changelogs',
        proFeatures: [
            'Timeline templates - Line + Dot Color & Size Control or Year / Month Badge Customization.',
            'Tabs templates – Multiple Tab Style Presets, Active Tab Color & Border Customization',
            'Color, icon, spacing & typography controls.',
            'Multiple Design templates: Timeline Accordion, Card Style Accordion, Tab + Accordion Combo',
            'New Blocks: Steps, Magnetic Accordion, Circle Accordion, Tabs, Nested Accordion'
        ],
    };
};

export const demoInfo = {
    allInOneLabel: 'See All Demos',
    allInOneLink: 'https://bblockswp.com/demo/b-accordion-all-demo/',
    demos: [
        {
            icon: '',
            title: 'Accordion Section',
            children: [
                {
                    title: "B-Accordion - Default",
                    url: "https://bblockswp.com/demo/b-accordion-default/",
                },
                {
                    title: "B-Accordion - Theme One",
                    url: "https://bblockswp.com/demo/b-accordion-theme-one/",
                },
                {
                    title: "B-Accordion - Theme Two",
                    url: "https://bblockswp.com/demo/b-accordion-theme-two/",
                },
                {
                    title: "B-Accordion - Theme Three (Pro)",
                    url: "https://bblockswp.com/demo/b-accordion-progress-timeline/",
                },
                {
                    title: "B-Accordion - Theme Four (Pro)",
                    url: "https://bblockswp.com/demo/b-accordion-geometric-bold/",
                },
                {
                    title: "B-Accordion - Theme Five (Pro)",
                    url: "https://bblockswp.com/demo/b-accordion-vertical-timeline/",
                },
                {
                    title: "B-Accordion - Theme Six (Pro)",
                    url: "https://bblockswp.com/demo/b-accordion-history-timeline/",
                },
                {
                    title: "B-Accordion - Theme Seven (Pro)",
                    url: "https://bblockswp.com/demo/b-accordion-tabbed-accordion/",
                }
            ]
        },
        {
            icon: '',
            title: 'Nested Accordion (Pro)',
            url: 'https://bblockswp.com/demo/b-accordion-nested-accordion/'
        },
        {
            icon: '',
            title: 'Steps / How-To (Pro)',
            url: 'https://bblockswp.com/demo/b-accordion-steps-how-to/'
        },
        {
            icon: '',
            title: 'Tabs - Accordion (Pro)',
            url: 'https://bblockswp.com/demo/b-accordion-tabs-accordion/'
        },
        {
            icon: '',
            title: 'Magnetic Accordion (Pro)',
            url: 'https://bblockswp.com/demo/b-accordion-magnetic-accordion/'
        },
        {
            icon: '',
            title: 'Circle Accordion (Pro)',
            url: 'https://bblockswp.com/demo/b-accordion-circle-accordion/'
        },
        {
            icon: '',
            title: 'All Accordion',
            url: 'https://bblockswp.com/demo/b-accordion-all-demo/'
        }
    ]
};

export const pricingInfo = {
    pluginId: 20276,
    planId: 33669,
    licenses: [
        1,
        3,
        null
    ],
    button: {
        label: 'Buy Now ➜'
    },
    featured: {
        selected: 3, // choose from licenses item
    }
};
