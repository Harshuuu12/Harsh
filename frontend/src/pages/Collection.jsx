import React, { useContext, useEffect, useState } from 'react';
import ProductItems from '../components/ProductItems';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import { ShopContext } from '../context/Shopcontext';

const Collection = () => {
  const { products, search } = useContext(ShopContext);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortOrder, setSortOrder] = useState('Relevant');
  const [showFilter, setShowFilter] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState(products);

  const toggleFilter = (stateSetter) => (e) => {
    const value = e.target.value;
    stateSetter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  useEffect(() => {
    let filtered = [...products];

    if (category.length) {
      filtered = filtered.filter((item) => category.includes(item.category));
    }

    if (subCategory.length) {
      filtered = filtered.filter((item) => subCategory.includes(item.subCategory));
    }

    if (search.trim()) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sortOrder === 'Low-High') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'High-Low') {
      filtered.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(filtered);
  }, [category, subCategory, sortOrder, search, products]);

  return (
    <div className="flex flex-col sm:flex-row gap-6 pt-10 border-t">
      {/* Filters */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="text-lg font-semibold mb-2 cursor-pointer flex items-center gap-2"
        >
          FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} />
        </p>

        <div className={`border p-4 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="mb-3 font-medium">CATEGORIES</p>
          {['Men', 'Women', 'Kids'].map((item) => (
            <label key={item} className="flex gap-2 mb-1 text-sm">
              <input
                type="checkbox"
                value={item}
                checked={category.includes(item)}
                onChange={toggleFilter(setCategory)}
              />
              {item}
            </label>
          ))}
        </div>

        <div className={`border p-4 mt-4 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="mb-3 font-medium">TYPES</p>
          {['Topwear', 'Bottomwear', 'Winterwear'].map((item) => (
            <label key={item} className="flex gap-2 mb-1 text-sm">
              <input
                type="checkbox"
                value={item}
                checked={subCategory.includes(item)}
                onChange={toggleFilter(setSubCategory)}
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      {/* Product List */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-4">
          <Title text1="All" text2="COLLECTIONS" />
          <select className="border p-2 text-sm" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="Relevant">Sort By: Relevance</option>
            <option value="Low-High">Sort By: Low to High</option>
            <option value="High-Low">Sort By: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((item) => (
            <ProductItems
              key={item._id}
              id={item._id}
              name={item.name}
              price={item.price}
              image={item.images?.[0] || item.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
