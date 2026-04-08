import React from 'react'
import { Navigate } from 'react-router-dom';
import { useSelector } from "react-redux";

const ProtectRoutes = ({ children }) => {
    const { islogin } = useSelector(
        (state) => state.seller_auth
    );

    if (islogin) {
        return children;
    }

    return <Navigate to="/Seller_authntication" replace />;
}

export default ProtectRoutes
