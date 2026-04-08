import React, { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme, setTheme } from '../Features/theme/themeSlice'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const imageList = [
    'Slider/img_1.png',
    'Slider/img_2.jpg',
    'Slider/img_3.png',
    'Slider/img_4.png',
    'Slider/img_5.png'
]

const Slider = () => {
    const mode = useSelector((state) => state.theme.mode);
    const [current_img, Set_currentImg] = useState(0)

    const nextSlide = () => {
        Set_currentImg((prev) => (prev + 1) % imageList.length);

    };

    const previousSlide = () => {
        Set_currentImg((prev) => (prev - 1 + imageList.length) % imageList.length);

    };


    useEffect(() => {
        const timer = setInterval(() => nextSlide(), 5000);
        return () => clearInterval(timer)

    }, []);


    return (
        <div className='main_slider relative mt-5 w-full mx-auto rounded-xl px-5'>

            {/* //! image section */}
            <div className="slide ">

                <NavLink to={`/from_slide_img${current_img}`}>
                    <img src={imageList[current_img]}
                        alt={`slide${current_img}`}
                        className='w-full object-contain h-auto '
                    />
                </NavLink>

            </div>

            {/* //! Arrows */}

            <button
                className={`absolute top-1/2 left-1 transform -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md`}
                onClick={previousSlide}
            >
                <div className={`w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center ${mode === 'dark' ? "" : "bg-gray-200"}`}>
                    <FaChevronLeft className="text-[#008ECC]" />
                </div>
            </button>

            <button
                className='absolute top-1/2 right-1 transform -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md
            '
                onClick={nextSlide}
            >
                
                <div className={`w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center ${mode === 'dark' ? "" : "bg-gray-200"}`}>
                    <FaChevronRight className="text-[#008ECC]" />
                </div>

            </button>

            {/* //! dots  */}

            <div className="dots flex gap-2.5 justify-center absolute left-1/2  bottom-1.5 transform -translate-x-1/2 ">

                {
                    imageList.map((_, idx) => (
                        <div className={`w-3 h-3 rounded-full cursor-pointer ${current_img === idx ? "bg-white" : "bg-gray-500"}`}
                            key={idx}
                            onClick={() => Set_currentImg(idx)}
                        >

                        </div>
                    ))}

            </div>

        </div>
    )
}

export default Slider
