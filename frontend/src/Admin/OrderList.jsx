import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/Shopcontext';

const OrderList = () => {
  const { userOrders, setUserOrders } = useContext(ShopContext);
  const [filter, setFilter] = useState('All'); // 'All', 'Approved', 'Pending'
  const [toastMsg, setToastMsg] = useState('');

  // Format date nicely
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Show toast with timeout
  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  // Approve order by unique ID (assuming each order has unique 'id' or else create one)
  const handleApprove = (orderId) => {
    const updatedOrders = userOrders.map(order =>
      order.id === orderId ? { ...order, status: 'Approved' } : order
    );
    setUserOrders(updatedOrders);
    localStorage.setItem('userOrders', JSON.stringify(updatedOrders));
    showToast('Order Approved');
  };

  // Filter orders by status
  const filteredOrders =
    filter === 'All' ? userOrders : userOrders.filter(order => order.status === filter);

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-bold mb-6 text-center">🧾 All Orders</h2>

      {/* Filter Buttons */}
      <div className="flex justify-center gap-4 mb-6">
        {['All', 'Approved', 'Pending'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-md font-semibold transition-colors ${
              filter === status
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {filteredOrders.length > 0 ? (
        <div className="grid gap-6">
          {filteredOrders.map((order) => (
            <div
              key={order.id || order.date + order.name} // fallback key if no id
              className="flex flex-col sm:flex-row items-center gap-6 border p-5 rounded-lg shadow-md bg-white hover:shadow-lg transition-shadow"
            >
              <img
                src={order.image}
                alt={order.name}
                className="w-28 h-28 object-cover rounded-md border"
              />
              <div className="flex-1 grid sm:grid-cols-3 gap-4 w-full">
                <div>
                  <p className="font-semibold text-gray-700">Product:</p>
                  <p>{order.name}</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">Size:</p>
                  <p>{order.size}</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">Quantity:</p>
                  <p>{order.quantity}</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">Price:</p>
                  <p>₹{order.price}</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">Date:</p>
                  <p>{formatDate(order.date)}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="font-semibold text-gray-700">Status:</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      order.status === 'Approved'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {order.status}
                  </span>
                  <div className="flex gap-2 mt-2">
                    {order.status !== 'Approved' && (
                      <button
                        onClick={() => handleApprove(order.id || order.date + order.name)}
                        className="text-xs bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
                      >
                        Approve
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">No orders found.</p>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-8 right-8 bg-green-600 text-white px-5 py-3 rounded shadow-lg animate-fadeInOut">
          {toastMsg}
        </div>
      )}

      {/* Toast animation styles */}
      <style jsx>{`
        @keyframes fadeInOut {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          10%, 90% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(20px);
          }
        }
        .animate-fadeInOut {
          animation: fadeInOut 3s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default OrderList;
