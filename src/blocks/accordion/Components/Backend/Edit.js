import { useState } from 'react';
import { useBlockProps } from '@wordpress/block-editor';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import { prefix } from '../../utils/data';
import ThemeSwitch from '../Common/theme/ThemeSwicth';
import { withSelect } from "@wordpress/data";
import FrontShortCode from '../../Shortcode/Frontend_ShortCode';
import { withFreeTheme } from '../../utils/themes';


const Edit = props => {
	const { setAttributes, clientId, device, postType, postId } = props;

	// Blocks saved with a theme this plugin doesn't include are shown as Default.
	const attributes = withFreeTheme(props.attributes);

	const [, setActiveIndex] = useState(0);

	const id = `${prefix}-${clientId}`;

	return <>
		<Settings attributes={attributes} setAttributes={setAttributes} device={device} setActiveIndex={setActiveIndex} />

		<div {...useBlockProps()} id={id}>
			<Style attributes={attributes} id={id} device={device} />

			<div className='accordion-main-wrapper'>
				{postType == "accordion_block" && (
					<FrontShortCode shortCode={`[accordion id=${postId}]`} />
				)}
				<ThemeSwitch {...{ attributes, setAttributes }} id={id} />
			</div>

		</div>
	</>;
};
export default withSelect((select) => {
	const { getDeviceType, getCurrentPostId, getCurrentPostType } =
		select("core/editor");

	return {
		device: getDeviceType ? getDeviceType()?.toLowerCase() : "desktop",
		postType: getCurrentPostType(),
		postId: getCurrentPostId(),
	};
})(Edit);
