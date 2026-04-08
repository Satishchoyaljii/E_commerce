import React, { useState } from 'react'
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { Handle_seller_logout } from '../Features/authentication/Seller_auth'
const Seller_header = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { islogin } = useSelector(
        (state) => state.seller_auth
    );
    const [ishover, set_ishover] = useState(false)

    const HandleLogout = () =>
    {
        dispatch(Handle_seller_logout());
        alert("logut successfully ")
        navigate("/Become_seller"); 
    }
    return (

        <div className={`shadow-sm p-4 fixed top-0 left-6 right-6 z-40 `}>

            <nav className={`navigations flex items-center justify-between`}>
                {/* left */}
                <div className="left flex items-center gap-10">

                    <div className="logo text-2xl font-bold text-primary">
                        <h2>Seller's Hub</h2>
                    </div>

                    <div className="sell_online flex items-center gap-1 transform transition-all duration-200 relative  p-2"
                        onMouseEnter={() => set_ishover(true)}
                        onMouseLeave={() => set_ishover(false)}>

                        <div className="first flex items-center gap-1">

                            <p className="heading text-xl">Sell online</p>

                            <div className="arrows"
                            >
                                {
                                    ishover ? <IoIosArrowUp className='text-primary' /> : <IoIosArrowDown className='text-primary' />
                                }
                            </div>

                        </div>

                        <div className="drop_down">

                            {
                                ishover && (<ul className={`flex flex-col gap-2 shadow-lg rounded-md p-4 z-50
      transform transition-all duration-800 ease-in-out absolute -left-3 top-8 w-[180px] bg-white` }>

                                    <NavLink>
                                        <li className='cursor-pointer hover:text-blue-500'>Create Account</li>
                                    </NavLink>

                                    <NavLink>
                                        <li className='cursor-pointer hover:text-blue-500'>List Products</li>
                                    </NavLink>

                                    <NavLink>
                                        <li className='cursor-pointer hover:text-blue-500'>Receive Payments</li>
                                    </NavLink>

                                    <NavLink>
                                        <li className='cursor-pointer hover:text-blue-500'>Help & Support</li>
                                    </NavLink>
                                </ul>
                                )
                            }
                        </div>
                    </div>
                </div>

                {/* right */}
                <div className="right flex gap-6 items-center">
                    <div className="login text-xl cursor-pointer border-2 border-primary rounded-lg p-2.5">

                        {
                            islogin ? <button onClick={() => HandleLogout()} className=' cursor-pointer'>Logout</button> : <NavLink to={`seller_authentication`}>
                                <button className='cursor-pointer'>Login</button>
                            </NavLink>
                        }

                    </div>

                    <div className="start_selling text-xl cursor-pointer border-2 p-2.5 bg-blue-100 font-semibold rounded-lg">
                        <NavLink to={`/Admin_Deshboard`}>
                        <button className='cursor-pointer'>Start Selling</button>
                        </NavLink>
                    </div>

                </div>

            </nav>

        </div>
    )
}

export default Seller_header
