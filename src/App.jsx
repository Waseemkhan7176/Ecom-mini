import React,{useState,useEffect} from 'react'
import Navbar from './Components/Navbar'
import {Routes,Route} from 'react-router-dom'
import Product from './Pages/Product'
import Cart from './Pages/Cart'
import Profile from './Pages/Profile'
import Landing from './Pages/Landing'
import Footer from './Pages/Footer'
import {Toaster} from 'react-hot-toast';
const App = () => {

  const [cart, setCart] = useState([]);
  useEffect(() => {
  console.log("Updated Cart:", cart);

}, [cart]);
  let url='https://dummyjson.com/products'
    const [data, setData] = useState([]);
    useEffect(()=>{
        fetch(url)
        .then((res)=>{
            return res.json()
        })
        .then((value)=>{
            setData(value.products)
        })
    },[])
    // console.log(data)
  return (
    <>
      <Toaster/>
      <Navbar cart={cart} />
      <div className='h-[10vh]'></div>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/product' element={<Product  data={data} cart={cart} setCart={setCart} />}/>
        <Route path='/cart' element={<Cart cart={cart} setCart={setCart}/>}/>
        <Route path='/profile' element={<Profile/>}/>


       
      </Routes>
      <Footer/>
    </>
  )
}

export default App
