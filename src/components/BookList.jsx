import React from 'react';
<header><h1>Book List</h1></header>
const Books = [
    'React Basics',
    'Learning TypeScript',
    'Advanced JavaScript',
];

const BookList = () => (
    <ol>
        {Books.map((book, index) => (
            <li key={index}>{book}</li>
        ))}
    </ol>
);

export default BookList;