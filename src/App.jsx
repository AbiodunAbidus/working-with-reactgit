import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ShoppingList from './components/ShoppingList'
import AnimalFilter from './components/AnimalFilter'
import MessageList from './components/MessageList'
import ProductList from './components/productList'
import MenuCategories from './components/MenuCategories'
import StudentGroups from './components/StudentGroups'
import BookList from './components/BookList'
function App() {
  const [count] = useState(0)

  return (
    <>
      <div className='AnimalFilter'>
        <h1>Exercise 1</h1>
        <AnimalFilter />
      </div>
      <div className='ShoppingList'>
        <h1>Exercise 2 ShoppingList</h1>
        <ShoppingList />
      </div>
      <div className='MessageList'>
        <h1>Exercise 3 MessageList</h1>
        <MessageList />
      </div>
      <div className='ProductList'>
        <h1>Exercise 4 ProductList</h1>
        <ProductList />
      </div>
      <div className='MenuCategories'>
        <h1>Exercise 5 MenuCategories</h1>
        <MenuCategories />
      </div>
      <div className='StudentGroups'>
        <h1>Exercise 6 StudentGroups</h1>
        <StudentGroups />
      </div>
      <div className='BookList'>
        <h1>Exercise 7 BookList</h1>
        <BookList />
      </div>
      <div className='read-the-docs'>
    
    
      </div>
    </>
  )
}

export default App
