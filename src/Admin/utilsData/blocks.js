import { accordionIcon } from './icons';

const docsURL = 'https://bplugins.com/docs';

// The blocks this plugin ships. Pro's blocks are not listed in the free plugin.
export default [
	{
		name: 'accordion',
		title: 'B Accordion',
		icon: accordionIcon,
		demo: 'https://bblockswp.com/demo/b-accordion-all-demo/',
		docs: `${docsURL}/b-accordion/`,
		required: true,
		status: 'published',
	},
];
