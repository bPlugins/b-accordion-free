import { getColorsCSS, getBorderBoxCSS, getTypoCSS, getShadowCSS, getBoxCSS } from '../../../../../../bpl-tools/utils/getCSS';

import { mobileBreakpoint, tabBreakpoint } from '../../../../../../bpl-tools/utils/data';

const Style = ({ attributes, id }) => {

	const { textAlign, titleTypo, titleColors, accordionIcon, titleActiveColors, titleBorder = {}, contentTypo, contentColors, theme, shadow, itemPadding = {}, itemBorderRadius = {} } = attributes;

	const { normal: nBorder, active: aBorder } = titleBorder;

	const { iconColor, activeIconColor } = accordionIcon;


	const mainSl = `#${id} .accordion-main-wrapper`;
	const accordionSl = `#${id} .babAccordion`;
	const titleSl = `#${id} .babAccordion dt`;
	const accItemSl = `${mainSl} .acc-btn `;
	const accActiveItemSl = `#${id} .acc-btn.open `;
	const activeIconColorSl = `#${id} .acc-btn.open .icon svg`;
	const accContentWrapperSl = `${mainSl} .acc-content-wrapper`;
	const accContentSl = `${mainSl} .acc-content`;
	const questionDivSl = `${mainSl} .question-div`;

	const accBtnSl = `${mainSl} .accBtn`;

	// Theme One (themeSix) items
	const itemBoxSl = `${mainSl} .item-box`
	const itemTitleSL = `${mainSl} .item-title`
	const itemOpenBoxSl = `${mainSl} .item-box.open`
	const iconSl = `${mainSl} .icon `;
	const iconOpenSl = `${mainSl} .icon.open `;
	const iconSvgSl = `${mainSl} .icons svg`


	return (
		<style
			dangerouslySetInnerHTML={{
				__html: `
				 ${theme === 'default' ? `
					${getTypoCSS('', titleTypo)?.googleFontLink}
				    ${getTypoCSS('', contentTypo)?.googleFontLink}
				    ${getTypoCSS(`${accordionSl} dt`, titleTypo)?.styles}
				    ${getTypoCSS(`${accordionSl} dd`, contentTypo)?.styles}

				    ${accordionSl} dt,
				    ${accordionSl} dd {
				    	text-align: ${textAlign};
				    }

				    ${titleSl} {
				    	${getColorsCSS(titleColors)}
				    	display: flex;
				    	align-items: center;
				    	flex-direction: ${accordionIcon.iconPosition === 'left' ? 'row-reverse' : 'row'};
    			    	justify-content: ${accordionIcon.iconPosition === 'left' ? 'start' : 'space-between'};
				    	padding: 10px;
				    	background-color: ${titleColors.backgroundColor};
				    	${getBorderBoxCSS(nBorder)}
				    }

				    ${titleSl}.accordionExpanded {
				    	${getColorsCSS(titleActiveColors)}
				    	${getBorderBoxCSS(aBorder)}
				    }

				    ${titleSl}.accordionExpanded .icon {
				    	color: ${titleActiveColors.textColor};
				    }

				    ${accordionSl} dd {
				    	${getColorsCSS(contentColors)};
				    } `   : `

					${getTypoCSS('', titleTypo)?.googleFontLink}
				    ${getTypoCSS('', contentTypo)?.googleFontLink}

				    ${getTypoCSS(accItemSl, titleTypo)?.styles}
				    ${getTypoCSS(itemTitleSL, titleTypo)?.styles}
				    ${getTypoCSS(accContentSl, contentTypo)?.styles}

					${accItemSl} {
					   ${getColorsCSS(titleColors)}
					   ${getBorderBoxCSS(nBorder)};

					}
					${accBtnSl}{
					   ${getColorsCSS(titleColors)}
					}
					${accActiveItemSl}{
					   ${getColorsCSS(titleActiveColors)} !importance;
					   ${getBorderBoxCSS(aBorder)}
					}

					${accContentWrapperSl}{
					   ${getColorsCSS(contentColors)}

					}
					${iconSvgSl}{
					    ${getColorsCSS(titleActiveColors)}
					}

					${activeIconColorSl}{
					   color : ${activeIconColor};
					}

		            ${accItemSl}{
					    padding: ${getBoxCSS(itemPadding?.desktop)};
				    }
					${itemBoxSl}{
					   border-radius: ${getBoxCSS(itemBorderRadius?.desktop)};
					}
		            ${tabBreakpoint}{
		               ${accItemSl}{
					      padding: ${getBoxCSS(itemPadding?.tablet)};
					   }
					   ${itemBoxSl}{
					      border-radius: ${getBoxCSS(itemBorderRadius?.tablet)};
					   }
		            }
		            ${mobileBreakpoint}{
		               ${accItemSl}{
					      padding: ${getBoxCSS(itemPadding?.mobile)};
					   }
						${itemBoxSl}{
					      border-radius: ${getBoxCSS(itemBorderRadius?.mobile)};
					   }
		            }

		            ${questionDivSl}{
					    padding: ${getBoxCSS(itemPadding?.desktop)};
				    }
		            ${tabBreakpoint}{
		               ${questionDivSl}{
					      padding: ${getBoxCSS(itemPadding?.tablet)};
					   }
		            }
		            ${mobileBreakpoint}{
		               ${questionDivSl}{
					      padding: ${getBoxCSS(itemPadding?.mobile)};
					   }
		            }

					${itemBoxSl}{
					  ${getBorderBoxCSS(nBorder)};
					  box-shadow: ${getShadowCSS(shadow)};
					}
					${itemOpenBoxSl}{
					  ${getBorderBoxCSS(aBorder)}
					}
					${iconSl}{
					 color: ${iconColor};
					}
					${iconOpenSl}{
					 color: ${activeIconColor};
					 fill:  ${activeIconColor};
					}

				  `
					}

				`.replace(/\s+/g, ' '),
			}}
		/>
	);
};
export default Style;
