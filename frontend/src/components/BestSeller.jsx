import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';  // Assuming context is set up
import Title from './Title';
import ProductItems from './ProductItems';

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    const bestProduct = products.filter((item) => item.bestseller);
    setBestSeller(bestProduct.slice(0, 5));  // Show top 5 best sellers
  }, [products]);

  return (
    <div className='my-10'>
      <div className='text-center text-3xl py-8'>
        <Title text1={'BEST'} text2={'SELLERS'} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident minus, fugit illo officia laudantium.
        </p>
      </div>

      {/* Display the best sellers */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 px-4'>
            {
                bestSeller.map((items,index)=>(
                    <ProductItems key={index} id={items.id} name={items.name} image={items.image} price={items.price}/>
                ))
            }
      </div>
    </div>
  );
}

export default BestSeller;
