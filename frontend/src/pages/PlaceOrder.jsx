import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { ShopContext } from '../context/Shopcontext';

const PlaceOrder = () => {
  const { cartItems, products, currency, delivery_fee, addOrder } = useContext(ShopContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
    phone: '',
    paymentMethod: '',
  });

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

  const subtotal = calculateSubtotal();
  const shippingFee = parseFloat(delivery_fee);
  const total = subtotal + shippingFee;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const isEmpty = Object.values(form).some(value => value.trim() === '');
    if (isEmpty || !form.paymentMethod) {
      alert("Please complete all fields and select a payment method.");
      return;
    }

    addOrder(cartItems, form, total);
    alert(`Order Placed Successfully via ${form.paymentMethod.toUpperCase()}!`);
    navigate('/orders');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
      {/* Delivery Info */}
      <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 border-b pb-3">Delivery Information</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input name="firstName" placeholder="First name" onChange={handleChange} className="input" />
          <input name="lastName" placeholder="Last name" onChange={handleChange} className="input" />
        </div>

        <input name="email" placeholder="Email address" onChange={handleChange} className="input w-full" />
        <input name="address" placeholder="Street Address" onChange={handleChange} className="input w-full" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input name="city" placeholder="City" onChange={handleChange} className="input" />
          <input name="state" placeholder="State" onChange={handleChange} className="input" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input name="pincode" placeholder="Zipcode" onChange={handleChange} className="input" />
          <input name="country" placeholder="Country" onChange={handleChange} className="input" />
        </div>

        <input name="phone" placeholder="Phone Number" onChange={handleChange} className="input w-full" />
      </div>

      {/* Order Summary + Payment */}
      <div className="bg-gray-50 rounded-2xl shadow-md p-6 sm:p-8 flex flex-col justify-between space-y-8">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Cart Totals</h3>
          <div className="space-y-3 text-gray-700 text-base">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{currency}{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Fee</span>
              <span>{currency}{shippingFee.toFixed(2)}</span>
            </div>
            <hr />
            <div className="flex justify-between text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>{currency}{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">Payment Method</h3>
          <div className="flex flex-col gap-4">
            {['stripe', 'razorpay', 'cod'].map((method) => (
              <label
                key={method}
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:shadow-sm transition
                  ${form.paymentMethod === method ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'}`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method}
                  onChange={handleChange}
                  checked={form.paymentMethod === method}
                />
                {method === 'stripe' && <img src={assets.stripe_logo} alt="Stripe" className="h-5" />}
                {method === 'razorpay' && <img src={assets.razorpay_logo} alt="Razorpay" className="h-5" />}
                {method === 'cod' && <span>Cash on Delivery</span>}
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="bg-black text-white py-3 px-6 rounded-md font-semibold hover:bg-gray-900 transition"
        >
          PLACE ORDER
        </button>
      </div>
    </div>
  );
};

export default PlaceOrder;
