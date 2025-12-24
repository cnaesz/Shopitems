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
    <div>
      {loading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}
      {!loading && !error && (
        <div>
          {products.map((product) => (
            <Singleproduct key={product.id} title={product.title} />
          ))}
        </div>
      )}
    </div>
  );
};
