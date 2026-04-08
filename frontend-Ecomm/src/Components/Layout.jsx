import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
const Layout = () => {
    return (
        <div className='max-w-8xl mx-auto px-6 pt-20 '>
            <Header />
            <Outlet />
            {/* <Footer /> */}
        </div>
    )
} 
export default Layout
