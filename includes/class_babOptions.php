<?php
/**
 * The plugin's settings, kept in one options array: `bab_options`.
 *
 * - `google_fonts` Load fonts chosen in the block's Typography settings from
 *                  Google Fonts. Off by default: until an administrator turns
 *                  it on, no visitor's browser is sent to Google.
 * - `delete_data`  Delete the accordions and these settings when the plugin is
 *                  deleted from the Plugins screen (see uninstall.php). Off by
 *                  default, so everything is kept.
 *
 * Both are saved from the dashboard's Settings page (Accordion > Demo & Help >
 * Settings).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'babOptions' ) ) {
	class babOptions {

		/**
		 * The options array. Name kept as 'bab_options' for existing sites: the
		 * settings saved by earlier versions are stored under it.
		 */
		const KEY = 'bab_options';

		/** Nonce action for the settings saved from the dashboard. */
		const NONCE = 'bab_settings';

		public function __construct() {
			// AJAX action names are kept as they are: the compiled dashboard script
			// (build/admin-dashboard.js) calls them by these names.
			add_action( 'wp_ajax_bab_save_google_fonts', [ $this, 'saveGoogleFonts' ] );
			add_action( 'wp_ajax_bab_save_uninstall_option', [ $this, 'saveUninstallOption' ] );
		}

		/**
		 * All settings, with their defaults filled in.
		 *
		 * @return array
		 */
		public static function all() {
			return array_merge(
				[
					'google_fonts' => false,
					'delete_data'  => false,
				],
				(array) get_option( self::KEY, [] )
			);
		}

		/**
		 * One setting, as a boolean.
		 *
		 * @param string $key Setting name.
		 * @return bool
		 */
		public static function get( $key ) {
			$options = self::all();

			return ! empty( $options[ $key ] );
		}

		/**
		 * Save one setting.
		 *
		 * @param string $key   Setting name.
		 * @param bool   $value New value.
		 * @return void
		 */
		public static function set( $key, $value ) {
			$options         = (array) get_option( self::KEY, [] );
			$options[ $key ] = (bool) $value;

			update_option( self::KEY, $options );
		}

		/**
		 * Whether Google Fonts may be loaded. Off by default.
		 *
		 * @return bool
		 */
		public static function googleFonts() {
			return self::get( 'google_fonts' );
		}

		/**
		 * The dashboard's Settings page, where Google Fonts are turned on.
		 *
		 * @return string
		 */
		public static function settingsUrl() {
			return admin_url( 'edit.php?post_type=accordion_block&page=bab_Dashboard#/settings' );
		}

		/**
		 * Nonce and capability for the dashboard's settings. Ends the request
		 * when either fails.
		 *
		 * @return void
		 */
		private function guard() {
			check_ajax_referer( self::NONCE, 'nonce' );

			if ( ! current_user_can( 'manage_options' ) ) {
				wp_send_json_error( __( 'You are not allowed to change this setting.', 'b-accordion' ) );
			}
		}

		/**
		 * The `enabled` value the dashboard posts: the string "true" or "false".
		 *
		 * @return bool
		 */
		private function postedEnabled() {
			// phpcs:ignore WordPress.Security.NonceVerification.Missing -- guard() runs first.
			return isset( $_POST['enabled'] ) && 'true' === sanitize_text_field( wp_unslash( $_POST['enabled'] ) );
		}

		/**
		 * Turn Google Fonts on or off. Administrators only.
		 *
		 * @return void
		 */
		public function saveGoogleFonts() {
			$this->guard();

			$enabled = $this->postedEnabled();
			self::set( 'google_fonts', $enabled );

			wp_send_json_success(
				[
					'enabled' => $enabled,
					'message' => $enabled
						? __( 'Google Fonts are on. Fonts chosen in the Accordion block now load from Google.', 'b-accordion' )
						: __( 'Google Fonts are off. Nothing is loaded from Google.', 'b-accordion' ),
				]
			);
		}

		/**
		 * Turn data deletion on uninstall on or off. Administrators only.
		 *
		 * @return void
		 */
		public function saveUninstallOption() {
			$this->guard();

			$enabled = $this->postedEnabled();
			self::set( 'delete_data', $enabled );

			wp_send_json_success(
				[
					'enabled' => $enabled,
					'message' => $enabled
						? __( 'Data deletion enabled. Your accordions and settings will be deleted when the plugin is deleted.', 'b-accordion' )
						: __( 'Your accordions and settings will be kept when the plugin is deleted.', 'b-accordion' ),
				]
			);
		}
	}

	new babOptions();
}
