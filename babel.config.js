/**
 * bpl-tools calls __() without a text domain. This plugin adds 'b-accordion'
 * to those calls while the plugin builds, so the shared dashboard and editor
 * strings use this plugin's translations. The plugin's own src/ already names
 * its domain and is left as it is.
 */
module.exports = {
	presets: ['@wordpress/babel-preset-default'],
	plugins: [
		['../bpl-tools/i18n/babel-plugin-text-domain', { domain: 'b-accordion' }]
	]
};
