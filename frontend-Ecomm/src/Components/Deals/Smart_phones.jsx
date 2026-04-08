import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from "react-redux";
import { FaHeart, FaCartPlus, FaArrowRight } from "react-icons/fa";
import { setProductId, Add_cart_products } from '../../Features/Cart/Cart_slice'

const Smart_phones = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { products, loading, error } = useSelector(
        (state) => state.products_data
    );

    const { cart_products, productId } = useSelector((state) => state.cart);

    const Smart_phone_data = products.filter((data) => data.subSub === "Smart Phone");

    const Handle_cart = (data) => {

        const { _id, product_pricing, brand_model, images } = data;

        const formData = new FormData();
        formData.append("_id", _id);
        formData.append("brand and model", JSON.stringify(brand_model));
        formData.append("product_pricing", JSON.stringify(product_pricing));

        if (images && images.length > 0) {

            formData.append("images", JSON.stringify(images[0]));

        }
        dispatch(setProductId(_id));
        dispatch(Add_cart_products(formData));

    };
    return (
        <div className='mb-10'>
            {/* Heading */}
            <div className="headings_section flex justify-between w-full">
                <div className="heading">
                    <h1 className='font-semibold text-xl'>
                        Grab the best deal on <span className='text-primary font-semibold'>Smartphones</span>
                    </h1>
                    <div className="border-div border-2 border-primary rounded-xl mt-1.5"></div>
                </div>

                <div
                    className="view flex items-center gap-1 border-2 p-0.5 px-1 rounded-xl font-semibold 
          bg-pink-700 text-white 
          hover:bg-white hover:text-black hover:border-pink-700 
          transition-all duration-300 ease-in-out"
                >
                    <p>View All</p>
                    <FaArrowRight />
                </div>
            </div>

            {/* Cards */}
            <div className="card-div_main grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {Smart_phone_data.slice(0, 5).map((e) => {
                    const {
                        brand_model,
                        images,
                        _id,
                        fields: { "product pricing": product_pricing },
                    } = e;

                    const { mrp, selling_price } = product_pricing[0];

                    // Base64 conversion for display
                    let imageSrc = "https://via.placeholder.com/150";
                    if (images && images[0]?.data?.data) {
                        const base64String = btoa(
                            new Uint8Array(images[0].data.data).reduce(
                                (acc, byte) => acc + String.fromCharCode(byte),
                                ""
                            )
                        );
                        imageSrc = `data:${images[0].contentType};base64,${base64String}`;

                    }

                    const mrpNum = Number(mrp.replace(/,/g, ""));
                    const sellNum = Number(selling_price.replace(/,/g, ""));
                    const percentage = Math.round(((mrpNum - sellNum) / mrpNum) * 100);
                    const saving = mrpNum - sellNum;

                    return (
                        <div className="card_section mt-5" key={_id}>
                            <div className="card shadow-md p-2.5 w-56 rounded-lg h-100 relative">
                                <NavLink to={`detailed_product_page/${_id}`}>
                                    <div className="product_img w-30 h-30 mx-auto mt-13 mb-1">
                                        <img
                                            src={imageSrc}
                                            alt="Product"
                                            className="h-[140px] w-[140px] object-contain mx-auto mt-6"
                                        />
                                    </div>
                                </NavLink>

                                <div className="text-content mt-8">
                                    <p className="product_name font-semibold">
                                        {`${brand_model[0].brand} ${brand_model[0].model}`}
                                    </p>

                                    <div className="price">
                                        <p className="selling_price text-green-600 font-semibold">
                                            ₹{selling_price}
                                        </p>
                                        <p className="original_price text-sm line-through">₹{mrp}</p>
                                        <p className="saving_price flex items-center gap-1 text-green-600 font-semibold text-lg">
                                            <span>Save ₹{saving}</span>
                                        </p>
                                    </div>
                                </div>

                                {/* Add to cart button */}
                                <div className="btn absolute bottom-3 right-3 left-3">
                                    <button
                                        className="flex items-center justify-center gap-1.5 border-2 bg-blue-50 border-primary p-1.5 rounded-lg w-full mx-auto font-semibold text-primary text-lg hover:bg-primary hover:text-white transition-all duration-300 ease-in-out"
                                        onClick={() => Handle_cart(e)}
                                    >
                                        Cart <FaCartPlus />
                                    </button>
                                </div>

                                {/* Wishlist and % Off */}
                                <div className="top">
                                    <div className="wishlist_btn absolute top-0 left-0 bg-pink-700 text-white px-4 py-2 rounded-tr-2xl rounded-bl-2xl cursor-pointer text-xl hover:bg-white hover:text-pink-800">
                                        <button>
                                            <FaHeart />
                                        </button>
                                    </div>

                                    <div className="off absolute top-0 right-0 bg-primary text-white px-4 py-2 rounded-tr-2xl rounded-bl-2xl text-xs font-semibold">
                                        <p className="percentage_off">{percentage}%</p>
                                        <p className="OFF">OFF</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Smart_phones;
