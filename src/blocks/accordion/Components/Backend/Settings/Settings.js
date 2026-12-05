import { AlignmentToolbar, BlockControls, InspectorControls } from '@wordpress/block-editor';
import Genaral from './Genaral/Genaral';
import Style from './Style/Style';
import { TabPanel } from '@wordpress/components';
import { generalStyleTabs, toolTipPresets } from '../../../utils/options';
import BlockPreview from '../../../utils/panel/BlockPreview';
import { themeChanges } from '../../../utils/functions';


const Settings = ({ attributes, setAttributes, setActiveIndex, device }) => {
	const { textAlign, theme } = attributes;

	return <>
		<InspectorControls>
			<TabPanel className='bPlTabPanel' activeClass='activeTab' tabs={generalStyleTabs}>{tab => <>
				{'general' === tab.name && <Genaral {...{ attributes, setAttributes, setActiveIndex }} />}

				{'style' === tab.name && <Style {...{ attributes, setAttributes }} device={device} />}
			</>}</TabPanel>
		</InspectorControls>


		<BlockControls>
			<AlignmentToolbar value={textAlign} onChange={val => setAttributes({ textAlign: val })} />
		</BlockControls>
		<BlockControls>
			<BlockPreview
				options={toolTipPresets}
				value={theme}
				onChange={(val) => setAttributes(themeChanges(val, attributes))}
			/>
		</BlockControls>
	</>;
};

export default Settings;
