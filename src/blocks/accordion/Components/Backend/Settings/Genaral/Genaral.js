import { Button, ButtonGroup, PanelBody, PanelRow, Tooltip, SelectControl, ToggleControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { HelpPanel, Label, ItemsPanel } from '../../../../../../../../bpl-tools/Components';
import { BsPlus, horizontalLineIcon, verticalLineIcon } from '../../../../utils/icons';
import { themeOptions } from '../../../../utils/options';
import { produce } from 'immer';
import { AiFillCaretRight, AiFillCheckCircle, AiOutlineCheckCircle, BsEyeFill, FiArrowRightCircle, IoIosArrowForward } from '../../../../utils/iconsTypes';
import { themeChanges } from '../../../../utils/functions';
import ItemSettings from '../ItemSettings';


const Genaral = ({ attributes, setAttributes, setActiveIndex }) => {

    const { accordions, layout, enableFaqSchema, accordionIcon, theme } = attributes || {};

    const itemsProps = { attributes, setAttributes, arrKey: 'accordions', setActiveIndex }

    const nextItemIndex = (accordions || []).reduce((max, item) => {
        const n = parseInt(String(item?.id || '').replace(/\D/g, ''), 10);
        return isNaN(n) ? max : Math.max(max, n);
    }, 0) + 1;

    const handleSelectIcon = (upValue, downVale) => {
        const newIcon = produce(accordionIcon, draft => {
            draft.upIcon = upValue;
            draft.downIcon = downVale;
        })
        setAttributes({ accordionIcon: newIcon });
    };


    return (
        <>
            <HelpPanel slug='b-accordion' />

            <PanelBody className='bPlPanelBody' title={__('Theme Switch', 'b-accordion')} initialOpen={false}>
                <SelectControl
                    label={__("Theme", 'b-accordion')}
                    labelPosition="left"
                    value={theme}
                    options={themeOptions}
                    onChange={(v) => {
                        const newAttrs = themeChanges(v, attributes);
                        setAttributes(newAttrs);
                    }}
                />
            </PanelBody>
            <PanelBody title={__("FAQ Schema Settings", "b-accordion")} initialOpen={true}>
                <ToggleControl
                    className='mt-10'
                    label={__("Enable FAQ Schema", "b-accordion")}
                    checked={enableFaqSchema}
                    onChange={(value) => setAttributes({ enableFaqSchema: value })}
                />
            </PanelBody>


            <PanelBody className='bPlPanelBody' title={__('Accordions', 'b-accordion')}>
                <ItemsPanel
                    {...itemsProps}
                    newItem={{
                        // Length-based ids collide after a delete, so key off the highest existing id.
                        id: `acc-${nextItemIndex}`,
                        title: `Accordion ${nextItemIndex}`,
                        date: "November 2027",
                        label: "Support",
                        status: "completed",
                        content: 'Lorem ipsum dolor sit amet consectetuer facilisis lacinia sapien ac et. Quis hendrerit neque congue pretium iaculis justo laoreet orci elit condimentum. Eros natoque Curabitur accumsan eget quis porttitor Sed Vestibulum amet sed.'
                    }}
                    ItemSettings={ItemSettings}
                    design="sortable"
                    title={'title'}
                />
            </PanelBody>


            <PanelBody className='bPlPanelBody' title={__('Accordion Settings', 'b-accordion')} initialOpen={false}>

                {
                    'default' !== theme ? null : <PanelRow>
                        <Label className='mb5'>{__('Layout:', 'b-accordion')}</Label>
                        <ButtonGroup className='bPlBtnGroup'>
                            <Tooltip text={__('Vertical', 'b-accordion')} placement='top' position='top'>
                                <Button icon={verticalLineIcon} isMedium isPrimary={'vertical' === layout} aria-pressed={'vertical' === layout} onClick={() => setAttributes({
                                    layout: 'vertical'
                                })}></Button>
                            </Tooltip>

                            <Tooltip text={__('Horizontal', 'b-accordion')} placement='top' position='top'>
                                <Button icon={horizontalLineIcon} isMedium isPrimary={'horizontal' === layout} aria-pressed={'horizontal' === layout} onClick={() => setAttributes({
                                    layout: 'horizontal'
                                })}></Button>
                            </Tooltip>
                        </ButtonGroup>
                    </PanelRow>
                }

                <ToggleControl
                    className='mt10'
                    label={__("Set accordion icon:", "b-accordion")}
                    checked={accordionIcon?.isIcon}
                    onChange={(val) => setAttributes({ accordionIcon: { ...accordionIcon, isIcon: val } })}
                />

                {/* Icon alignment select option */}
                {
                    accordionIcon?.isIcon && <>
                        {
                            'default' !== theme ? null : <SelectControl
                                className='mt10'
                                label={__("Select your icon position:", "b-accordion")}
                                value={accordionIcon.iconPosition} // This sets the initial value
                                options={[
                                    { label: __('Right Side', 'b-accordion'), value: 'right' },
                                    { label: __('Left Side', 'b-accordion'), value: 'left' },
                                ]}
                                onChange={(val) => setAttributes({ accordionIcon: { ...accordionIcon, iconPosition: val } })}
                            />
                        }

                        <div className="selectIconBtn" style={{ marginTop: "15px" }}>
                            <h3 style={{ display: "flex", alignItems: "center", gap: "3px", marginBottom: "0px" }}>
                                <p style={{ marginTop: "14px", fontSize: "13px" }}>{__("Recommended icons:", "b-accordion")}</p>
                                <AiFillCheckCircle style={{ fontSize: "12px", color: "#1C1678" }} />
                            </h3>
                            <button onClick={() => handleSelectIcon('First', 'Second')}>
                                <IoIosArrowForward color="#121481" width="24" height="24" />
                            </button>
                            <button onClick={() => handleSelectIcon('Third', 'Four')}>
                                <BsPlus color="#121481" width="24" height="24" />
                            </button>
                            <button onClick={() => handleSelectIcon('Five', 'Six')}>
                                <FiArrowRightCircle color="#121481" width="24" height="24" />
                            </button>
                            <button onClick={() => handleSelectIcon('Seven', 'Eight')}>
                                <AiFillCaretRight color="#121481" width="24" height="24" />
                            </button>
                            <button onClick={() => handleSelectIcon('Nine', 'Ten')}>
                                <BsEyeFill color="#121481" width="24" height="24" />
                            </button>
                            <button onClick={() => handleSelectIcon('Eleven', 'Twelve')}>
                                <AiOutlineCheckCircle color="#121481" width="24" height="24" />
                            </button>
                        </div>
                    </>
                }

            </PanelBody>
        </>
    );
};

export default Genaral;
