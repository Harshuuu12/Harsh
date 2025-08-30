import React, { useContext } from 'react';
import { ShopContext } from '../context/Shopcontext';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, setCartItems, products, currency, delivery_fee } = useContext(ShopContext);

  const getItemDetails = (itemId) => products.find(p => p._id === itemId);

  const calculateSubtotal = () => {
    let subtotal = 0;
    Object.entries(cartItems).forEach(([itemId, sizes]) => {
      const item = getItemDetails(itemId);
      if (!item) return;
      Object.entries(sizes).forEach(([size, qty]) => {
        subtotal += item.price * qty;
      });
    });
    return subtotal;
  };

  const handleQuantityChange = (itemId, size, change) => {
    const updatedCart = { ...cartItems };
    const currentQty = updatedCart[itemId]?.[size] || 0;
    const newQty = currentQty + change;

    if (newQty <= 0) {
      delete updatedCart[itemId][size];
      if (Object.keys(updatedCart[itemId]).length === 0) delete updatedCart[itemId];
    } else {
      updatedCart[itemId][size] = newQty;
    }

    setCartItems(updatedCart);
  };

  const handleRemoveItem = (itemId, size) => {
    const updatedCart = { ...cartItems };
    if (updatedCart[itemId]) {
      delete updatedCart[itemId][size];
      if (Object.keys(updatedCart[itemId]).length === 0) delete updatedCart[itemId];
    }
    setCartItems(updatedCart);
  };

  const subtotal = calculateSubtotal();
  const shipping = parseFloat(delivery_fee);
  const total = subtotal + shipping;

  return (
    <motion.div
      className="p-6 md:p-10 max-w-5xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-semibold mb-6">Shopping Cart</h2>

      {Object.keys(cartItems).length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">Your cart is empty.</p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-6 mb-10">
            {Object.entries(cartItems).map(([itemId, sizes]) => {
              const item = getItemDetails(itemId);
              return Object.entries(sizes).map(([size, qty]) => (
                <div key={`${itemId}-${size}`} className="flex items-center justify-between border-b pb-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={item?.image?.[0]}
                      alt={item?.name || 'Product Image'}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div>
                      <h4 className="font-medium">{item.name}</h4>
                      <p>{currency}{item.price.toFixed(2)}</p>
                      <p className="text-sm text-gray-600">
                        Size: <span className="border px-2 py-0.5 rounded">{size}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2 mb-2">
                      <button
                        onClick={() => handleQuantityChange(itemId, size, -1)}
                        className="px-2 py-1 border rounded"
                      >
                        −
                      </button>
                      <span>{qty}</span>
                      <button
                        onClick={() => handleQuantityChange(itemId, size, 1)}
                        className="px-2 py-1 border rounded"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-semibold">{currency}{(item.price * qty).toFixed(2)}</p>
                    <button
                      onClick={() => handleRemoveItem(itemId, size)}
                      className="text-red-500 text-sm mt-1 flex items-center gap-1"
                    >
                      <Trash2 size={16} /> Remove
                    </button>
                  </div>
                </div>
              ));
            })}
          </div>

          <div className="border-t pt-6">
            <h3 className="text-xl font-semibold mb-4">Cart Totals</h3>
            <div className="flex justify-between text-gray-700 mb-2">
              <span>Subtotal</span>
              <span>{currency}{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-700 mb-2">
              <span>Shipping Fee</span>
              <span>{currency}{shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>{currency}{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => navigate('/placeorder')}
                className="mt-6 py-2 px-6 bg-black text-white rounded-full shadow-md hover:bg-gray-800 hover:scale-105 transition-all duration-300 ease-in-out"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default Cart;
