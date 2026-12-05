<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

if (!class_exists('babBlock')) {
    class babBlock {
        /**
         * Blocks shipped with this plugin.
         */
        private $blocks = ['accordion'];

        public function __construct() {
            add_action('init', [$this, 'onInit']);
        }

        public function onInit() {
            foreach ($this->blocks as $block_name) {
                $block_path = BAB_DIR_PATH . 'build/blocks/' . $block_name;

                if (file_exists($block_path . '/block.json')) {
                    register_block_type($block_path);
                }
            }
        }
    }

    new babBlock();
}
