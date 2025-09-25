import React from 'react';

// Example data structure for nested categories
const categories = [
    {
        id: 1,
        name: 'fruits',
        children: [
            { id: 2, name: 'apple' },
            { id: 3, name: 'banana' },
            { id: 4, name: 'orange' }
        ],
    },
    {
        id: 2,
        name: 'vegetables',
        children: [
            { id: 5, name: 'carrot' },
            { id: 6, name: 'spinach' },
        ],
    },
];

function CategoryList({ categories }) {
    return (
        <ul>
            {categories.map((cat) => (
                <li key={cat.id}>
                    {cat.name}
                    {cat.children && cat.children.length > 0 && (
                        <CategoryList categories={cat.children} />
                    )}
                </li>
            ))}
        </ul>
    );
}

export default function MenuCategories() {
    return (
        <nav>
            <h2>Menu Categories</h2>
            <CategoryList categories={categories} />
        </nav>
    );
}