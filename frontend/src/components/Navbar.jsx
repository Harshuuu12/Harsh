import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { Link, NavLink } from 'react-router-dom';
import { ShopContext } from '../context/Shopcontext';

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const {setShowSearch} = useContext(ShopContext)
  const { getTotalCartItems } = useContext(ShopContext);
  const totalItems = getTotalCartItems();

  return (
    <div className="flex items-center justify-between py-5 px-4 md:px-8 font-medium relative bg-white shadow-md">

      {/* Logo */}
      <Link to='/'><img src={assets.logo} className="w-20 object-contain" alt="Harsh Wardrobe Logo" /></Link>

      {/* Navigation Links */}
      <ul className="hidden sm:flex items-center gap-8 text-sm text-gray-700">
        {['Home', 'Collection', 'About', 'Contact'].map((text, index) => (
          <li key={index}>
            <NavLink to={`/${text.toLowerCase() === 'home' ? '' : text.toLowerCase()}`} className="flex flex-col items-center gap-1 hover:text-black">
              <p>{text.toUpperCase()}</p>
              <hr className="w-6 border-none h-[1.5px] bg-gray-700 hidden" />
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Icons Section */}
      <div className="flex items-center gap-6">
        <img onClick={()=>setShowSearch(true)} src={assets.search_icon} className="w-5 cursor-pointer" alt="Search" />

        {/* Profile Icon Dropdown */}
        <div className="group relative">
          <Link to='/login'><img src={assets.profile_icon} className="w-5 cursor-pointer" alt="Profile" /> </Link>
          <div className="hidden group-hover:block absolute right-0 pt-4">
            <div className="flex flex-col gap-2 w-36 py-5 px-5 bg-slate-100 text-gray-500 rounded">
              <p className="cursor-pointer hover:text-black">My Profile</p>
              <p className="cursor-pointer hover:text-black">Orders</p>
              <p className="cursor-pointer hover:text-black">Logout</p>
            </div>
          </div>
        </div>

        {/* Cart Icon */}
        <Link to="/cart" className="relative">
        <img src={assets.cart_icon} className="w-5 min-w-5" alt="Cart" />
      {totalItems > 0 && (
        <p className="absolute right-[-5px] bottom-[-5px] w-4 h-4 text-center leading-4 bg-black text-white rounded-full text-[10px]">
          {totalItems}
        </p>
      )}
        </Link>

        {/* Mobile Menu Icon */}
        <img
          onClick={() => setVisible(true)}
          src={assets.menu_icon}
          className="w-5 cursor-pointer sm:hidden"
          alt="Menu"
        />
      </div>

      {/* Sidebar menu for small screens */}
      <div
        className={`fixed top-0 right-0 bottom-0 bg-white overflow-hidden transition-all duration-300 z-50 ${
          visible ? 'w-2/3' : 'w-0'
        }`}
      >
        <div className="flex flex-col text-gray-600">
          <div onClick={() => setVisible(false)} className="flex items-center gap-4 p-3 cursor-pointer">
            <img className="h-4 rotate-180" src={assets.dropdown_icon} alt="Back" />
            <p>Back</p>
          </div>

          {/* Sidebar links */}
          <div className="flex flex-col gap-6 p-6 text-lg">
            {['Home', 'Collection', 'About', 'Contact'].map((text, index) => (
              <NavLink
                key={index}
                to={`/${text.toLowerCase() === 'home' ? '' : text.toLowerCase()}`}
                onClick={() => setVisible(false)}
                className="hover:text-black"
              >
                {text}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
