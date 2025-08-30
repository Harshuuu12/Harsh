import React, { useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ShopContext } from "../context/Shopcontext";
import { assets } from "../assets/assets";

const Searchbar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes("collection") && showSearch) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location, showSearch]);

  if (!visible) return null;

  return (
    <div className="border-t border-b bg-gray-50 py-4 text-center">
      <div className="relative mx-auto max-w-lg">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search"
          className="w-full border border-gray-300 rounded-full py-2 pl-10 pr-8 text-sm outline-none shadow-sm"
        />
        <img
          src={assets.search_icon}
          alt="Search"
          className="absolute left-3 top-1/2 w-4 transform -translate-y-1/2"
        />
        <img
          onClick={() => setShowSearch(false)}
          src={assets.cross_icon}
          alt="Close"
          className="absolute right-3 top-1/2 w-3 cursor-pointer transform -translate-y-1/2"
        />
      </div>
    </div>
  );
};

export default Searchbar;
