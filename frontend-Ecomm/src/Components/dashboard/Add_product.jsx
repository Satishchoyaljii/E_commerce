import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import { FaHome } from "react-icons/fa";
import { IoArrowBackCircleSharp } from "react-icons/io5";
import CategorySelector from './CategorySelector';
import ProductDetails from './ProductsDetails';
import ProductImageUpload from './ProductImageUpload'
import { useSelector, useDispatch } from "react-redux";
import { Add_products_data } from '../../Features/products/Products_data'

const Add_product = () => {
    const dispatch = useDispatch();
    // these contain only category data which you choose product category section
    const [category, setCategory] = useState({});
    // these contain only input fields data from ProductDetails.jsx
    const [inputFeildsData, setinputFeildsData] = useState({})
    // console.log(inputFeildsData)

    //these contain product images
    const [productImg, setproductImg] = useState({})

    // these contain product details from ProductDetails.jsx and product images 
    const [Product_data, setProduct_data] = useState({ ...inputFeildsData })

    useEffect(() => {
        setProduct_data({
            ...category,
            ...inputFeildsData,
            images: productImg,
        });
    }, [category, inputFeildsData, productImg]);

    // console.log(Product_data)
    const handleSubmit = () => {
        // If you are sending images (File objects), use FormData
        const formData = new FormData();

        // append text fields
        Object.keys(Product_data).forEach((key) => {
            const value = Product_data[key];

            if (key === "images" || key === "variations") return;

            if (typeof value === "object" && value !== null) {
                formData.append(key, JSON.stringify(value)); // ✅ Fix nested objects
            } else {
                formData.append(key, value);
            }
        });

        //  stringify variations
        if (Product_data.variations) {
            formData.append("variations", JSON.stringify(Product_data.variations));
        }

        // append image files
        if (Product_data.images && Product_data.images.length > 0) {
            Product_data.images.forEach((file) => {
                formData.append("images", file);
            });
        }

        // console.log("from data",formData);

        dispatch(Add_products_data(formData));
    };
    return (
        <div className='main_div bg-gray-100 '>
            <div className="heading flex justify-between items-center">
                <div className="div">
                    <h1 className='text-3xl font-bold'>Add New Product</h1>
                    <p className='text-gray-700'>Fill in the details below to add new product to your catalog.</p>
                </div>

                <div className="btns flex gap-2">
                    <NavLink to={`/`}>
                        <button className='border-2 border-primary p-1.5 rounded-xl bg-blue-100 font-semibold text-primary flex items-center gap-1 text-xl cursor-pointer'>
                            <span className='text-2xl'> <FaHome /> </span> Home
                        </button>
                    </NavLink>


                    <button className='border-2 border-red-500 p-1.5 rounded-xl bg-red-100 font-semibold text-red-500 flex items-center gap-1 text-xl cursor-pointer'>
                        <span className='text-2xl'> <IoArrowBackCircleSharp /> </span> Back
                    </button>

                </div>
            </div>
            {/* select categories */}
            <div className="categories border border-gray-400 p-4 bg-white rounded-md mt-4">
                <h3 className='text-xl font-semibold mb-2'>Product Category</h3>
                <CategorySelector onCategoryChange={(data) => setCategory(data)} />
            </div>
            {/* products details */}

            <div className="products_details border border-gray-400 p-4 bg-white rounded-md mt-4">
                <h3 className='text-xl font-semibold mb-2'>Product Details</h3>
                <ProductDetails onInputFieldsChange={(data) => setinputFeildsData(data)} category={category} />
            </div>

            {/* products images */}
            <div className="products_details border border-gray-400 p-4 bg-white rounded-md mt-4">
                <h3 className='text-xl font-semibold mb-2'>Product Images</h3>
                <ProductImageUpload onInputImagesChange={(data) => setproductImg(data)} />
            </div>

            <div className="btn ">
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none mt-5"
                    onClick={handleSubmit}>
                    Submit product data
                </button>
            </div>
        </div>
    )
}

export default Add_product
