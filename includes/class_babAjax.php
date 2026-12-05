<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

if ( ! class_exists( 'babAjax' ) ) {
    class babAjax {
        public function __construct() {
            add_action( 'wp_ajax_bab_get_blocks', [ $this, 'bab_get_blocks' ] );
        }

        public function bab_get_blocks() {
            $nonce = isset( $_POST['_wpnonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ) : null;

            if ( ! wp_verify_nonce( $nonce, 'bab_admin_nonce' ) ) {
                wp_send_json_error( 'Invalid Request' );
            }

            if ( ! current_user_can( 'manage_options' ) ) {
                wp_send_json_error( 'Insufficient permission' );
            }

            $db_data = (array) get_option( 'bab_disabled_blocks', [] );

            // No payload → this is a read request, return the stored list.
            if ( ! isset( $_POST['data'] ) ) {
                wp_send_json_success( $db_data );
            }

            $data = json_decode( sanitize_text_field( wp_unslash( $_POST['data'] ) ), true );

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
