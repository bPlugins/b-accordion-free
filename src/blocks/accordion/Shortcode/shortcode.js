import { __ } from '@wordpress/i18n';
import './shortcode.scss'

// Imported from @wordpress/i18n so the build lists wp-i18n as a dependency of
// this script (the Accordion list screen does not load it otherwise).
const copyShortcode = id => {
    var input = document.querySelector('#bPlAdminShortcode-' + id + ' input');
    var tooltip = document.querySelector('#bPlAdminShortcode-' + id + ' .tooltip');
    if (!input || !tooltip) {
        return;
    }
    input.select();
    input.setSelectionRange(0, 30);
    document.execCommand('copy');
    tooltip.textContent = __('Copied Successfully!', 'b-accordion');
    setTimeout(() => {
        tooltip.textContent = __('Copy To Clipboard', 'b-accordion');
    }, 1500);
};

// Kept for anything that still calls the old global function.
window.copyBPlAdminShortcode = copyShortcode;

// One delegated listener instead of an inline onclick="" on every row.
document.addEventListener('click', e => {
    const input = e.target.closest && e.target.closest('input[data-bab-copy]');
    if (input) {
        copyShortcode(input.dataset.babCopy);
    }
});
