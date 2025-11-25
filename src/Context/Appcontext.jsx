import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({children})=>{
    const [cartItems, setCartItems]=useState([]);

    const addToCart=(item)=>{
        setCartItems([...cartItems,item]);//...spread operator (if new items gets added previous items wont get removed of the cart)
    }

    const removeFromCart = (itemId)=>{
        setCartItems(cartItems.filter(item=>item.id !==itemId));
    }

    const cartTotal=cartItems.reduce((total, item)=>total + item.price, 0);//reduce=to count from 0 and go on adding

    return(
        <CartContext.Provider value={{cartItems, addToCart, removeFromCart, cartTotal}}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart =()=>useContext(CartContext);