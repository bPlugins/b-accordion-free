<?php
/**
 * Runs when the plugin is deleted from the Plugins screen.
 *
 * Removes this plugin's own options. Accordion posts (the accordion_block
 * post type) are user content and are kept, so reinstalling the plugin brings
 * every accordion back. On multisite every site of the network is cleaned.
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

/*
 * B Accordion Pro uses the same option names: its Freemius SDK is set up with
 * the slug "b-accordion", and it shares the block on/off setting. So while Pro
 * is installed none of them is touched.
 */
if ( ! function_exists( 'get_plugins' ) ) {
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
}

$bab_pro_installed = false;
foreach ( array_keys( get_plugins() ) as $bab_plugin_file ) {
	if ( 0 === strpos( $bab_plugin_file, 'b-accordion-pro/' ) ) {
		$bab_pro_installed = true;
		break;
	}
}

if ( $bab_pro_installed ) {
	return;
}

/**
 * Clean up the current site.
 *
 * @return void
 */
function bab_uninstall_site() {
	// Left behind by the removed Freemius Lite SDK (versions up to 2.1.3).
	foreach ( [ 'b-accordion-opt_in', 'b-accordion-info-check', 'b-accordion-marketing-allowed', 'b-accordion-redirect' ] as $bab_option ) {
		delete_option( $bab_option );
	}

	delete_option( 'bab_disabled_blocks' );
}

if ( is_multisite() ) {
	foreach ( get_sites( [ 'fields' => 'ids', 'number' => 0 ] ) as $bab_site_id ) {
		switch_to_blog( $bab_site_id );
		bab_uninstall_site();
		restore_current_blog();
	}
} else {
	bab_uninstall_site();
}
