import React from 'react';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <footer className="bg-white pt-16 px-4 sm:px-10">
      <div className="max-w-7xl mx-auto grid gap-14 sm:grid-cols-[3fr_1fr_1fr] text-sm">
        <div>
          <img src={assets.logo} alt="Company Logo" className="mb-5 w-32" />
          <p className="text-gray-600 md:w-2/3">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, hic! Fuga adipisci beatae, hic, quia facilis nemo quod tempore ut cupiditate eius, earum quae ab natus eveniet delectus! Quo, aperiam.
          </p>
        </div>

        <div>
          <p className="text-xl font-semibold mb-5">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="hover:text-black cursor-pointer">Home</li>
            <li className="hover:text-black cursor-pointer">About</li>
            <li className="hover:text-black cursor-pointer">Delivery</li>
            <li className="hover:text-black cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        <div>
          <p className="text-xl font-semibold mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="hover:text-black">+91 9879308454</li>
            <li className="hover:text-black">harshwardrobe@gmail.com</li>
          </ul>
        </div>
      </div>

      <div className="mt-14 border-t pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Harsh Wardrobe. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
