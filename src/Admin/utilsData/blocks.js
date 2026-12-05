import { accordionIcon, nestedAccordionIcon, tabsIcon, stepsIcon, magneticAccordionIcon, circleAccordionIcon } from './icons';

const docsURL = 'https://bplugins.com/docs';

export default [
	{
		name: 'accordion',
		title: 'Accordion',
		icon: accordionIcon,
		demo: 'https://bblockswp.com/demo/b-accordion-all-demo/',
		docs: `${docsURL}/b-accordion/`,
		required: true,
		status: 'published',
	},
	{
		name: 'nested-accordion',
		title: 'Nested Accordion',
		icon: nestedAccordionIcon,
		demo: 'https://bblockswp.com/demo/b-accordion-nested-accordion/',
		docs: `${docsURL}/b-accordion/`,
		isPremium: true,
		status: 'published',
	},
	{
		name: 'tabs',
		title: 'Tabs',
		icon: tabsIcon,
		demo: 'https://bblockswp.com/demo/b-accordion-tabs-accordion/',
		docs: `${docsURL}/b-accordion/`,
		isPremium: true,
		status: 'published',
	},
	{
		name: 'steps',
		title: 'Steps / How-To',
		icon: stepsIcon,
		demo: 'https://bblockswp.com/demo/b-accordion-steps-how-to/',
		docs: `${docsURL}/b-accordion/`,
		isPremium: true,
		status: 'published',
	},
	{
		name: 'magnetic-accordion',
		title: 'Magnetic Accordion',
		icon: magneticAccordionIcon,
		demo: 'https://bblockswp.com/demo/b-accordion-magnetic-accordion/',
		docs: `${docsURL}/b-accordion/`,
		isPremium: true,
		status: 'published',
	},
	{
		name: 'circle-accordion',
		title: 'Circle Accordion',
		icon: circleAccordionIcon,
		demo: 'https://bblockswp.com/demo/b-accordion-circle-accordion/',
		docs: `${docsURL}/b-accordion/`,
		isPremium: true,
		status: 'published',
	},
];
