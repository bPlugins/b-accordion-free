import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';

import useWPAjax from '../../../../bpl-tools/hooks/useWPAjax';

/**
 * "Load Google Fonts" card on the dashboard's Settings page.
 *
 * Off by default. While it is off the Accordion block prints no @import from
 * fonts.googleapis.com, in the editor or on the site, and a chosen font shows
 * only if the theme or the visitor's device has it. The description says what
 * turning it on sends to Google. Saved by babOptions::saveGoogleFonts().
 */
const GoogleFontsSetting = ({ googleFonts = false, settingsNonce = '' }) => {
	const [enabled, setEnabled] = useState(!!googleFonts);
	const [notice, setNotice] = useState('');

	const { data, saveData, isLoading, error } = useWPAjax('bab_save_google_fonts', { nonce: settingsNonce }, false);

	useEffect(() => {
		if (data) {
			setEnabled(!!data.enabled);
			setNotice(data.message || '');
		}
	}, [data]);

	useEffect(() => {
		if (error) {
			setNotice(__('Failed to save setting.', 'b-accordion'));
		}
	}, [error]);

	const toggle = () => {
		if (isLoading) {
			return;
		}

		setNotice('');
		saveData({ enabled: String(!enabled) });
	};

	return <section className='settingsCard'>
		<header className='settingsCardHead'>
			<div>
				<h2>{__('Load Google Fonts', 'b-accordion')}</h2>
				<p>{__('Load the fonts chosen in the Accordion block\'s Typography settings from Google Fonts (fonts.googleapis.com and fonts.gstatic.com). While this is on, the browser of everyone who views a page with such a block, in the editor and on your site, requests the font from Google, which receives their IP address and browser details. While it is off, nothing is requested from Google and a chosen font shows only if your theme or the visitor\'s device has it.', 'b-accordion')}</p>
			</div>
		</header>

		<footer className='settingsCardFoot'>
			<div className='toggleRow'>
				<label className='settingsToggle'>
					<input type='checkbox' checked={enabled} onChange={toggle} disabled={isLoading} aria-label={__('Load Google Fonts', 'b-accordion')} />
					<span className='toggleSlider' />
				</label>

				<div className='toggleLabel'>
					<strong>{enabled ? __('On', 'b-accordion') : __('Off', 'b-accordion')}</strong>
					<span>{notice || (enabled
						? __('Fonts chosen in the Accordion block load from Google.', 'b-accordion')
						: __('Nothing is loaded from Google.', 'b-accordion'))}</span>
				</div>
			</div>

			{isLoading && <span className='settingsSaving'>{__('Saving…', 'b-accordion')}</span>}
		</footer>
	</section>;
};

export default GoogleFontsSetting;
