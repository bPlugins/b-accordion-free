import { PanelBody, BorderBoxControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { ColorsControl, Typography, ColorControl, BoxControl } from '../../../../../../../../bpl-tools/Components';
import { produce } from 'immer';
import { updateData } from '../../../../../../../../bpl-tools/utils/functions';
import { ShadowControl } from '../../../../../../../../bpl-tools/Components/Deprecated';


const Style = ({ attributes, setAttributes, device }) => {

    const { titleTypo, titleColors, titleActiveColors, titleBorder = {}, contentTypo, contentColors, accordionIcon, shadow, itemBorderRadius = {}, itemPadding = {}, theme = '' } = attributes;

    const { iconColor, activeIconColor } = accordionIcon;

    return (
        <>
            <PanelBody className='bPlPanelBody' title={__('Title', 'b-accordion')}>
                <Typography value={titleTypo} onChange={val => setAttributes({ titleTypo: val })} defaults={{ fontSize: { desktop: 16, tablet: 16, mobile: 16 }, fontWeight: 700 }} />

                <ColorsControl value={titleColors} onChange={val => setAttributes({ titleColors: val })} defaults={{ color: '#fff', bg: '#4527a4' }} />

                <ColorsControl label={__(`${theme === 'themeSix' ? 'Icon Colors' : 'Active Colors'}`, 'b-accordion')} value={titleActiveColors} onChange={val => setAttributes({ titleActiveColors: val })} defaults={{ color: '#fff', bg: '#8344c5' }} />

                <BorderBoxControl className='mt20' label={__('Border', 'b-accordion')} value={titleBorder?.normal} onChange={val => setAttributes({ titleBorder: { ...titleBorder, normal: val } })} />

                {
                    'default' !== theme ? null : <BorderBoxControl className='mt20 mb10' label={__('Active Border', 'b-accordion')} value={titleBorder?.active} onChange={val => setAttributes({ titleBorder: { ...titleBorder, active: val } })} />
                }

                {
                    'default' === theme ? null : <BoxControl
                        className='mt20'
                        label='Padding'
                        values={itemPadding?.[device]}
                        onChange={(v) => setAttributes({
                            itemPadding: updateData(itemPadding, v, device)
                        })}
                    />
                }
                {
                    'themeSix' !== theme ? null : <BoxControl
                        className='mt20'
                        label='Border Radius'
                        values={itemBorderRadius?.[device]}
                        onChange={(v) => setAttributes({
                            itemBorderRadius: updateData(itemBorderRadius, v, device)
                        })}
                    />
                }
                {
                    'default' !== theme ? null : <span>{__('On horizontal layout the border will work different. All side will work for opposite.', 'b-accordion')}</span>
                }

            </PanelBody>

            <PanelBody className='bPlPanelBody' title={__('Content', 'b-accordion')} initialOpen={false}>

                <Typography value={contentTypo} onChange={val => setAttributes({ contentTypo: val })} defaults={{ fontSize: { desktop: 15, tablet: 15, mobile: 15 } }} />

                <ColorsControl value={contentColors} onChange={val => setAttributes({ contentColors: val })} defaults={{ color: '#333', bg: '#ecf0f1' }} />

                {
                    'themeSix' !== theme ? null : <ShadowControl
                        className="mt20"
                        label={__('Shadow container:', 'b-accordion')}
                        value={shadow}
                        onChange={val => setAttributes({ shadow: val })}
                        defaults={[{ hOffset: '', vOffset: '', blur: '30px', spreed: '', color: '#6e8faf4d', isInset: false }]}
                    />
                }

            </PanelBody>

            {
                'themeOne' !== theme ? null : <PanelBody className='bPlPanelBody' title={__('Toggle Icon', 'b-accordion')} initialOpen={false}>
                    <ColorControl label={__('Icon Color', 'b-accordion')} value={iconColor} onChange={(val) => {
                        const newColor = produce(accordionIcon, draft => {
                            draft.iconColor = val
                        })
                        setAttributes({ accordionIcon: newColor })
                    }} defaultColor='#fff' />

                    <ColorControl label={__('Icon Active Color', 'b-accordion')} value={activeIconColor} onChange={(val) => {
                        const newColor = produce(accordionIcon, draft => {
                            draft.activeIconColor = val
                        })
                        setAttributes({ accordionIcon: newColor })
                    }} defaultColor='#fff' />
                </PanelBody>
            }

        </>
    );
};

export default Style;
