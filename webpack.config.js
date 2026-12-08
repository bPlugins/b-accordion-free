const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const { Compilation, sources } = require('webpack');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

/**
 * Adds the ABSPATH guard to every generated *.asset.php file, so no PHP file in
 * the plugin can be run by opening its URL directly. WordPress includes these
 * files itself (ABSPATH is defined then), so they keep working the same.
 */
class AssetPhpAbspathGuard {
	apply(compiler) {
		compiler.hooks.thisCompilation.tap('AssetPhpAbspathGuard', compilation => {
			compilation.hooks.processAssets.tap(
				{ name: 'AssetPhpAbspathGuard', stage: Compilation.PROCESS_ASSETS_STAGE_REPORT },
				assets => {
					Object.keys(assets)
						.filter(name => name.endsWith('.asset.php'))
						.forEach(name => {
							const source = assets[name].source().toString();

							if (source.includes('ABSPATH')) {
								return;
							}

							compilation.updateAsset(
								name,
								new sources.RawSource(source.replace(/^<\?php\s*/, "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } "))
							);
						});
				}
			);
		});
	}
}

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		shortcode: "./src/blocks/accordion/Shortcode/shortcode.js",
		"admin-dashboard": "./src/Admin/Dashboard.js",
	},
	plugins: [
		...plugins,
		new AssetPhpAbspathGuard(),
		// ESLint runs by default; set DISABLE_ESLINT=true to skip it (e.g. low-memory builds).
		...(process.env.DISABLE_ESLINT ? [] : [new ESLintPlugin()])
	],
	// LOW_MEM=true caps concurrency to reduce peak memory on constrained machines.
	...(process.env.LOW_MEM ? { parallelism: 1 } : {}),
	optimization: {}
};
