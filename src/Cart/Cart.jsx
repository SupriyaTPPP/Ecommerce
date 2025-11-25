import React from 'react'
import { useCart } from '../Context/Appcontext'

const Cart = () => {
  const{cartItems, removeFromCart, cartTotal} = useCart()
  return (
    <div>
        <h2>Your cart</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ):(
          <div>
            <ul>
              {cartItems.map(item => (
                <li>
                  <span>{item.name } </span>
                  <span>${item.price}</span>
                  <button onClick={()=> removeFromCart(item.id)}>X</button>
                  <h2>${cartTotal}</h2>
                </li>
              ))}
            </ul>
          </div>
        )}
    </div>
  )
}

export default Cart
