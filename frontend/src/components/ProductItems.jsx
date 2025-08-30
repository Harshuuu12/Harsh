import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/Shopcontext';

const ProductItems = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link to={`/product/${id}`} className="block cursor-pointer text-gray-700">
      <div className="overflow-hidden rounded-lg">
        <img
          src={image}
          alt={name}
          className="w-full h-52 object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>
      <p className="pt-2 text-sm">{name}</p>
      <p className="text-sm font-semibold">{currency}{price}</p>
    </Link>
  );
};

export default ProductItems;
