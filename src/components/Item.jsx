import React from 'react'
import { CartContext } from '../context/Cart'
import { useState,useContext } from 'react'

const Item = (props) => {

     const cart = useContext(CartContext);

     console.log("cart",cart)


  return (
    <div>
      <h1>{props.name} </h1>
      <h2>Price : ${props.price}</h2>
      <button onClick={()=>cart.setItem([...cart.item, { name: props.name, price: props.price }])} >Add to cart</button>
    </div>
  )
}

export default Item
