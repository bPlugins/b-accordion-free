<?php
/**
 * Plugin Name: Accordion – Organize Content into Clean Collapsible Sections
 * Description: Create responsive vertical and horizontal accordions in Gutenberg for FAQs and collapsible content.
 * Version: 2.1.4
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: b-accordion
 */ 

// ABS PATH
if (!defined('ABSPATH')) {
	exit;
} 

if (!function_exists('bab_free_bootstrap')) {
	/**
	 * Boots the free plugin.
	 *
	 * Runs on plugins_loaded (not at file load) because WordPress loads
	 * b-accordion before b-accordion-pro. When the Pro plugin is active it
	 * defines BAB_* constants and the same classes itself, so the free copy
	 * stays idle instead of loading twice.
	 *
	 * The free copy uses its own BABF_* constants, never Pro's BAB_* names.
	 * When Pro is activated while this plugin is running, WordPress loads
	 * Pro's main file in the same request, and Pro defines BAB_* without
	 * checking first: if this plugin had already taken those names, Pro
	 * would read this plugin's folder and fail with a fatal error.
	 */
	function bab_free_bootstrap()
	{
		// BAB_DIR_PATH: Pro is running. BABF_DIR_PATH: already booted.
		if (defined('BAB_DIR_PATH') || defined('BABF_DIR_PATH')) {
			return;
		}

		// Asset version is always the plugin version (never time()), so browsers can cache the files.
		define('BABF_PLUGIN_VERSION', '2.1.4');
		define('BABF_DIR_URL', plugin_dir_url(__FILE__));
		define('BABF_DIR_PATH', plugin_dir_path(__FILE__));
		define('BABF_PLUGIN_BASENAME', plugin_basename(__FILE__));
		define('BABF_ASSETS_DIR', plugin_dir_url(__FILE__) . 'assets/');

		require_once BABF_DIR_PATH . 'includes/class_babPlugin.php';
		new babPlugin();
	}
}
add_action('plugins_loaded', 'bab_free_bootstrap', 1);
 