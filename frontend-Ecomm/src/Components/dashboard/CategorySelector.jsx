import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
const categories = {
    Electronics: {
        Mobiles: ["Feature Phones", "Smart Phone"],
        Appliances: ["fans", "microwave", "AC", "TV", "Refrigerators"],
        Laptops: ["Gaming", "Ultrabooks", "MacBooks"],
        Speakers: [],
    },
    Accessories:{
       "Mobile Accessories":["chargers","cases and covers","cables","screen guards","power banks","mobile holders"],

       "laptop & computer accessories":["keyboards","mouse","laptop bags and sleeves","laptop chargers","cooling pads","external storage"],

       "audio accessories":["headphones","speakers","microphones"],

       "gaming accessories":["controllers","gaming headsets","mousepads","console accessories"],

       "camera accessories":["selfie sticks and monopods","camera lenses","camera bags","flash and lights"],

       "car electronic accessories":["car chargers","car bluetooth","dash cameras","car mobile holders"]

    },
    Fashion: {
        "Men's Clothing": ["Shirts", "Jeans", "Jackets"],
        "Women's Clothing": ["Dresses", "Sarees", "Tops"],
        Footwear: ["Sports Shoes", "Sandals"],
        Accessories: [],
    },
    Cosmetics: {
        "Face Wash": [],
        Lipstick: [],
        Creams: [],
        Perfume: [],
    },
    Home: {
        Furniture: ["Beds", "Sofas", "Tables"],
        Kitchen: [],
        Decor: [],
    },
};

const CategorySelector = ({ onCategoryChange }) => {

    const [mainCategory, setmainCategory] = useState("");
    const [SubCategory, setsubCategory] = useState("");
    const [subSubCategory, setSubSubCategory] = useState("");

    const handleMainChange = (value) => {
        setmainCategory(value);
        // setsubCategory("");
        onCategoryChange?.({ main: value, sub: "" }); // pass data up
    };

    const handleSubChange = (value) => {
        setsubCategory(value);
        onCategoryChange?.({ main: mainCategory, sub: value });
    };

    const handleSubSubChange = (value) => {
        setSubSubCategory(value);
        onCategoryChange?.({ main: mainCategory, sub: SubCategory, subSub: value });
    };
    return (
        <div className="flex justify-between ">
            {/* Main Category Dropdown */}

            <div className="maincategory">
                <p className="sub text-gray-700 mb-0.5"> Choose Main category</p>

                <div className="div flex items-center relative">

                    <select
                        name="mainCategory"

                        value={mainCategory}

                        onChange={(e) => {
                            handleMainChange(e.target.value);
                        }}

                        className="block w-80 appearance-none rounded-md border border-gray-400  px-4 pr-10 py-2 text-gray-700 shadow-sm  focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                        <option value="">-- Select Main Category --</option>
                        {Object.keys(categories).map((cat) => (
                            <option value={cat} key={cat}
                                className="text-center ">
                                {cat}
                            </option>
                        ))}

                    </select>

                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
                        <IoIosArrowDown />
                    </div>

                </div>

            </div>
            {/* Sub Category Dropdown */}

            <div className="subcategory">
                <p className="sub text-gray-700 mb-0.5"> Choose Sub category</p>

                <div className="div flex items-center relative">
                    <select
                        name="subcategory"

                        value={SubCategory}

                        onChange={(e) => handleSubChange(e.target.value)}
                        
                        disabled={!mainCategory}
                        className="block w-80 appearance-none rounded-md border border-gray-400  px-4 pr-10 py-2 text-gray-700 shadow-sm  focus:outline-none focus:ring-1 focus:ring-primary">

                        <option value="">-- Select Sub Category --</option>

                        {mainCategory &&
                            Object.keys(categories[mainCategory]).map((sub) => (
                                <option key={sub} value={sub} className="text-center">
                                    {sub}
                                </option>
                            ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">

                        <IoIosArrowDown />
                    </div>

                </div>
            </div>


            <div className="subsubcategory">
                <p className="sub text-gray-700 mb-0.5"> Choose Sub sub category</p>

                <div className="div flex items-center relative">
                    <select
                        name="subcategory"
                      
                        value={subSubCategory}
                        
                        onChange={(e) => handleSubSubChange(e.target.value)}
                       
                        disabled={!SubCategory}
                        className="block w-80 appearance-none rounded-md border border-gray-400  px-4 pr-10 py-2 text-gray-700 shadow-sm  focus:outline-none focus:ring-1 focus:ring-primary">

                        <option value="">-- Select Sub-sub Category --</option>

                        {mainCategory &&
                            SubCategory &&
                            categories[mainCategory][SubCategory].map((subsub) => (
                                <option key={subsub} value={subsub} className="text-center">
                                    {subsub}
                                </option>
                            ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">

                        <IoIosArrowDown />
                    </div>

                </div>
            </div>

        </div>
    )
}

export default CategorySelector
