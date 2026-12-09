import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import ThemeSwitch from './Components/Common/theme/ThemeSwicth';
import { renderFaqSchema } from './Components/Common/Schema';
import { withFreeTheme } from './utils/themes';
import { setGoogleFonts } from '../../../../bpl-tools/utils/googleFonts';

// A chosen Google Font loads only while an administrator has turned Google
// Fonts on; the flag is printed before this script by accordion-block.php.
setGoogleFonts('undefined' !== typeof babgooglefonts && true === babgooglefonts);

// Accordion
const initAccordions = () => {
	const allAccordion = document.querySelectorAll('.wp-block-bab-accordion[data-attributes]');
	allAccordion.forEach(accordion => {
		let attributes;
		try {
			attributes = JSON.parse(accordion.dataset.attributes);
		} catch (e) {
			return;
		}
		if (!attributes) {
			return;
		}

		// Blocks saved with a theme this plugin doesn't include render as Default.
		attributes = withFreeTheme(attributes);

		renderFaqSchema(attributes, accordion.id);

		createRoot(accordion).render(<>
			<Style attributes={attributes} id={accordion.id} />

			<div className='accordion-main-wrapper'>
				<ThemeSwitch {...{ attributes }} id={accordion.id} />
			</div>
		</>);

		accordion?.removeAttribute('data-attributes');
	});
};

// The view script can be loaded with defer/async or by an optimization plugin,
// in which case DOMContentLoaded may already have fired.
if ('loading' === document.readyState) {
	document.addEventListener('DOMContentLoaded', initAccordions);
} else {
	initAccordions();
}
