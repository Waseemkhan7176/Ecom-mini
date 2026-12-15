import React from 'react'
import { useEffect } from 'react'
import toast from 'react-hot-toast';

const Cards = ({item,idx,cart,setCart}) => {
  
  function handleClick() {

  const isPresent = cart.find((i) => i.id === item.id);

  if (isPresent) {
    setCart(
      cart.map((i) =>
        i.id === item.id? { ...i, quantity: i.quantity + 1 } : i
      )
    );
  } 
  else {
    setCart([...cart, { ...item, quantity: 1 }]);
  }

  toast.success("Item added to cart")
}

  return (
      <div className='border-2 border-[#ededed] h-100 rounded-xl ' key={idx} >
            <img className='w-full h-[60%]' src={item.images[0]} alt="Image" />
            <h3 className='font-bold'>{item.category.toUpperCase()}</h3>
            <h4>{item.title}</h4>
            <h3>Rating {item.rating}</h3>

            <div className='flex justify-between px-3 py-4 '>
            <h3>${item.price}</h3>
            <button className='rounded  text-[16px] bg-blue-400 w-25' onClick={handleClick}>Add to Cart</button>
            </div>

            
        </div>
   
  )
}

export default Cards
