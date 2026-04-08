import React from 'react'

const imageList = [
    "/top_companies/iphone_baner.png",
    "/top_companies/samsung_baner.png",
    "/top_companies/motorola_baner.png",
    "/top_companies/mi_baner.png",
    "/top_companies/realme_baner.png",
];

const Top_companies = () => {
    const repeatedList = [...imageList, ...imageList];
    return (
        <div className="relative overflow-hidden w-full rounded-xl flex flex-col items-center mt-4">
            {/* Inline CSS for animation */}
            <h2 className="text-lg font-semibold  text-center mb-2 w-1/5  border-2 rounded-2xl bg-primary text-white ">
                Top <span className="text-white">Companies</span>
            </h2>

            <style>
                {` 
            .animate-slide {
              animation: scroll 60s linear infinite;
            }

          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

        `}
            </style>


            <div
                className="flex animate-slide whitespace-nowrap gap-1.5"
                style={{ width: `${repeatedList.length * 350}px` }} // assuming 350px width per image
            >
                {repeatedList.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`Slide ${index}`}
                        className="w-[350px] object-contain"
                    />
                ))}
            </div>
        </div>
    );
}

export default Top_companies
