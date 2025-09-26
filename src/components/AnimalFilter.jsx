import React, { useState } from 'react';

const animals = [
    { id: 1, name: 'Cat', type: 'Mammal' },
    { id: 2, name: 'Dog', type: 'Mammal' },
    { id: 3, name: 'Elephant', type: 'Mammal' },
    { id: 4, name: 'Cow', type: 'Mammal' },
    { id: 5, name: 'Eagle', type: 'Bird' },
];

const uniqueTypes = ['All', ...Array.from(new Set(animals.map(a => a.type)))];

export default function AnimalFilter() {
    const [filter, setFilter] = useState('All');

    const filteredAnimals = filter === 'All'
        ? animals
        : animals.filter(animal => animal.type === filter);

    return (
        <div>
            <h2>Animal Filter</h2>
            <select value={filter} onChange={e => setFilter(e.target.value)}>
                {uniqueTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                ))}
            </select>
            <ul>
                {filteredAnimals.map(animal => (
                    <li key={animal.id}>{animal.name} ({animal.type})</li>
                ))}
            </ul>
        </div>
    );
}