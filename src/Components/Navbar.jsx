
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = ({ cart }) => {

  const [menu, setMenu] = useState(false)
  const [totalItem, setTotalItem] = useState(0);
  useEffect(() => {
    let temp = 0
    for (let item of cart) {
      temp += item.quantity
    }
    setTotalItem(temp)
  }, [cart])

  const nav = useNavigate()
  const navStyle = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive
      ? 'bg-indigo-100 text-indigo-700'
      : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'

    }`

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-white/90 backdrop-blur-lg border-b border-gray-100 shadow-sm">

      <div className="flex justify-between items-center h-18.75 px-5 md:px-12 lg:px-20">

        {/* Logo */}
        <NavLink onClick={() => {
          nav("/")
        }} to="/" className="flex items-center gap-2">
          <div className="bg-indigo-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xl shadow-md shadow-indigo-200">
            S
          </div>

          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
            Shop<span className="text-indigo-600">Nest.</span>
          </h2>
        </NavLink>


        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3">


          <NavLink to="/product" end className={navStyle}>
            Products
          </NavLink>

          <NavLink to="/cart" className={navStyle}  >
            <span>Cart</span>
          {totalItem==0?"":
            <span className="bg-red-600  text-white text-xs top-0 right-0 font-semibold px-2 py-0.5 rounded-full">
              {totalItem}
            </span>
            }
          </NavLink>

          <NavLink to="/profile" className={navStyle}>
            Profile
          </NavLink>

        </div>


        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenu(!menu)}
          className="md:hidden text-gray-700 text-2xl p-2 rounded-lg hover:bg-gray-100 transition"
          aria-label="Toggle navigation menu"
          aria-expanded={menu}
        >
          {menu ? '✕' : '☰'}
        </button>

      </div>


      {/* Mobile Navigation */}
      {menu && (
        <div className="md:hidden flex flex-col gap-2 px-5 pb-5 bg-white border-t border-gray-100">

          <NavLink
            to="/"
            end
            className={navStyle}
            onClick={() => setMenu(false)}
          >
            Products
          </NavLink>

          <NavLink
            to="/cart"
            className={navStyle}
            onClick={() => setMenu(false)}
          >
            <span>Cart</span>
            {totalItem > 0 && (
              <span className="bg-red-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                {totalItem}
              </span>
            )}
          </NavLink>

          <NavLink
            to="/profile"
            className={navStyle}
            onClick={() => setMenu(false)}
          >
            Profile
          </NavLink>

        </div>
      )}

    </nav>
  )
}

export default Navbar
