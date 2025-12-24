import React, { useEffect, useState } from 'react';
import Singleproduct from './Singleproduct';

export const Productpage = () => {
  const [products, Setproduct] = useState([]);
  const [loading, Setloading] = useState(true);
  const [error, Seterror] = useState(null);

  useEffect(() => {
    const fetchitmz = async () => {
      Setloading(true);
      try {
        const resp = await fetch('https://fakestoreapi.com/products');
        const json = await resp.json();
        Setproduct(json);
      } catch (e) {
        Seterror(e.message);
      } finally {
        Setloading(false);
      }
    };
    fetchitmz();
  }, []);

  return (
    <div className='min-h-screen bg-gray-50 py-8'>
      {loading && (
        <div className='flex justify-center items-center h-64'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600'></div>
        </div>
      )}

      {error && (
        <div className='max-w-7xl mx-auto px-4'>
          <div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg'>
            Something Went Wrong! {error}
          </div>
        </div>
      )}

      {!loading && !error && (
        <div className='max-w-7xl mx-auto px-4'>
          <div className='mb-8 text-center'>
            <h1 className='text-3xl md:text-4xl font-bold text-gray-800 mb-22'>Products!</h1>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
            {products.map((product) => (
              <Singleproduct key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
