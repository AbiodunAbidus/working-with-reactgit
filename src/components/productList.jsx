import React from 'react';

// Example product data
const products = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Headphones', price: 200 },
    { id: 3, name: 'Mouse', price: 50 },
];

// Define a price threshold for expensive products
const EXPENSIVE_PRICE = 500;

const ProductList = () => (
    <div>
        <h2>Product List</h2>
        <ul>
            {products.map(product => (
                <li
                    key={product.id}
                    style={{
                        fontWeight: product.price > EXPENSIVE_PRICE ? 'bold' : 'bold',
                        color: product.price > EXPENSIVE_PRICE ? 'red' : 'blue',
                    }}
                >
                    {product.name} - ${product.price}
                </li>
            ))}
        </ul>
    </div>
);

export default ProductList;