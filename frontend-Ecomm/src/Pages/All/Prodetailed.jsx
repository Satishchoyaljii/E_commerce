import React from 'react'
const Prodetailed = ({ whole_product_data }) => {
    // console.log("products fileds", products_feilds)
    const {fields} = whole_product_data;
    console.log("whole_product_data",whole_product_data)
    return (
        <div>
            {
                Object.entries(fields).map(([groupName, groupArray]) => {
                    return (
                        <div key={groupName} className="mb-0.5">
                            {groupArray.map((item, index) => (
                                <ul key={index} className="grid grid-cols-2 text-sm list-disc ">
                                    {Object.entries(item).slice(4,5).map(([key, value]) => (
                                        <>
                                            <li>{`${key} - ${value}`}</li>
                                        </>
                                    ))}
                                </ul>
                            ))}
                        </div>
                    );
                })
            }
        </div>
    )
}

export default Prodetailed
