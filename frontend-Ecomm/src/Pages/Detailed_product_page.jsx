import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Variants from '../Components/Detailed_product/Variants'
import Specifications from "../Components/Detailed_product/Specifications";
const Detailed_product_page = () => {
  const { id } = useParams();
  const { products,loading } = useSelector(
    (state) => state.products_data
  );

  const [mainImage, setMainImage] = useState(0); 

  const filtered_product = products?.find((p) => p._id === id);

  // Handle loading and not found states
  if (loading) {
    return (
      <div className="text-center mt-10 text-xl text-blue-500">
        Loading product details...
      </div>
    );
  }

  if (!filtered_product) {
    return (
      <div className="text-center mt-10 text-xl text-red-500">
        Product not found!
      </div>
    );
  }

  // console.log(filtered_product)

  const { brand_model, _id, fields: { "product pricing": product_pricing } } = filtered_product;

  const convertToBase64 = (imageObj) => {
    if (imageObj?.data?.data) {
      // console.log("images",imageObj.data.data)
      const base64String = btoa(
        new Uint8Array(imageObj.data.data).reduce(
          (data, byte) => data + String.fromCharCode(byte),
          ""
        )
      );
      return `data:${imageObj.contentType};base64,${base64String}`;
    }
    return "https://via.placeholder.com/150";
  };

  const images = filtered_product?.images?.map((img) => convertToBase64(img)) || [];
  //   console.log(images)

  return (
    <div className="main_product_detailed flex bg-gray-100 min-h-screen p-6 gap-1 relative">
      {/* Left Side: Images */}
      <div className="image_section bg-white shadow-2xl border border-gray-300 rounded-2xl p-4 w-[31rem] flex flex-col sticky top-20 h-fit self-start">
        <div className="images_area flex gap-4">
          {/* Thumbnails */}
          <div className="images_list border border-gray-300 w-22 h-[22rem] overflow-y-auto rounded-lg flex flex-col gap-2 p-2">
            {images.length > 0 ? (
              images.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt={`thumb-${index}`}
                  className={`w-full h-20 object-contain rounded-md cursor-pointer transition-all ${mainImage === index ? "ring-2 ring-blue-500" : "hover:ring-2 hover:ring-gray-400"
                    }`}
                  onClick={() => setMainImage(index)}
                />
              ))
            ) : (
              <p className="text-gray-500 text-sm">No images</p>
            )}
          </div>

          {/* Main Image */}
          <div className="product_image border border-gray-300 rounded-xl w-full h-[22rem] flex items-center justify-center bg-gray-50">
            <img
              src={images[0 + mainImage] || images[0]}
              alt="Product"
              className="object-contain w-[90%] h-[90%] rounded-lg"
            />
          </div>
        </div>

        <div className="btns flex gap-4 mt-8 mx-auto">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-6 rounded-lg shadow-md transition-all">
            Add to Cart
          </button>
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-all">
            Buy Now
          </button>
        </div>
      </div>

      {/* Product Info */}

      <div className="product_info_section flex-1 bg-white shadow-2xl border border-gray-300 rounded-2xl p-6">
        <h1 className="text-2xl font-bold mb-4 capitalize">
          {brand_model[0].brand} {brand_model[0].model}
        </h1>

        <div className="price_section mt-6 flex items-center gap-1.5 ">
          <p className="text-3xl font-bold text-green-600">
            ₹{Number(product_pricing[0].selling_price.replace(/,/g, "")).toLocaleString('en-IN')}
          </p>
          <p className="text-xl text-gray-500">
            MRP: ₹{Number(product_pricing[0].mrp.replace(/,/g, "")).toLocaleString('en-IN')}
          </p>

          <p className="text-lg text-red-500 font-semibold">
            {`${Math.round(((Number(product_pricing[0].selling_price.replace(/,/g, ""))-Number(product_pricing[0].mrp.replace(/,/g, ""))) / Number(product_pricing[0].mrp.replace(/,/g, ""))) * 100)}% OFF`}
          </p>

        </div>

        {/* product variants */}
        <div className="pro_varients mt-4">
          <Variants variations={filtered_product.variations} />
        </div>

        {/* specifications */}

        <div className="specifications border-2 border-gray-100 mt-5">

          <Specifications whole_product_data={filtered_product} />
        </div>
      </div>
    </div>
  );
};

export default Detailed_product_page;
