import React from 'react';

const items = [
    { id: 1, name: 'Milk', inStock: true },
    { id: 2, name: 'Bread', inStock: false },
    { id: 3, name: 'Eggs', inStock: true },
    { id: 4, name: 'Cheese', inStock: false },
];

const ShoppingList = () => (
    <ul>
        {items.map(item => (
            <li
                key={item.id}
                style={{
                    color: item.inStock ? 'green' : 'red',
                    textDecoration: item.inStock ? 'none' : 'line-through'
                }}
            >
                {item.name}
            </li>
        ))}
    </ul>
);

export default ShoppingList;