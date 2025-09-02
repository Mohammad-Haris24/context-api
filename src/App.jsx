import React from 'react'
import Item from './components/Item'
import Cart from './components/Cart'

const App = () => {
  return (
    <div >
    <Item name="macbook" price={150000} />
    <Item name="iphone" price={100000} />
    <Item name="fortuner" price={5000000} />
    <Item name="pendrive" price={4000} />
    <br /><br />
    <Cart/>
    </div>
    )
}

export default App
