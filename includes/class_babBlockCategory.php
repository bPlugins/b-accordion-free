<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

if ( ! class_exists( 'babBlockCategory' ) ) {
    class babBlockCategory {
        public function __construct() {
            add_filter( 'block_categories_all', [ $this, 'register_category' ], 10, 2 );
        }

        public function register_category( $categories, $post ) {
            array_unshift( $categories, [
                'slug'  => 'b-accordion',
                'title' => __( 'B Accordion', 'b-accordion' ),
            ] );

            return $categories;
        }
    }

    new babBlockCategory();
}
