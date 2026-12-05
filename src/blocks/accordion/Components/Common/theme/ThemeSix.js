import "../../../style.scss";
import { useEffect, useRef, useState } from "react";
import { slideDown, slideUp } from '../animation/animaton';
import { BiMinus, BsPlus, IoIosArrowDown, IoIosArrowForward } from '../../../utils/icons';
import { AiFillCaretDown, AiFillCaretRight, AiOutlineCheckCircle, AiOutlineCloseCircle, BsEyeFill, BsEyeSlashFill, FiArrowDownCircle, FiArrowRightCircle } from '../../../utils/iconsTypes';


export default function Accordions({ attributes }) {

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };
  const { accordions = [], accordionIcon } = attributes || {};
  const { upIcon, downIcon, iconColor } = accordionIcon;

  const [openIndex, setOpenIndex] = useState(null);

  const refs = useRef([]);

  useEffect(() => {
    refs.current.forEach((el, i) => {
      if (!el) return;

      if (openIndex === i) {
        slideDown(el, 600);
      } else {
        slideUp(el, 600);
      }
    });
  }, [openIndex]);

  return (
    <div className="themeSix accordionCommonStyle">
      <div className="accordions">
        {accordions.map((item, i) => (
          <li className="accordion item-box" key={i}>
            <div className="accBtn  question-div" onClick={() => toggle(i)}>
              <span className="question item-title">{item.title}</span>

              <div className="icons  item-title">
                {
                  accordionIcon?.isIcon === true && (openIndex === i ?
                    <span className='expanded'>
                      {
                        downIcon === "down" && <BiMinus color={iconColor} />
                      }

                      {
                        downIcon === "Second" && <IoIosArrowDown color={iconColor} />
                      }

                      {
                        downIcon === "Four" && <BiMinus color={iconColor} />
                      }

                      {
                        downIcon === "Six" && <FiArrowDownCircle color={iconColor} />
                      }

                      {
                        downIcon === "Eight" && <AiFillCaretDown color={iconColor} />
                      }

                      {
                        downIcon === "Ten" && <BsEyeSlashFill color={iconColor} />
                      }

                      {
                        downIcon === "Twelve" && <AiOutlineCloseCircle color={iconColor} />
                      }

                    </span> :

                    <span className='collapsed'>
                      {
                        upIcon === "up" && <BsPlus color={iconColor} />
                      }
                      {
                        upIcon === "First" && <IoIosArrowForward color={iconColor} />
                      }
                      {
                        upIcon === "Third" && <BsPlus color={iconColor} />
                      }
                      {
                        upIcon === "Five" && <FiArrowRightCircle color={iconColor} />
                      }
                      {
                        upIcon === "Seven" && <AiFillCaretRight color={iconColor} />
                      }
                      {
                        upIcon === "Nine" && <BsEyeFill color={iconColor} />
                      }
                      {
                        upIcon === "Eleven" && <AiOutlineCheckCircle color={iconColor} />
                      }
                    </span>)
                }
              </div>

            </div>

             <div
              className="acc-content-wrapper"
              ref={(el) => (refs.current[i] = el)}
              style={{ display: "none" }}
            >
              <div>
                <div
                  className="acc-content accContent"
                  dangerouslySetInnerHTML={{ __html: item.content }}
                ></div>
              </div>
            </div>

          </li>
        ))}
      </div>
    </div>
  );
}
