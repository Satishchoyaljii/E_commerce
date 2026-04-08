import { useState, useEffect } from 'react'
import { check_seller_login } from './Features/authentication/Seller_auth'
//! products from DB 
import { Get_products_data } from "./Features/products/Products_data";
import Layout from './Components/Layout'
import Error_page from './Pages/Error_page'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import './Style/App.css'
import { useSelector, useDispatch } from "react-redux";
import Home from './Pages/Home'
import Seller_login from './Pages/seller/Seller_login'
import Seller_signUP from './Pages/seller/Seller_signUP'
import Admin_deshboard from './Pages/admin/Admin_deshboard'
import Seller_deshboard from './Pages/seller/Seller_deshboard'
import Seller_page from './Pages/seller/Seller_page'
import Seller_header from './Components/Seller_header'
import Seller_layout from './Components/Seller_layout'
import Admin_layout from './Components/Admin_layout'
import Products_deshboard from './Components/dashboard/Products_deshboard'
import ProductList from './Pages/admin/Products_deshboard'
import Inventory from "./Components/dashboard/Inventory"
import Add_product from './Components/dashboard/Add_product'
import Detailed_product_page from './Pages/Detailed_product_page';
import Add_to_cart from './Components/Add_to_cart';
import { Get_cart_products_data } from './Features/Cart/Cart_slice';
import All from './Pages/All/All';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <Error_page />,
    children: [
      { path: "/", element: <Home /> },
      { path: "detailed_product_page/:id", element: <Detailed_product_page /> },
      {path:"Add_to_cart" ,element:<Add_to_cart/>},
      {path:"All/:product_subsub" ,element:<All/>}
    ]
  },
  {
    path: "/Become_seller",
    element: <Seller_layout />,
    children: [
      { index: true, element: <Seller_page /> },
      { path: "seller_authentication", element: <Seller_login /> },
      { path: "vendor_singUp", element: <Seller_signUP /> },
      { path: "Seller_Deshboard", element: <Seller_deshboard /> }
    ]
  },
  {
    path: "/Admin_Deshboard",
    element: <Admin_layout />,
    children: [
      { path: "dashboard", element: <Admin_deshboard /> },
      {
        path: "products_dashboard",
        element: <Products_deshboard />,
        children: [
          { index: true, element: <ProductList /> }, // its product deshboard
          { path: "Add_product_page", element: <Add_product /> }
        ]
      },
      {
        path:"inventory",element:<Inventory/>
      }
    ]
  }
])

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(check_seller_login());
    dispatch(Get_products_data());
    dispatch(Get_cart_products_data());
  }, [dispatch]);

  const mode = useSelector((state) => state.theme.mode);

  const { products, product, loading, error } = useSelector(
    (state) => state.products_data
  );

  const { cart_products, cart_error, cart_message} = useSelector(
    (state) => state.cart
  );

  // console.log("cart_products",cart_products)
  // console.log("product",product)

  return (
    <div className={`${mode === 'dark' ? "bg-gray-900 text-white" : "bg-white text-black"} min-h-screen relative`}>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
