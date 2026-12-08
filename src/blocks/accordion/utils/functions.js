import { prefix } from "./data";
import { produce } from "immer";
const $ = jQuery;

/**
 * Starts the accordion behaviour.
 *
 * Pass the accordion element itself (el). With apiVersion 3 the block editor
 * renders blocks inside an iframe, and a selector string run through this
 * window's jQuery cannot reach elements inside that iframe.
 */
export const runAccordion = (attributes, id, isBackend = false, custom = {}, el = null) => {
	const layout = attributes?.layout || 'vertical';

	const $acc = el ? $(el) : $(`#${id} .${prefix}`);

	if (!$acc.length) {
		return;
	}

	// Zebra_Accordion 1.3+ binds one delegated handler on the <dl> itself. The editor
	// re-runs this on the same <dl> after every change, so remove the old handlers
	// first; otherwise a click would toggle the item twice.
	$acc.off('click mouseover');

	'vertical' === layout && new $.Zebra_Accordion($acc, {
		animate_opacity: true,
		collapsible: false,
		expanded_class: 'accordionExpanded',
		hide_speed: 400,
		scroll_speed: 600,
		show: isBackend ? custom.activeIndex : 0,
		toggle_on_mouseover: false
	});

	'horizontal' === layout && $(function () {
		const $dt = $acc.children('dt');
		const $dd = $acc.children('dd');

		$dt.first().addClass('accordionExpanded');

		// Show First Info
		$dd.first().show().animate({ flexGrow: 1 });

		// Show Info On Click — .off() first so re-renders don't stack handlers
		$dt.off('click.babAccordion').on('click.babAccordion', function () {
			$(this).addClass('accordionExpanded').siblings('dt').removeClass('accordionExpanded');

			$(this).next().show().animate({ flexGrow: 1 }).siblings('dd').animate({ flexGrow: 0 }, function () {
				$(this).hide();
			});
		});
	});
}

export const themeChanges = (theme, attributes) => {
	return produce(attributes, (draft) => {

		draft['theme'] = theme;

		switch (theme) {

			case 'default':
				draft['titleTypo'] = {
					"fontSize": {
						"desktop": 16,
						"tablet": 16,
						"mobile": 16
					},
					"fontWeight": 700
				}
				draft['titleColors'] = {
					"color": "#fff",
					"bg": "#4527a4"
				}
				draft['titleActiveColors'] = {
					"color": "#FFFFFF",
					"bg": "#8344C5"
				}
				draft['contentTypo'] = {
					"fontSize": {
						"desktop": 15,
						"tablet": 15,
						"mobile": 15
					},
					"fontWeight": 400,
				}
				draft['titleBorder'] = {
					"normal": {
						"color": "",
						"style": "solid",
						"width": "0px"
					},
					"active": {
						"color": "",
						"style": "solid",
						"width": "0px"
					}
				}
				draft['contentColors'] = {
					"color": "#333",
					"bg": "#ecf0f1"
				}
				draft['accordionIcon'] = {
					"isIcon": false,
					"iconPosition": "right",
					"upIcon": "up",
					"downIcon": "down",
					"iconSize": "14px",
					"iconColor": "#fff"
				}

				break;
			case 'themeOne':
				draft['titleTypo'] = {
					"fontSize": {
						"desktop": 24,
						"tablet": 20,
						"mobile": 17
					},
					"fontWeight": 500,
					"fontFamily": 'David Libre'
				}
				draft['titleColors'] = {
					"color": "#000",
					"bg": "#fff"
				}
				draft['titleActiveColors'] = {
					"color": "#fff",
					"bg": "black"
				}
				draft['contentTypo'] = {
					"fontSize": {
						"desktop": 18,
						"tablet": 16,
						"mobile": 15
					},
					"fontWeight": 400,
					"fontFamily": 'David Libre'
				}
				draft['contentColors'] = {
					"color": "#333",
					"bg": "#f8f8f8"
				}
				draft['accordionIcon'] = {
					"isIcon": true,
					"iconPosition": "right",
					"upIcon": "up",
					"downIcon": "down",
					"iconSize": "20px",
					"iconColor": "#564E4E",
					"activeIconColor": "#fff"
				}
				draft['titleBorder'] = {
					"normal": {
						"bottom": { color: 'black', style: 'solid', width: '1px' },
						"left": { color: 'black', style: 'solid', width: undefined },
						"right": { color: 'black', style: 'solid', width: undefined },
						"top": { color: 'black', style: 'solid', width: '1px' }
					},
					"active": {
						"color": "",
						"style": "solid",
						"width": "0px"
					}
				}
				draft['itemPadding'] = {
					"desktop": {
						"top": "15px",
						"left": "17px",
						"bottom": "15px",
						"right": "17px"
					},
					"tablet": {
						"top": "11px",
						"left": "11px",
						"bottom": "11px",
						"right": "11px"
					},
					"mobile": {
						"top": "8px",
						"left": "8px",
						"bottom": "8px",
						"right": "8px"
					}
				}


				break;
			case 'themeSix':
				draft['titleTypo'] = {
					"fontSize": {
						"desktop": 26,
						"tablet": 20,
						"mobile": 17
					},
					"fontWeight": 500,
					"fontFamily": 'David Libre'
				}
				draft['titleColors'] = {
					"color": "#000",
					"bg": "#fff"
				}
				draft['titleActiveColors'] = {
					"color": "#FFFFFF",
					"bg": "#1A7AED"
				}
				draft['contentTypo'] = {
					"fontSize": {
						"desktop": 18,
						"tablet": 16,
						"mobile": 15
					},
					"fontWeight": 400,
					"fontFamily": 'David Libre'
				}
				draft['contentColors'] = {
					"color": "#333",
					"bg": "#f8f8f8"
				}
				draft['accordionIcon'] = {
					"isIcon": true,
					"iconPosition": "right",
					"upIcon": "up",
					"downIcon": "down",
					"iconSize": "20px",
					"iconColor": "black",
					"activeIconColor": "#fff"
				}
				draft['shadow'] = {
					"hOffset": "0px",
					"vOffset": "1px",
					"blur": "0px",
					"spreed": "1px",
					"color": "#B28D8D"
				}
				draft['titleBorder'] = {
					"normal": {
						"color": "black",
						"style": "solid",
						"width": "1px"
					},
					"active": {
						"color": "",
						"style": "solid",
						"width": "0px"
					}
				}
				draft['itemPadding'] = {
					"desktop": {
						"top": "15px",
						"left": "17px",
						"bottom": "15px",
						"right": "17px"
					},
					"tablet": {
						"top": "11px",
						"left": "11px",
						"bottom": "11px",
						"right": "11px"
					},
					"mobile": {
						"top": "8px",
						"left": "8px",
						"bottom": "8px",
						"right": "8px"
					}
				}
				draft['itemBorderRadius'] = {
					"desktop": {
						"top": "4px",
						"left": "4px",
						"bottom": "4px",
						"right": "4px"
					},
					"tablet": {
						"top": "4px",
						"left": "4px",
						"bottom": "4px",
						"right": "4px"
					},
					"mobile": {
						"top": "4px",
						"left": "4px",
						"bottom": "4px",
						"right": "4px"
					}
				}

				break;

		}

	})
}



