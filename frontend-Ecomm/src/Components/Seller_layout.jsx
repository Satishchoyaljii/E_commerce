import React from 'react'
import { Outlet } from 'react-router-dom'
import Seller_header from './Seller_header'
// import Seller_Footer from './Seller_Footer'
const Seller_layout = () => {
    return (
        <div className='max-w-8xl mx-auto px-6 pt-20 '>
            <Seller_header />
            <Outlet />
            {/* <Seller_Footer /> */}
        </div>
    )
} 
export default Seller_layout
