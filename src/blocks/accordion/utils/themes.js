// Themes available in this plugin.
export const FREE_THEMES = ['default', 'themeSix', 'themeOne'];

/**
 * Blocks saved with a theme that is not part of this plugin (for example by an
 * older version) are shown with the Default theme instead of breaking.
 * The saved attribute itself is left untouched.
 */
export const withFreeTheme = (attributes = {}) => (
	FREE_THEMES.includes(attributes?.theme) ? attributes : { ...attributes, theme: 'default' }
);
