import React, { useState } from 'react';

export const Singleproduct = ({ product }) => {
  const [showDescription, setShowDescription] = useState(false);
  //baraye controlle meqdare description
  const briefer = (text, wordCount = 10) => {
    const words = text.split(' ');
    if (words.length <= wordCount) return text;
    return words.slice(0, wordCount).join(' ') + '...';
  };

  const toggleDescription = () => {
    setShowDescription(!showDescription);
  };
  return (
    <div className='group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100'>
      <div className='relative overflow-hidden bg-gray-50'>
        <img
          src={product.image}
          alt={product.title}
          className='w-full h-64 object-contain p-4 group-hover:scale-105 transition-transform duration-300'
        />

        <button className='absolute bottom-3 right-3 bg-blue-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-blue-700'>
          <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M12 6v6m0 0v6m0-6h6m-6 0H6'
            />
          </svg>
        </button>
      </div>

      <div className='p-4'>
        <h3 className='font-medium text-gray-800 line-clamp-2 mb-2 h-12'>{product.title}</h3>
        {showDescription && (
          <div className='mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200'>
            <p>{briefer(product.description)}</p>
          </div>
        )}
        <div className='flex justify-between items-center mt-4'>
          <div>
            <span className='text-lg font-bold text-blue-600'>${product.price}</span>
          </div>

          <button
            onClick={toggleDescription}
            className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm'
          >
            {showDescription ? 'Close Description' : ' Description'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Singleproduct;
