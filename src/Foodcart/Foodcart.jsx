import React from 'react'
import { useCart } from '../Context/Appcontext'

const Foodcart = ({item}) => {
  const {addToCart}= useCart()
  return (

    <div>
      <img src={item.image} alt={item.name} height='200' width='200' />
    
    <div >
      <h3 >{item.name}</h3>
      <p >${item.price}</p>
      <button onClick={()=> addToCart(item
      )}>
           Add to cart
      </button>
    </div>
    </div>
  )
}

export default Foodcart
