import React, { useState, useContext } from 'react';
import { ShopContext } from '../context/Shopcontext';

const AddProduct = () => {
  const { addProduct } = useContext(ShopContext);

  const [images, setImages] = useState([null, null, null, null]);
  const [previews, setPreviews] = useState(["", "", "", ""]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Men');
  const [subcategory, setSubcategory] = useState('Topwear');
  const [price, setPrice] = useState('');
  const [sizes, setSizes] = useState([]);
  const [bestseller, setBestseller] = useState(false);
  const [message, setMessage] = useState('');

  const sizeOptions = ['S', 'M', 'L', 'XL', 'XXL'];

  const handleImageChange = (index, file) => {
    if (!file) return;

    const newImages = [...images];
    newImages[index] = file;
    setImages(newImages);

    const reader = new FileReader();
    reader.onloadend = () => {
      const newPreviews = [...previews];
      newPreviews[index] = reader.result;
      setPreviews(newPreviews);
    };
    reader.readAsDataURL(file);
  };

  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !previews[0]) {
      setMessage('Please fill all required fields and upload at least one image.');
      return;
    }

    const productData = {
      images: previews.filter(Boolean),
      name,
      description,
      category,
      subCategory: subcategory,
      price: parseFloat(price),
      sizes,
      bestseller,
      date: Date.now(),
    };

    addProduct(productData);
    setMessage('Product added successfully!');

    setImages([null, null, null, null]);
    setPreviews(["", "", "", ""]);
    setName('');
    setDescription('');
    setCategory('Men');
    setSubcategory('Topwear');
    setPrice('');
    setSizes([]);
    setBestseller(false);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow border">
      <h2 className="text-2xl font-bold mb-4">Add Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-4 mb-4">
          {images.map((_, idx) => (
            <label key={idx} className="w-20 h-20 border rounded bg-gray-100 flex items-center justify-center cursor-pointer relative">
              {previews[idx] ? (
                <img src={previews[idx]} alt={`preview-${idx}`} className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-400 text-sm">Upload</span>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageChange(idx, e.target.files[0])}
                className="absolute inset-0 opacity-0 cursor-pointer"
                required={idx === 0}
              />
            </label>
          ))}
        </div>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded p-2"
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded p-2"
          rows={3}
        />

        <div className="flex gap-4">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded flex-1">
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
          </select>
          <select value={subcategory} onChange={(e) => setSubcategory(e.target.value)} className="border p-2 rounded flex-1">
            <option>Topwear</option>
            <option>Bottomwear</option>
            <option>Winterwear</option>
          </select>
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border p-2 rounded flex-1"
            required
          />
        </div>

        <div>
          <p className="font-semibold mb-2">Sizes</p>
          <div className="flex gap-2 flex-wrap">
            {sizeOptions.map((size) => (
              <button
                type="button"
                key={size}
                onClick={() => toggleSize(size)}
                className={`px-3 py-1 border rounded ${sizes.includes(size) ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <label className="inline-flex items-center mt-4">
          <input type="checkbox" checked={bestseller} onChange={(e) => setBestseller(e.target.checked)} className="mr-2" />
          Add to Bestsellers
        </label>

        <button type="submit" className="w-full bg-black text-white py-2 rounded mt-4">
          Add Product
        </button>

        {message && <p className="text-green-600">{message}</p>}
      </form>
    </div>
  );
};

export default AddProduct;
