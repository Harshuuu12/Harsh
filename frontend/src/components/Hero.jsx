import React from 'react';
import { assets } from '../assets/assets';

const Hero = () => {
    return (
        <div className="flex flex-col sm:flex-row items-center border border-gray-300 rounded-lg overflow-hidden min-h-[80vh]">
            {/* Left side */}
            <div className="w-full sm:w-1/2 flex flex-col justify-center px-6 py-12 sm:py-0">
                <div className="text-[#414141] max-w-lg mx-auto sm:mx-0">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 md:w-11 h-[2px] bg-[#414141]" />
                        <p className="font-medium text-sm md:text-base">OUR BESTSELLER</p>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                        Discover Your <br /> Style Today
                    </h1>

                    <p className="text-sm md:text-base text-gray-600 mb-8">
                        Shop the latest fashion trends, from casual basics to statement outfits — all in one place at Harsh Wardrobe.
                    </p>

                    {/* Replacing Button with a Highlight Text */}
                    <div className="bg-yellow-100 text-yellow-800 px-4 py-2 inline-block rounded-full text-xs md:text-sm font-semibold">
                        New Arrivals Every Week!
                    </div>
                </div>
            </div>

            {/* Right side */}
            <div className="w-full sm:w-1/2 bg-gray-100 flex items-center justify-center">
                <img
                    src={assets.hero_img}
                    alt="Hero Banner"
                    className="object-cover w-full h-[300px] sm:h-full sm:w-auto"
                />
            </div>
        </div>
    );
};

export default Hero;
