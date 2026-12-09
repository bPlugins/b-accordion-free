<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

if ( ! class_exists( 'babAjax' ) ) {
    class babAjax {
        public function __construct() {
            // AJAX action name kept as 'bab_get_blocks': the compiled dashboard script
            // calls it, and B Accordion Pro uses the same action.
            add_action( 'wp_ajax_bab_get_blocks', [ $this, 'bab_get_blocks' ] );
        }

        public function bab_get_blocks() {
            $nonce = isset( $_POST['_wpnonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ) : null;

            if ( ! wp_verify_nonce( $nonce, 'bab_admin_nonce' ) ) {
                wp_send_json_error( __( 'Invalid request.', 'b-accordion' ) );
            }

            if ( ! current_user_can( 'manage_options' ) ) {
                wp_send_json_error( __( 'You are not allowed to change this setting.', 'b-accordion' ) );
            }

            // Option name kept as 'bab_disabled_blocks' for existing sites: it holds
            // the block on/off choices saved by earlier versions, and B Accordion Pro
            // reads the same option.
            $db_data = (array) get_option( 'bab_disabled_blocks', [] );

            // No payload → this is a read request, return the stored list.
            if ( ! isset( $_POST['data'] ) ) {
                wp_send_json_success( $db_data );
            }

            // Decoded first, then every item is cleaned below: sanitize_text_field() on the
            // raw JSON could change the JSON itself before it is read.
            $data = is_string( $_POST['data'] ) ? json_decode( wp_unslash( $_POST['data'] ), true ) : null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- each item goes through sanitize_key() below.

            if ( ! is_array( $data ) ) {
                $data = [];
            }

            // Only ever store a flat list of block slugs.
            $data = array_values( array_unique( array_filter( array_map( 'sanitize_key', array_filter( $data, 'is_scalar' ) ) ) ) );

            update_option( 'bab_disabled_blocks', $data );
            wp_send_json_success( $data );
        }
    }

    new babAjax();
}
