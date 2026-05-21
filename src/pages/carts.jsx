import React from 'react'
import { useContext } from "react";
import { CartContext } from "../context/CartContext";


const carts = () => {
  const { cart, removeFromCart } = useContext(CartContext);
  return (
    cart.map((item, index) => (
      <div className="main p-2 flex   justify-between flex-col ">
        <div key={item.id} className='flex p-5 bg-amber-300   justify-between  rounded-2xl'>

          
          <h3 className='font-bold text-2xl text-black flex gap-1'> <span className='text-2xl font-bold text-black flex gap-3'><p>{index+1}-</p>Title:</span>{item.title}</h3>
          <p className='font-bold text-2xl text-black'><span className='text-2xl  font-bold'>Price:</span>{item.price}</p>
          <p className='font-bold text-2xl text-black'><span className='text-2xl  font-bold'>Date&Time:</span>{item.time}</p>

          <button onClick={() => removeFromCart(item.id)} className='bg-white text-blue-600 font-semibold 
px-5 py-2 rounded-lg 
hover:bg-blue-100 
transition-all duration-300 shadow-md'>
            Remove
          </button>
        </div>
      </div>
    ))
  )
}

export default carts
