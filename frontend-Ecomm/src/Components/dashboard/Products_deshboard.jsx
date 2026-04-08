import React from "react";
import { Outlet } from "react-router-dom";

const Products_deshboard = () => {
  return (
    <div className="main_prodcts">
      <Outlet />
    </div>
  );
};

export default Products_deshboard;
