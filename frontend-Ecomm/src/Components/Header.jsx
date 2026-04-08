import React, { useState } from 'react'
import {
  FaBars, FaSearch, FaUser, FaShoppingCart, FaHeart, FaShopify, FaBoxOpen, FaRegUserCircle
} from 'react-icons/fa';
import { MdDarkMode, MdLightMode, MdLogout } from "react-icons/md";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme, setTheme } from '../Features/theme/themeSlice'

import { Handle_seller_logout } from '../Features/authentication/Seller_auth'
const Header = () => {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode); // its val is light or dark based on click 
  const { islogin } = useSelector(
    (state) => state.seller_auth
  );
  const [isopen, set_isopen] = useState(false)
  const [ishover, set_ishover] = useState(false)

  const toggle_open = () => {
    set_isopen((pre) => !pre)
  }

  return (
    <div className={`main_header shadow-sm p-4 fixed top-0 left-6 right-6 z-50
      ${mode === 'dark' ? "dark-mode_800" : "bg-white"}
    `}>
      {/* //! side bar  */}

      {
        isopen && (
          <div className="slider">
            <ul>
              <li> items</li>
              <li> items</li>
              <li> items</li>
              <li> items</li>
              <li> items</li>
            </ul>
          </div>
        )
      }


      {/*//! navigation */}

      <nav className={`flex justify-between items-center  relative ${mode === 'dark' ? "dark-mode_800" : "bg-white"}
      `}>
        {/* //! left  */}
        <div className="left flex gap-2 items-center ">

          <button className={`heambergur bg-blue-50 p-2 rounded-lg cursor-pointer ${mode === 'dark' ? " bg-gray-700" : "bg-blue-50"}`}
            onClick={() => toggle_open()}>
            <FaBars className={`text-lg ${mode === 'dark' ? "text-white dark" : "text-primary"}`} />
          </button>

          <NavLink to='/'>
            <div className="logo text-2xl font-bold text-primary">
              Shop In
            </div>
          </NavLink>

        </div>


        {/* //! middle search  */}

        <div className={`middle search flex items-center g-1 border-2 border-blue-200 w-1/3 px-4 py-2 rounded-lg ${mode === "dark" ? "bg-gray-700" : "bg-gray-100"} `}>

          <FaSearch className={`mr-2 ${mode === "dark" ? "text-white" : "text-primary"}`} />
          <input type="text"
            placeholder='Search essentials, groceries and more...'
            className={`flex-grow bg-transparent outline-none text-sm p-1 w-sm ${mode === "dark" ? "text-white placeholder-gray-300" : "placeholder-gray-500"}`}
          />

        </div>


        {/* //! right */}
        <div className="right relative w-[30%] ">

          <ul className='flex justify-between items-center'>

            <li className='flex items-center gap-1 cursor-pointer'>
              <button onClick={() => dispatch(toggleTheme())}
                className='cursor-pointer'>
                {
                  mode === 'light' ? <MdLightMode className='text-2xl' /> : <MdDarkMode className='text-2xl text-white' />
                }
              </button>
            </li>

            {/* //! user */}

            <li
              className={`flex flex-col text-xl relative transform transition-all duration-200 ${ishover ? `border-2 border-blue-300 rounded-lg p-0.5 shadow-sm` : "border-2 border-blue-300 rounded-lg p-0.5"}`}
              onMouseEnter={() => set_ishover(true)}
              onMouseLeave={() => set_ishover(false)}
            >
              <div className="first flex items-center gap-1 cursor-pointer">

                <div className="logo">
                  <FaRegUserCircle className="text-2xl text-primary" />
                </div>

                <p className="user_name text-xl">Satish</p>

                <div className="arrow">
                  {ishover ? <IoIosArrowUp className='text-primary' /> : <IoIosArrowDown className='text-primary' />}
                </div>

              </div>

              {/* //! ul of user */}
              {ishover && (
                <ul className={`absolute left-0 top-8  flex flex-col gap-2 shadow-lg rounded-md p-2 z-50 bg-white
      transform transition-all duration-800 ease-in-out
      ${ishover ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"}
    `}>
                  <li className="flex items-center gap-2 cursor-pointer hover:text-blue-500">
                    <FaUser className='text-primary' />Profile
                  </li>
                  <li className="flex items-center gap-2 cursor-pointer hover:text-blue-500">
                    <FaBoxOpen className='text-primary' /> Order
                  </li>
                  <li className="flex items-center gap-2 cursor-pointer hover:text-blue-500">
                    <FaHeart className='text-red-500' /> Wishlist
                  </li>
                  <li className="flex items-center gap-2 cursor-pointer hover:text-blue-500">
                    <MdLogout className='text-primary' /> Logout
                  </li>
                </ul>
              )}
            </li>
            <div className={`w-[1px] h-6 bg-gray-300`} />
            {/* cart */}
            <li>
              <div className="cart_length">

              </div>

              <NavLink to={`Add_to_cart`}>

                <div className="cart_content flex items-center gap-1 text-xl cursor-pointer">

                  <span><FaShoppingCart className='text-primary' /></span> Cart
                </div>
              </NavLink>

            </li>

            <div className={`w-[1px] h-6 bg-gray-300`} />

            <div className="islogin flex items-center gap-1 text-xl cursor-pointer">
              {
                <NavLink to={`/Become_seller`}>
                  <li className={` flex items-center gap-1 text-xl cursor-pointer `}>
                    <span> <FaShopify className='text-primary' /> </span> Become a seller
                  </li>
                </NavLink>
              }
            </div>
          </ul>
        </div>
      </nav>
    </div>
  )
}

export default Header
