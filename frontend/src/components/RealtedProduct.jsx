import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/Shopcontext';
import { Link } from 'react-router-dom';

const RelatedProduct = ({ category, subCategory, currentProductId }) => {
  const { products } = useContext(ShopContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    const filtered = products.filter(
      (item) =>
        item.category === category &&
        item.subCategory === subCategory &&
        item._id !== currentProductId
    );
    setRelated(filtered.slice(0, 4)); // Limit to 4 items
  }, [products, category, subCategory, currentProductId]);

  if (related.length === 0) return null;

  return (
    <div className="mt-12 px-4">
      <h2 className="text-2xl font-semibold mb-6">You may also like</h2>
      <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
        {related.map((item) => (
          <div key={item._id} className="group border p-2 rounded hover:shadow-lg transition">
            <Link to={`/product/${item._id}`}> {/* 👈 Fixed path here */}
              <img
                src={item.image[0]}
                alt={item.name}
                className="w-full h-48 object-cover rounded mb-2"
              />
            </Link>
            <h3 className="text-sm font-medium group-hover:text-black">{item.name}</h3>
            <p className="text-gray-700 font-semibold">₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedProduct;
