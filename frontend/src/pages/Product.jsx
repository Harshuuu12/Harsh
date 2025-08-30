import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/Shopcontext';
import RelatedProduct from "../components/RealtedProduct";
import { motion, AnimatePresence } from 'framer-motion';

const Product = () => {
  const { productId } = useParams();
  const { products, addtocart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [rating] = useState(4);
  const [reviews, setReviews] = useState([]);
  const [reviewInput, setReviewInput] = useState('');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const data = products.find(item => item._id === productId);
    if (data) {
      setProductData(data);
      setImage(data.image[0]);
    }
  }, [productId, products]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (reviewInput.trim() === '') return;
    setReviews(prev => [...prev, reviewInput.trim()]);
    setReviewInput('');
  };

  const handleAddToCart = () => {
    addtocart(productData._id, selectedSize);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  if (!productData) return null;

  return (
    <motion.div
      className="border-t-2 pt-10 px-4 relative"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* ✅ Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            className="fixed top-20 right-4 bg-green-600 text-white px-4 py-2 rounded shadow-lg z-50"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            ✅ Item added to cart!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-12 flex-col sm:flex-row">
        {/* Image Gallery */}
        <div className="flex flex-1 flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-auto sm:max-h-[400px] sm:w-[20%] w-full gap-2">
            {productData.image.slice(0, 4).map((item, index) => (
              <img
                src={item}
                key={index}
                alt=""
                className="w-[70px] h-[70px] sm:w-full sm:h-auto object-cover rounded cursor-pointer border hover:scale-105 transition"
                onClick={() => setImage(item)}
              />
            ))}
          </div>
          <div className="flex-1">
            <motion.img
              key={image}
              src={image}
              alt="Selected"
              className="w-full rounded-md object-cover max-h-[500px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-2">{productData.name}</h1>
          <div className="text-yellow-500 text-lg mb-2">
            {"★".repeat(rating)}{"☆".repeat(5 - rating)}
          </div>
          <p className="text-gray-600 text-sm mb-4">{productData.description}</p>
          <p className="text-2xl font-bold text-black mb-4">₹{productData.price}</p>

          {/* Sizes */}
          <div className="mb-4">
            <p className="mb-2 font-semibold">Select Size</p>
            <div className="flex gap-3">
              {productData.sizes.map((size) => (
                <button
                  key={size}
                  className={`px-4 py-2 rounded border transition font-medium ${selectedSize === size
                      ? 'bg-black text-white'
                      : 'bg-white hover:bg-gray-100'
                    }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={!selectedSize}
            className="mt-4 px-6 py-3 bg-black text-white text-sm rounded hover:bg-gray-800 transition disabled:opacity-50"
          >
            Add to Cart
          </button>

          {/* Product Benefits */}
          <div className="mt-6 space-y-2 text-sm text-gray-700">
            <p>✅ Cash on Delivery Available</p>
            <p>🛡️ 100% Original Products</p>
            <p>🔄 Easy 7-Day Return Policy</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold mb-2">Product Description</h2>
        <p className="text-sm text-gray-600">{productData.description}</p>
      </div>

      {/* Customer Reviews */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold mb-4">Customer Reviews</h2>
        <form onSubmit={handleReviewSubmit} className="flex flex-col sm:flex-row gap-2 mb-4">
          <input
            type="text"
            placeholder="Write a review..."
            value={reviewInput}
            onChange={(e) => setReviewInput(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
          >
            Submit
          </button>
        </form>

        <div className="space-y-2">
          {reviews.length > 0 ? (
            reviews.map((review, index) => (
              <div key={index} className="border-b pb-2 text-sm text-gray-800">
                {review}
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">No reviews yet.</p>
          )}
        </div>
      </div>

      {/* Related Products */}
      <RelatedProduct
        category={productData.category}
        subCategory={productData.subCategory}
        currentProductId={productData._id}
      />
    </motion.div>
  );
};

export default Product;
