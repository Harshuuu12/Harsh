import React, { useContext } from 'react';
import { ShopContext } from '../context/Shopcontext';

const ProductList = () => {
  const { products, removeProduct } = useContext(ShopContext);

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-bold mb-6 text-center">🛍️ Product Collection</h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">No products available.</p>
      ) : (
        <div className="grid gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="flex items-center gap-4 border p-4 rounded-lg shadow-sm bg-white"
            >
              <img
                src={product.images?.[0] || product.image}
                alt={product.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-sm text-gray-600">₹{product.price}</p>
              </div>
              <button
                onClick={() => {
                  if (window.confirm(`Remove "${product.name}"?`)) {
                    removeProduct(product._id);
                  }
                }}
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
