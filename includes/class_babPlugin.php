<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

// Class names (babPlugin, babBlock, babAdmin, babAjax, babOptions,
// babBlockCategory) match B Accordion Pro's, which takes over when it is active.
// Each is wrapped in class_exists() so the two plugins never declare one twice.
if (!class_exists('babPlugin')) {
    class babPlugin
    {
        public function __construct()
        {
            add_action('plugins_loaded', [$this, 'pluginsDependency']);
            add_action('admin_enqueue_scripts', [$this, 'adminEnqueueScripts']);
            // [accordion] stays registered as before so saved posts keep working.
            // [bab_accordion] is the prefixed name for the same output.
            add_shortcode('accordion', [$this, 'bab_shortcode_handler']);
            add_shortcode('bab_accordion', [$this, 'bab_shortcode_handler']);
            add_action('enqueue_block_assets', [$this, 'enqueueBlockAssets']);

        }
        public function pluginsDependency()
        {
            require_once BABF_DIR_PATH . 'includes/class_babOptions.php';
            require_once BABF_DIR_PATH . 'includes/class_babBlockCategory.php';
            require_once BABF_DIR_PATH . 'accordion-block.php';
            require_once BABF_DIR_PATH . 'includes/class_babAdmin.php';
            require_once BABF_DIR_PATH . 'includes/class_babAjax.php';
        }
        public function adminEnqueueScripts($screen)
        {
            global $typenow;

            if ('accordion_block' === $typenow) {
                $shortcodeAsset = BABF_DIR_PATH . 'build/shortcode.asset.php';
                $shortcodeAsset = file_exists($shortcodeAsset) ? include $shortcodeAsset : [];
                $shortcodeDeps  = isset($shortcodeAsset['dependencies']) && is_array($shortcodeAsset['dependencies']) ? $shortcodeAsset['dependencies'] : [];

                wp_enqueue_script('bab-shortcode', BABF_DIR_URL . 'build/shortcode.js', $shortcodeDeps, BABF_PLUGIN_VERSION, true);
                wp_set_script_translations('bab-shortcode', 'b-accordion');
                wp_enqueue_style('bab-shortcode', BABF_DIR_URL . 'build/shortcode.css', [], BABF_PLUGIN_VERSION);
            }

            if ('accordion_block_page_bab_Dashboard' === $screen) {
                $assetFile = BABF_DIR_PATH . 'build/admin-dashboard.asset.php';

                if (!file_exists($assetFile)) {
                    return;
                }

                $asset = include $assetFile;
                $deps  = isset($asset['dependencies']) && is_array($asset['dependencies']) ? $asset['dependencies'] : [];

                wp_enqueue_script('bab-admin-dashboard', BABF_DIR_URL . 'build/admin-dashboard.js', array_merge($deps, ['wp-util']), BABF_PLUGIN_VERSION, true);
                wp_set_script_translations('bab-admin-dashboard', 'b-accordion');

                wp_enqueue_style('bab-admin-dashboard', BABF_DIR_URL . 'build/admin-dashboard.css', false, BABF_PLUGIN_VERSION);
            }

        }
        public function enqueueBlockAssets()
        {
            wp_register_script('bab-zebra-accordion', BABF_ASSETS_DIR . 'js/zebra_accordion.min.js', ['jquery'], BABF_PLUGIN_VERSION, true);
        }
        public function bab_shortcode_handler($atts)
        {
            $atts = shortcode_atts(
                array(
                    'id' => 0
                ),
                $atts,
                'accordion'
            );
            $post_id = absint($atts['id']);
            if (!$post_id) {
                return '<p>' . esc_html__('Please provide a valid ID.', 'b-accordion') . '</p>';
            }
            $post = get_post($post_id);
            if (
                !$post ||
                'accordion_block' !== $post->post_type ||
                'publish' !== $post->post_status ||
                post_password_required($post)
            ) {
                return '<p>' . esc_html__('Invalid accordion ID.', 'b-accordion') . '</p>';
            }

            // Render only the Accordion blocks saved in this post, nothing else.
            // render_block() also enqueues the block's style/script assets.
            $output = '';
            foreach (parse_blocks($post->post_content) as $block) {
                if (isset($block['blockName']) && 'bab/accordion' === $block['blockName']) {
                    $output .= render_block($block);
                }
            }

            return $output;
        }
    }
}
