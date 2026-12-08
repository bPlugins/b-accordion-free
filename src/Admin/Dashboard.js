import { createRoot } from 'react-dom/client';
import { addFilter } from '@wordpress/hooks';
import { __ } from '@wordpress/i18n';

import './dashboard.scss';
import App from './Component/App';
import { dashboardInfo } from './utilsData/data';

// Reads the JSON printed on the container, renders into it, then removes the attribute
const mount = (id, render) => {
	const el = document.getElementById(id);

	// Nothing to do on screens that have no dashboard container
	if (!el) {
		return;
	}

	let info = {};
	try {
		const raw = el.dataset.info;
		if (raw && raw !== 'undefined' && raw !== '') {
			info = JSON.parse(raw);
		}
	} catch (e) {
		// eslint-disable-next-line no-console
		console.warn('B-Accordion: Invalid data JSON', e);
	}

	createRoot(el).render(render(info));

	el.removeAttribute('data-info');
};

// The Pro card heading comes from bpl-tools ("Go %s Pro & Unlock More!").
// Swap only that one string, through the standard i18n filter, for plainer wording.
// Every other string, and bpl-tools itself, stay as they are.
addFilter('i18n.gettext_b-accordion', 'b-accordion/pro-card-heading', (translation, text) => {
	if ('Go %s Pro & Unlock More!' === text) {
		/* translators: %s: Plugin name. */
		return __('What %s Pro Adds', 'b-accordion');
	}
	return translation;
});

document.addEventListener('DOMContentLoaded', () => {
	mount('vgbDashboard', info => <App {...dashboardInfo(info)} />);
});
