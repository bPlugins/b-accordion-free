const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		shortcode: "./src/blocks/accordion/Shortcode/shortcode.js",
		"admin-dashboard": "./src/Admin/Dashboard.js",
	},
	plugins: [
		...plugins,
		// ESLint runs by default; set DISABLE_ESLINT=true to skip it (e.g. low-memory builds).
		...(process.env.DISABLE_ESLINT ? [] : [new ESLintPlugin()])
	],
	// LOW_MEM=true caps concurrency to reduce peak memory on constrained machines.
	...(process.env.LOW_MEM ? { parallelism: 1 } : {}),
	optimization: {}
};