import React, { useState } from "react";

const Specifications = ({ whole_product_data }) => {
    const [showMore, setShowMore] = useState(false);
    const { fields } = whole_product_data;

    
    const handleMore = () => setShowMore((prev) => !prev);

    return (<div className="w-full">
        {/* Heading */}
        <div className="heading text-2xl font-semibold p-2">
            {(whole_product_data.sub === "Mobiles" ||
                whole_product_data.sub === "Laptops") ? (<h1>Specifications</h1>
            ) : (<h1>Product Details</h1>
            )} 
        </div>

        {/* Specifications Section */}

        <div
            className={`specifications border rounded-lg p-3 overflow-hidden transition-all duration-300 ${showMore ? "max-h-fit" : "max-h-[250px]"
                }`}
        >
            {fields &&
                Object.entries(fields).map(([groupName, groupArray]) => {
                    const exclude = ["variations", "product pricing", "product Description"];
                    if (exclude.includes(groupName)) return null; // skip unwanted keys
                    return (
                        <div key={groupName} className="mb-4">
                            <h2 className="font-semibold text-lg border-b pb-1 mb-2 text-gray-800">
                                {groupName}
                            </h2>
                            {groupArray.map((item, index) => (
                                <div key={index} className="grid grid-cols-2 gap-2 text-sm">
                                    {Object.entries(item).map(([key, value]) => (
                                        <React.Fragment key={key}>
                                            <p className="font-medium text-gray-700">{key}</p>
                                            <p className="text-gray-600">{value}</p>
                                        </React.Fragment>
                                    ))}
                                </div>
                            ))}
                        </div>
                    );
                })}
        </div>

        {/* Read More / Read Less */}
        <button
            onClick={handleMore}
            className="text-blue-600 font-medium mt-2 hover:underline"
        >
            {showMore ? "Read less" : "Read more"}
        </button>
    </div>

    );
};

export default Specifications;

