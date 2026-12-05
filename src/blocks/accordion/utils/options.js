import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'accordion') },
	{ name: 'style', title: __('Style', 'accordion') }
];

export const themeOptions = [
	{ label: "Default", value: "default" },
	{ label: "Theme One", value: "themeSix" },
	{ label: "Theme Two", value: "themeOne" },
];

export const toolTipPresets = [
	{
		label: "Default",
		value: "default",
		img: "https://templates.bplugins.com/wp-content/uploads/2025/12/accordion-template-1.png",
		height: "auto",
		width: "160px"
	},
	{
		label: "Theme One",
		value: "themeSix",
		img: "https://templates.bplugins.com/wp-content/uploads/2025/12/accordion-template-2.png",
		height: "auto",
		width: "160px"
	},
	{
		label: "Theme Two",
		value: "themeOne",
		img: "https://templates.bplugins.com/wp-content/uploads/2025/12/accordion-template-3.png",
		height: "auto",
		width: "160px"
	}
];
