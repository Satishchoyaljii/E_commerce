import React, { useState, useEffect } from "react";
import { FaTrash, FaMinus, FaPlus } from "react-icons/fa";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import Prodetailed from "./Prodetailed";

const All = () => {
    const { product_subsub } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { products, product, loading, error } = useSelector(
        (state) => state.products_data
    );
    //  Filter products
    const filteredProducts = products.filter(
        (product) => product.subSub === product_subsub
    );

    // console.log("ALL products",filteredProducts)

    const convertBufferImage = (bufferObj) => {
        if (!bufferObj) return "";
        return `data:image/webp;base64,${btoa(
            String.fromCharCode(...bufferObj.data)
        )}`;
    };

    return (
        <div className='main mt-3'>

            <div className="headings">
                <h2 className="products_name">

                </h2>

                <p className="showings">

                </p>
            </div>
            {/* //! products */}

            <div className="products">
                {
                    filteredProducts.map((pro) => {


                        const sellingPrice = pro.product_pricing?.[0]?.selling_price || "";
                        const mrp = pro.product_pricing?.[0]?.mrp || "";
                        const brand = pro.brand_model?.[0]?.brand || "";
                        const model = pro.brand_model?.[0]?.model || "";
                        const name = `${brand} ${model}`;
                        const product_mrp = Number(mrp.replace(/,/g, ""));
                        const product_selling_price = Number(sellingPrice.replace(/,/g, ""));
                        const percentage = Math.round(((product_mrp - product_selling_price) / product_mrp) * 100);
                        const saving = product_mrp - product_mrp;


                        const imageSrc = convertBufferImage(pro.images?.[0]?.data);

                        return (
                            <div
                                key={pro._id}
                                className="product_card grid grid-cols-12 gap-6 p-5 mt-4 bg-white border rounded-md hover:shadow-md transition"
                            >
                                {/* LEFT: IMAGE */}
                                <div className="col-span-12 md:col-span-2 flex justify-center items-center">
                                    <img
                                        src={imageSrc}
                                        alt={name}
                                        className="h-40 object-contain"
                                    />
                                </div>

                                {/* CENTER: NAME + DETAILS */}
                                <div className="col-span-12 md:col-span-7 mx-5">
                                    <h2 className="text-base font-semibold text-gray-800 leading-snug">
                                        {name}
                                    </h2>   
                                    <div className="specifications mx-5 mt-1">
                                        <Prodetailed whole_product_data={pro}/>
                                    </div>
                                </div>

                                {/* RIGHT: PRICE */}
                                <div className="col-span-12 md:col-span-3 text-left md:text-right">
                                    <div className="text-2xl font-bold text-gray-900">
                                        ₹{sellingPrice}
                                    </div>

                                    <div className="flex md:justify-end gap-2 items-center mt-1">
                                        <span className="line-through text-sm text-gray-500">
                                            ₹{mrp}
                                        </span>
                                        <span className="text-sm text-green-600 font-semibold">
                                            {percentage}% off
                                        </span>
                                    </div>

                                    
                                </div>
                            </div>

                        )
                    })
                }

            </div>

        </div>
    )
}

export default All
