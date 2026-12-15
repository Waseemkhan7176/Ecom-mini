import React, {useState, useEffect } from 'react'
import Cards from '../Components/Cards'
import Loader from '../Components/Loader'

const Product = ({data,cart,setCart}) => {

    
    
    if(data.length==0){
        return <div className='flex justify-center h-[90vh] items-center text-[50px] '>
            <Loader/>
        </div>
    }
  return (
    <div className='grid grid-cols-5 gap-2 mt-2'>
      {data.map((item,idx)=>{
        return <Cards  item={item} idx={idx} cart={cart} setCart={setCart}  />
      })}
    </div>
  )
}

export default Product
