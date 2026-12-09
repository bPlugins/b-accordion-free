<?php
/**
 * Runs when the plugin is deleted from the Plugins screen.
 *
 * Always removes the options left by the old Freemius Lite SDK. Accordions
 * (the accordion_block post type) and the plugin's settings are deleted only
 * when an administrator turned on "Delete plugin data on uninstall" on the
 * dashboard's Settings page (off by default), so by default reinstalling the
 * plugin brings every accordion back. On multisite each site follows its own
 * setting.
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

// Guard: a second load of this file in one request must not redeclare it.
if ( ! function_exists( 'bab_uninstall_site' ) ) :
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

	$bab_options = get_option( 'bab_options', [] );
	if ( ! is_array( $bab_options ) || empty( $bab_options['delete_data'] ) ) {
		return;
	}

	// Every status, trash and auto-drafts included.
	$bab_posts = get_posts(
		[
			'post_type'        => 'accordion_block',
			'post_status'      => array_keys( get_post_stati() ),
			'numberposts'      => -1,
			'fields'           => 'ids',
		]
	);
	foreach ( $bab_posts as $bab_post_id ) {
		// Revisions and post meta go with the post.
		wp_delete_post( $bab_post_id, true );
	}

	delete_option( 'bab_disabled_blocks' );
	delete_option( 'bab_options' );
}
endif;

if ( is_multisite() ) {
	foreach ( get_sites( [ 'fields' => 'ids', 'number' => 0 ] ) as $bab_site_id ) {
		switch_to_blog( $bab_site_id );
		bab_uninstall_site();
		restore_current_blog();
	}
} else {
	bab_uninstall_site();
}
