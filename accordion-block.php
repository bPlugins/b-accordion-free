<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

if (!class_exists('babBlock')) {
    class babBlock {
        /**
         * Blocks shipped with this plugin.
         *
         * The block name 'bab/accordion' (set in block.json) is kept for existing
         * content: every saved post stores it in its block markup, so renaming it
         * would turn those accordions into "unsupported block" notices.
         */
        private $blocks = ['accordion'];

        public function __construct() {
            add_action('init', [$this, 'onInit']);
            add_action('enqueue_block_editor_assets', [$this, 'editorGoogleFonts']);
        }

        public function onInit() {
            foreach ($this->blocks as $block_name) {
                $block_path = BABF_DIR_PATH . 'build/blocks/' . $block_name;

                if (file_exists($block_path . '/block.json')) {
                    register_block_type($block_path);
                }
            }

            // The front end builds the block's CSS in view.js; it loads a Google
            // Font only while an administrator has turned them on. Always printed,
            // true or false, so the name is always declared. The name 'babgooglefonts'
            // is kept: the compiled view.js and editor script read it by this name.
            if (wp_script_is('bab-accordion-view-script', 'registered')) {
                wp_add_inline_script(
                    'bab-accordion-view-script',
                    sprintf('const babgooglefonts = %s;', wp_json_encode(babOptions::googleFonts())),
                    'before'
                );
            }
        }

        /**
         * The same flag for the editor, plus the Settings page URL that the
         * Typography note links to (administrators only, since only they can
         * change the setting).
         */
        public function editorGoogleFonts() {
            if (!wp_script_is('bab-accordion-editor-script', 'registered')) {
                return;
            }

            $google_fonts = babOptions::googleFonts();

            wp_add_inline_script(
                'bab-accordion-editor-script',
                sprintf(
                    'const babgooglefonts = %s; const babgooglefontsurl = %s;',
                    wp_json_encode($google_fonts),
                    wp_json_encode(!$google_fonts && current_user_can('manage_options') ? babOptions::settingsUrl() : '')
                ),
                'before'
            );
        }
    }

    new babBlock();
}
