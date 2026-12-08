<?php
/**
 * Plugin Name: Accordion – Organize Content into Clean Collapsible Sections
 * Description: Display customizable accordion in beautiful way.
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
	 * defines the same BAB_* constants and classes itself, so the free copy
	 * stays idle instead of loading twice.
	 */
	function bab_free_bootstrap()
	{
		if (defined('BAB_DIR_PATH')) {
			return;
		}

		// Asset version is always the plugin version (never time()), so browsers can cache the files.
		define('BAB_PLUGIN_VERSION', '2.1.4');
		define('BAB_DIR_URL', plugin_dir_url(__FILE__));
		define('BAB_DIR_PATH', plugin_dir_path(__FILE__));
		define('BAB_PLUGIN_BASENAME', plugin_basename(__FILE__));
		define('BAB_ASSETS_DIR', plugin_dir_url(__FILE__) . 'assets/');
		define('BAB_HAS_PRO', false);

		require_once BAB_DIR_PATH . 'includes/class_babPlugin.php';
		new babPlugin();
	}
}
add_action('plugins_loaded', 'bab_free_bootstrap', 1);
