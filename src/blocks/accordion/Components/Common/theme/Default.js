import { useEffect, useRef, useState } from 'react';
import { runAccordion } from '../../../utils/functions';
import { renderToString } from '@wordpress/element';
import Accordions from '../Accordions';
import { prefix } from '../../../utils/data';

const Default = ({ attributes, id }) => {
    const { accordions, layout, accordionIcon } = attributes;

    const babAccordion = useRef(null);

    const [activeIndex] = useState(0);


    useEffect(() => {
        if (!babAccordion.current) {
            return;
        }

        babAccordion.current.innerHTML = renderToString(<Accordions accordions={accordions} accordionIcon={accordionIcon} />);

        runAccordion(attributes, id, true, { activeIndex }, babAccordion.current);
    }, [accordions, layout, accordionIcon?.isIcon, accordionIcon?.upIcon, accordionIcon?.downIcon, accordionIcon?.iconColor]);


    return (
        <div>
            <dl className={`${prefix} ${layout || 'vertical'}`} ref={babAccordion}></dl>
        </div>
    );
};

export default Default;