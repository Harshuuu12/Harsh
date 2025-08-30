import React, { useContext } from 'react';
import { ShopContext } from '../context/Shopcontext';

const Orders = () => {
  const { userOrders, currency } = useContext(ShopContext);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-gray-800 border-b pb-4 mb-8">My Orders</h2>

      {userOrders.length === 0 ? (
        <p className="text-gray-500 text-lg text-center">You have not placed any orders yet.</p>
      ) : (
        <div className="space-y-6">
          {userOrders.map((order, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-white shadow-sm rounded-xl p-5 border"
            >
              <div className="flex items-start gap-5 w-full md:w-auto">
                <img
                  src={order.image}
                  alt={order.name}
                  className="w-24 h-28 object-cover rounded-md border"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{order.name}</h3>
                  <p className="text-gray-700 mt-1">
                    <span>{currency}{order.price}</span>
                    <span className="ml-4">Qty: {order.quantity}</span>
                    <span className="ml-4">Size: {order.size}</span>
                  </p>
                  <p className="text-gray-500 mt-2 text-sm">Date: {order.date}</p>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2 w-full md:w-auto">
                <span
                  className={`font-medium text-sm ${
                    order.status === 'Delivered' ? 'text-green-600' : 'text-yellow-600'
                  }`}
                >
                  ● {order.status}
                </span>
                <button className="px-4 py-2 border rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition">
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
