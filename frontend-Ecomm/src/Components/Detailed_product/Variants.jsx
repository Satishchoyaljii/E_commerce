import React, { useState } from 'react'

const Variants = ({ variations }) => {
    // console.log(variations)
    const [selectedAttributes, setSelectedAttributes] = useState({});

    const allAttributes = {};
    variations.forEach(v => {
        Object.entries(v.attributes).forEach(([key, value]) => {
            // console.log("key",key)
            // console.log("value",value)
            if (!allAttributes[key]) allAttributes[key] = new Set();
            allAttributes[key].add(value);
        });
    });


    // const demo = {};
    // variations.forEach(v => {
    //     Object.entries(v.attributes).forEach(([key, value]) => {
    //         // console.log("key",key)
    //         // console.log("value",value)
    //         if (!demo[key]) demo[key]=[];
    //         demo[key].push(value);
    //     });
    // });

    // console.log("demo",demo)

    const handleSelect = (attr, value) => {
        setSelectedAttributes(prev => ({ ...prev, [attr]: value }));
    };

    return (
        <div className="mt-6 space-y-6">

            {Object.entries(allAttributes).map(([attr, values]) => (
                <div key={attr}>
                    <h3 className="text-lg font-semibold mb-2 capitalize">{attr}</h3>
                    <div className="flex gap-3 flex-wrap">
                        {[...values].map((value) => (
                            <button
                                key={value}
                                onClick={() => handleSelect(attr, value)}
                                className={`px-4 py-2 rounded-lg border transition-all 
                  ${selectedAttributes[attr] === value
                                        ? "border-blue-500 text-blue-600 font-semibold"
                                        : "border-gray-300 text-gray-700 hover:border-gray-500"
                                    }`}
                            >
                                {value}
                            </button>
                        ))}
                    </div>
                </div>
            ))}

        </div>
    );
}

export default Variants
