import React, { useState } from 'react'
import { FaPlus } from "react-icons/fa";
import { IoIosArrowDown, IoIosSearch } from "react-icons/io";
import { NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme, setTheme } from '../../Features/theme/themeSlice'
const Products_deshboard = () => {

    const { products, product, loading, error } = useSelector(
        (state) => state.products_data
    );

    const [openVariationIndex, setOpenVariationIndex] = useState(null)

    const HandleVariations = (index) => {
        setOpenVariationIndex(prevIndex => prevIndex === index ? null : index);
    };

    return (
        <div className={`main_prodcts`}>
            {/* heading and add new products */}
            <div className="heading flex justify-between">

                <div className="message flex flex-col gap-0.5">

                    <h1 className="heading font-bold text-2xl">Products</h1>
                    <p className="title text-gray-700">Manage your products,add new ones and track inventory</p>
                </div>

                <NavLink to="Add_product_page">
                    <button className="btn flex items-center gap-1 cursor-pointer border-2 bg-blue-200 text-primary rounded-lg px-2 h-[50px]">
                        <span>
                            <FaPlus />
                        </span>
                        Add New Product
                    </button>
                </NavLink>

            </div>

            {/* searching and filltering */}

            <div className="searching border border-gray-400 mt-10 flex justify-between  items-center bg-white rounded-lg px-1 py-3.5">

                <div className="search border border-gray-400 rounded-sm p-1 bg-white w-100 flex items-center px-2.5">

                    <IoIosSearch className='text-gray-500 text-xl ' />
                    <input type="text"
                        placeholder='Search for products...'
                        className='px-4 pr-10 py-2 text-gray-700  focus:outline-none '
                    />
                </div>

                <div className="filter flex gap-2.5">

                    <div className="category flex items-center gap-3">
                        <label className="text-sm font-medium text-gray-700">Category:</label>
                        <div className="relative flex items-center ">
                            <select
                                name="category"
                                className="block w-40 appearance-none rounded-md border border-gray-400  px-4 pr-10 py-2 text-gray-700 shadow-sm  focus:outline-none focus:ring-1 focus:ring-primary"
                            >
                                <option value="all">All</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Clothing">Clothing</option>
                                <option value="Cosmetics">Cosmetics</option>

                            </select>
                            {/* Custom arrow */}
                            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">

                                <IoIosArrowDown />
                            </div>
                        </div>
                    </div>

                    <div className="category flex items-center gap-3">
                        <label className="text-sm font-medium text-gray-700">Stock:</label>
                        <div className="relative flex items-center ">
                            <select
                                name="stock"
                                className="block w-40 appearance-none rounded-md border border-gray-400  px-4 pr-10 py-2 text-gray-700 shadow-sm  focus:outline-none focus:ring-1 focus:ring-primary"
                            >
                                <option value="all">All</option>
                                <option value="true">IN stock</option>
                                <option value="false">Out stock</option>
                            </select>
                            {/* Custom arrow */}
                            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">

                                <IoIosArrowDown />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* show products */}

            {
                products.map((product, index) => {
                    // console.log(product)
                    const { brand_model, _id, fields: { "product pricing": product_pricing } } = product;
                    let imageSrc = "https://via.placeholder.com/150"; // fallback image
                    if (product.images && product.images.length > 0 && product.images[0].data) {
                        const base64String = btoa(
                            new Uint8Array(product.images[0].data.data).reduce(
                                (data, byte) => data + String.fromCharCode(byte),
                                ""
                            )
                        );
                        imageSrc = `data:${product.images[0].contentType};base64,${base64String}`;
                    }
                    return (

                        <div className="products mt-10 border-2 border-gray-400 rounded-md bg-white shadow-lg "
                            key={index}>
                            {/* titles */}
                            <div className="titles bg-gray-200 p-2 grid grid-cols-6 text-center font-semibold">
                                <div className="col-span-2 rounded text-gray-700">PRODUCTS</div>
                                <div className="rounded text-gray-700">CATEGORY</div>
                                <div className="rounded text-gray-700">VARIATIONS</div>
                                <div className="col-span-2 rounded text-gray-700">ACTIONS</div>
                            </div>

                            {/* products */}
                            <div className="products_info mt-3">

                                <div className="product_row bg-white p-2 grid grid-cols-6 text-center border-b border-gray-300 items-center">

                                    {/* Product details */}
                                    <div className="col-span-2 flex items-center gap-3 text-left pl-2">
                                        <img
                                            src={imageSrc}
                                            alt="product_img"
                                            className="w-19 h-19 rounded-md object-cover "
                                        />
                                        <div>
                                            <div className="font-medium text-gray-800">{`${brand_model[0].brand} ${brand_model[0].model}`}</div>
                                            <div className="text-gray-600 text-sm">SKU: {`${product.baseSku}`}</div>
                                        </div>
                                    </div>

                                    {/* Category */}
                                    <div className="text-gray-700">{`${product.main} ${product.sub}`}</div>

                                    {/* Variations */}
                                    <div className="text-rose-500 flex justify-center items-center gap-1 cursor-pointer hover:text-rose-700 transition"
                                        onClick={() => HandleVariations(index)}>
                                        <IoIosArrowDown />
                                        <span>View variations</span>
                                    </div>

                                    {/* Actions */}
                                    <div className="col-span-2 flex justify-center gap-2">
                                        <button className="edit bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-md text-sm">
                                            Edit
                                        </button>
                                        <button className="delete bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md text-sm">
                                            Delete
                                        </button>
                                    </div>
                                </div>

                                {/* //! variations info section */}

                                {
                                    openVariationIndex === index && (
                                        <div className="product_variations_info">
                                            {products.map((pro) => {
                                                if (product._id === pro._id) {
                                                    // const variations = pro.variations;
                                                    return (
                                                        <div key={pro._id}>
                                                            {pro.variations.map((v, i) => {
                                                                const variationEntries = Object.entries(v.attributes);
                                                                return (
                                                                    <div key={i} className="border p-3 rounded-md my-2 bg-gray-50 shadow-sm">
                                                                        <h2 className="font-semibold text-gray-800 mb-2">Variation {i + 1}</h2>
                                                                        <form className="flex flex-wrap gap-4">
                                                                            {/* Price */}
                                                                            <div className="inputs">
                                                                                <label className="font-medium text-gray-700">Price ₹: </label>
                                                                                <input
                                                                                    type="text"
                                                                                    value={v.price}
                                                                                    readOnly
                                                                                    className="border w-24 px-2 py-1 rounded"
                                                                                />
                                                                            </div>

                                                                            {/* Stock */}
                                                                            <div className="inputs">
                                                                                <label className="font-medium text-gray-700">Stock: </label>
                                                                                <input
                                                                                    type="text"
                                                                                    value={v.stock}
                                                                                    readOnly
                                                                                    className="border w-16 px-2 py-1 rounded"
                                                                                />
                                                                            </div>

                                                                            {/* Dynamic attributes like color, memory, size, etc. */}
                                                                            {variationEntries.map(([key, value]) => (
                                                                                <div key={key} className="inputs">
                                                                                    <label className="font-medium text-gray-700 capitalize">{key}: </label>
                                                                                    <input
                                                                                        type="text"
                                                                                        value={value}
                                                                                        readOnly
                                                                                        className="border w-28 px-2 py-1 rounded"
                                                                                    />
                                                                                </div>
                                                                            ))}
                                                                        </form>
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>
                                                    );
                                                }
                                            })}
                                        </div>
                                    )
                                }

                            </div>
                        </div>
                    )
                })
            }

        </div>
    )
}

export default Products_deshboard
