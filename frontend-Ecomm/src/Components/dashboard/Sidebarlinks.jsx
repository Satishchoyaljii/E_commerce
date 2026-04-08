import React from 'react'
import { NavLink } from "react-router-dom";
const Sidebarlinks = ({to,icon,children }) => {
  return (
    <div>
      <NavLink 
      to={to}
      className={({ isActive }) =>
        ` hover:border-2 p-1 rounded-lg hover:bg-blue-200 hover:text-primary font-semibold flex items-center gap-2 transition duration-200 ${isActive ? "border-2 bg-blue-200 text-primary" : ""}`
      }
      >
         <span className="text-xl">{icon}</span>
          {children}
      </NavLink>
    </div>
  )
}

export default Sidebarlinks
