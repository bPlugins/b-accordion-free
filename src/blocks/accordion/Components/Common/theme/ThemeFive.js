import { useState, useRef, useEffect } from "react";
import "../../../style.scss";
import { slideDown, slideUp } from '../animation/animaton';
import { BiMinus, BsPlus, IoIosArrowDown, IoIosArrowForward } from '../../../utils/icons';
import { AiFillCaretDown, AiFillCaretRight, AiOutlineCheckCircle, AiOutlineCloseCircle, BsEyeFill, BsEyeSlashFill, FiArrowDownCircle, FiArrowRightCircle } from '../../../utils/iconsTypes';

export default function ThemeFive({ attributes }) {
  const { accordions = [], accordionIcon } = attributes || {};
  const { upIcon, downIcon, iconColor } = accordionIcon;

  const [openIndex, setOpenIndex] = useState(null);

  const refs = useRef([]);

  useEffect(() => {
    refs.current.forEach((el, i) => {
      if (!el) return;

      if (openIndex === i) {
        slideDown(el, 500);
      } else {
        slideUp(el, 500);
      }
    });
  }, [openIndex]);

  return (
    <div className="themeFive accordionCommonStyle">
      <div className="acc-container">
        {accordions.map((item, index) => (
          <div key={index} className={`acc-item ${index === 0 ? "acc-top" : ""}`}>

            <div
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className={`acc-btn ${openIndex === index ? "open" : ""}`}
            >
              <span className="acc-btn-text">{item.title}</span>
              <span className="icon">
                {
                  accordionIcon?.isIcon === true && (openIndex === index ?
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
              </span>
            </div>

            <div
              className="acc-content-wrapper"
              ref={(el) => (refs.current[index] = el)}
              style={{ overflow: "hidden", display: "none" }}
            >
              <div>
                <div
                  className="acc-content"
                  dangerouslySetInnerHTML={{ __html: item.content }}
                ></div>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
