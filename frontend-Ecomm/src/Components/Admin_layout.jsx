import React from 'react'
import { MdOutlineDashboard } from "react-icons/md";
import { CiShop } from "react-icons/ci";
import { BsShop, BsGraphUpArrow } from "react-icons/bs";
import { TbUsers, TbSpeakerphone } from "react-icons/tb";
import { NavLink, Outlet } from "react-router-dom";
import Sidebarlinks from './dashboard/Sidebarlinks';
const Admin_layout = () => {
    return (
        <div className=' border-2 min-h-screen flex px-6'>
            {/* Sidebar */}
            <aside className="w-64 bg-white text-black ite py-4 min-h-screen shadow-2xl border border-gray-400">
                <h2 className="text-2xl font-bold mb-6 text-center">Admin Panel</h2>
                <div className="border-b-1 w-full"></div>

                <nav className="mt-3">

                    <div className="links flex flex-col gap-4  px-10">
                        <Sidebarlinks to="dashboard" icon={<MdOutlineDashboard />}>Dashboard</Sidebarlinks>
                        <Sidebarlinks to="products_dashboard" icon={<CiShop />}>Products</Sidebarlinks>
                        <Sidebarlinks to="inventory" icon={<BsShop />}>Inventory</Sidebarlinks>
                        <Sidebarlinks to="sellers" icon={<TbUsers />}>Sellers</Sidebarlinks>
                        <Sidebarlinks to="promotions" icon={<TbSpeakerphone />}>Promotions</Sidebarlinks>
                        <Sidebarlinks to="analytics" icon={<BsGraphUpArrow />}>Analytics</Sidebarlinks>
                    </div>
                </nav>
            </aside>

            {/* Dynamic Content */}
            <main className="flex-1 p-6 bg-gray-100">
                <Outlet />
            </main>

        </div>
    )
}

export default Admin_layout
