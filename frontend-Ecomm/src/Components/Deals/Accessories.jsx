import React from 'react'
import { useSelector } from "react-redux";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const Accessories = () => {

    const navigate = useNavigate();
    const { products } = useSelector((state) => state.products_data);

    //  Filter Accessories
    const filteredAccessories = products.filter(
        (data) => data.main === "Accessories"
    );

    const Only_one_perAccessories = Object.values(
        filteredAccessories.reduce((acc, item) => {
            if (!acc[item.sub]) acc[item.sub] = item;
            return acc;
        }, {})
    );

    // const demo = {};
    // filteredAccessories.forEach(v => {
    //         if (!demo[v.sub]) demo[v.sub] = v;
    // });

    // console.log("filteredAccessories",filteredAccessories)

    // console.log("Only_one_perAccessories", Only_one_perAccessories)

     const convertBufferImage = (bufferObj) => {
        if (!bufferObj) return "";
        return `data:image/webp;base64,${btoa(
            String.fromCharCode(...bufferObj.data)
        )}`;
    };

    return (
           <div className='main_appliance px-4 mt-4'>
   
               {/* Header */}
               <div className="headings_section flex justify-between w-full">
                   <div className="heading">
                       <h1 className='font-semibold text-xl'>
                           Special Offer on <span className='text-primary'>Accessories</span>
                       </h1>
                       <div className="border-div border-2 border-primary rounded-xl mt-1.5"></div>
                   </div>
   
                   <div 
                       className="view flex items-center gap-1 border-2 p-0.5 px-1 rounded-xl font-semibold 
                       bg-pink-700 text-white hover:bg-white hover:text-black hover:border-pink-700 
                       transition-all duration-300 ease-in-out"
                       onClick={() => navigate("/appliances")}
                   >
                       <p>View All</p>
                       <FaArrowRight />
                   </div>
               </div>
   
               {/* Product Cards */}
               <div className='products_list grid grid-cols-2 md:grid-cols-5 gap-5 mt-5'>
   
                   {Only_one_perAccessories.map((item) => {
                       const brand = item.brand_model?.[0]?.brand || "";
                       const model = item.brand_model?.[0]?.model || "";
                       const name = `${brand} ${model}`;
   
                       const sellingPrice = item.product_pricing?.[0]?.selling_price || "";
    
                       const imageSrc = convertBufferImage(item.images?.[0]?.data);
   
                       return (
                           <div 
                               key={item._id}
                               className='p-4 hover:border border-primary rounded-xl shadow-sm hover:shadow-md transition bg-white'
                           >
                               {/* Image Section */}
                               <div className="flex justify-center items-center h-40">
                                   <img 
                                       src={imageSrc}
                                       alt={name}
                                       className='max-h-full max-w-full object-contain rounded-lg'
                                   />
                               </div>
   
                               {/* Product Name */}
                               <h2 className='font-semibold mt-3 text-sm md:text-base text-gray-800'>
                                   {`${name.slice(0,25)}...`}
                               </h2>
   
                               {/* Prices */}
                               <div className='mt-2'>
                                   <p className='text-primary text-lg font-bold'>
                                       ₹{sellingPrice}
                                   </p>
                                  
                               </div>
                           </div>
                       );
                   })}
   
               </div>
   
           </div>
       );
}

export default Accessories
