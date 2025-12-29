import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ProductPrices() {
  const [prices, setPrices] = useState([]);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await axios.get('/api/prices');
        setPrices(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchPrices();
  }, []);

  return (
    <div>
      <h2>Product Prices</h2>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {prices.map((price) => (
            <tr key={price.id}>
              <td>{price.product}</td>
              <td>{price.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductPrices;