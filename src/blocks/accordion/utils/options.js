import { __ } from '@wordpress/i18n';

// Theme preview images are bundled with the plugin (no request to a remote server).
import themeDefaultImg from '../images/accordion-template-1.png';
import themeOneImg from '../images/accordion-template-2.png';
import themeTwoImg from '../images/accordion-template-3.png';

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'b-accordion') },
	{ name: 'style', title: __('Style', 'b-accordion') }
];

export const themeOptions = [
	{ label: __("Default", "b-accordion"), value: "default" },
	{ label: __("Theme One", "b-accordion"), value: "themeSix" },
	{ label: __("Theme Two", "b-accordion"), value: "themeOne" },
];

export const toolTipPresets = [
	{
		label: __("Default", "b-accordion"),
		value: "default",
		img: themeDefaultImg,
		height: "auto",
		width: "160px"
	},
	{
		label: __("Theme One", "b-accordion"),
		value: "themeSix",
		img: themeOneImg,
		height: "auto",
		width: "160px"
	},
	{
		label: __("Theme Two", "b-accordion"),
		value: "themeOne",
		img: themeTwoImg,
		height: "auto",
		width: "160px"
	}
];
