import React, { useState } from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import categories from "../data/Top_categories";

const Top_categories = () => {
    const [ishover, set_isHover] = useState(null);       // main category hover
    const [activeSubIdx, setActiveSubIdx] = useState(0); // left-side hover inside mega menu

    const mode = useSelector((state) => state.theme.mode);
    const showArrowOn = ["Electronics", "Home & Furniture", "Fashion"];

    return (
        <div className="main_shop_cat relative mt-1">
            {/* //! Headings section */}
            <div className="headings_section flex justify-between px-0.5">
                <h2 className="headings font-semibold text-xl">
                    Shop From <span className="text-primary">Top Categories</span>
                    <div className="borderr border-2 border-primary rounded-2xl mt-0.5"></div>
                </h2>

                <p className="viewAll flex items-center gap-1 text-primary text-lg">
                    View All{" "}
                    <span>
                        <FaLongArrowAltRight
                            className={`${mode === "dark" ? "text-white" : "text-black"}`}
                        />
                    </span>
                </p>
            </div>

            {/* //! Categories */}
            <div className="categories flex justify-between gap-6 p-2 relative mt-2">
                {categories.map((cat, idx) => {
                    const categoryLink = `/categories/${cat.name.toLowerCase()}`;
                    const Showarrow = showArrowOn.includes(cat.name);
                    const hover = ishover === idx;
                    const cardBaseClass = `
            w-28 h-28 rounded-full flex items-center justify-center transition
            ${mode === "dark" ? "bg-gray-700" : "bg-gray-100"}
          `;
                    const cardHoverClass =
                        idx === 0
                            ? "border-2 border-primary"
                            : "hover:ring-2 hover:ring-[#008ECC]";

                    return (
                        <div
                            key={idx}
                            className="flex flex-col items-center relative"
                            onMouseEnter={() => {
                                set_isHover(idx);
                                setActiveSubIdx(0); // reset active left item
                            }}
                            onMouseLeave={() => set_isHover(null)}
                        >
                            {/*//!  Circle image  link categorys*/}
                            {["Mobile", "Grocery", "Appliances"].includes(cat.name) ? (
                                <NavLink to={categoryLink}>
                                    <div className={`${cardBaseClass} ${cardHoverClass}`}>
                                        <img
                                            src={cat.img}
                                            alt={cat.name}
                                            className="w-18 h-18 object-contain"
                                        />
                                    </div>
                                </NavLink>
                            ) : (
                                <div className={`${cardBaseClass} ${cardHoverClass}`}>
                                    <img
                                        src={cat.img}
                                        alt={cat.name}
                                        className="w-18 h-18 object-contain"
                                    />
                                </div>
                            )}

                            {/* //! Name + arrow */}
                            <div className="name_arrow flex items-center gap-1 mt-2 whitespace-nowrap">
                                <span>{cat.name}</span>
                                {Showarrow &&
                                    (hover ? (
                                        <IoIosArrowUp className="text-lg text-[#008ECC]" />
                                    ) : (
                                        <IoIosArrowDown className="text-lg text-[#008ECC]" />
                                    ))}
                            </div>

                            {/* //!MegaDropdown */}

                            {hover && cat.subItems && Array.isArray(cat.subItems) && (
                                <div
                                    className={`
                    absolute top-full left-1/2 transform -translate-x-1/2
                    w-[400px] h-[400px] flex border shadow-lg z-50
                    ${mode === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"}
                  `}
                                >
                                    {/* Left panel */}
                                    <div className="w-1/2 border-r overflow-y-auto">
                                        <ul>
                                            {cat.subItems.map((sub, subIdx) => (

                                                <NavLink to={`/${sub.name}`}>
                                                    <li
                                                        key={subIdx}
                                                        className={`px-4 py-2 cursor-pointer ${activeSubIdx === subIdx
                                                            ? "bg-blue-100 text-primary"
                                                            : "hover:bg-gray-100"
                                                            }`}
                                                        onMouseEnter={() => setActiveSubIdx(subIdx)}
                                                    >
                                                        {sub.name}
                                                    </li>
                                                </NavLink>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Right panel */}
                                    <div className="w-1/2 p-4 overflow-y-auto ">
                                        {cat.subItems[activeSubIdx]?.subcategories?.map(
                                            (item, i) => (
                                                <NavLink to={`/${item}`}>
                                                    <p
                                                        key={i}
                                                        className="px-2 py-1 cursor-pointer hover:text-primary text-sm"
                                                    >
                                                        {item}
                                                    </p>
                                                </NavLink>
                                            )
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            <div className="border border-primary rounded-3xl mt-1"></div>
        </div>
    );
};

export default Top_categories;
