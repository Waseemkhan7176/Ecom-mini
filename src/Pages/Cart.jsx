
import React from 'react'
import { Trash2, ShoppingBag, Plus, Minus, ShieldCheck, ArrowRight } from 'lucide-react'

const Cart = ({ cart, setCart }) => {

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const delivery = subtotal > 0 ? 1 : 0
  const total = subtotal + delivery

  // Increase quantity
  const increaseQty = (id) => {
    setCart(prev => prev.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ))
  }

  // Decrease quantity
  const decreaseQty = (id) => {
    setCart(prev => prev
      .map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0)
    )
  }

  // Remove product
  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 sm:px-8 lg:px-16 py-10">

      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex items-center gap-3 mb-2">
          <ShoppingBag size={30} className="text-indigo-600"/>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800">
            My Cart
          </h1>
        </div>

        <p className="text-slate-500">
          Review your items and proceed to checkout.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Cart Products */}
        <div className="lg:col-span-2 space-y-5">

          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800">
              Shopping Items
            </h2>
            <span className="text-sm text-slate-500">
              {cart.length} Products
            </span>
          </div>

          {cart.length === 0 ? (

            <div className="bg-white rounded-2xl border border-slate-200 p-10 sm:p-16 text-center">
              <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-5">
                <ShoppingBag size={35} className="text-indigo-500"/>
              </div>

              <h2 className="text-2xl font-bold text-slate-800">
                Your cart is empty!
              </h2>

              <p className="text-slate-500 mt-2">
                You haven't added any products yet.
              </p>
            </div>

          ) : (

            cart.map((item) => (

              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row gap-5 hover:shadow-lg transition duration-300"
              >

                {/* Image */}
                <div className="w-full sm:w-40 h-48 sm:h-40 shrink-0 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-full h-full object-contain p-3"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between gap-4">

                  <div>
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-1">
                          {item.category}
                        </p>

                        <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                          {item.title}
                        </h3>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                        aria-label="Remove product"
                      >
                        <Trash2 size={19}/>
                      </button>
                    </div>

                    <p className="text-sm text-slate-500 mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">

                    {/* Quantity */}
                    <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">

                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="p-2.5 hover:bg-slate-100 text-slate-700 transition"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16}/>
                      </button>

                      <span className="w-10 text-center font-semibold text-slate-800">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        className="p-2.5 hover:bg-slate-100 text-slate-700 transition"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16}/>
                      </button>

                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="text-xs text-slate-400">
                        Price
                      </p>
                      <h3 className="text-xl font-extrabold text-indigo-600">
                        ${ (item.price * item.quantity).toFixed(2) }
                      </h3>
                    </div>

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

        {/* Order Summary */}
        <div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm lg:sticky lg:top-24">

            <h2 className="text-xl font-bold text-slate-800 mb-6">
              Order Summary
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-800">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-slate-500">
                <span>Delivery Fee</span>
                <span className="font-semibold text-slate-800">
                  ${delivery.toFixed(2)}
                </span>
              </div>

              <div className="border-t border-dashed border-slate-200 pt-5 flex justify-between items-center">
                <span className="font-bold text-slate-800">
                  Total Amount
                </span>

                <span className="text-2xl font-extrabold text-indigo-600">
                  ${total.toFixed(2)}
                </span>
              </div>

            </div>

            <button
              disabled={cart.length === 0}
              className="w-full mt-7 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold py-3.5 rounded-xl transition duration-300 shadow-md shadow-indigo-100 disabled:shadow-none"
            >
              Proceed to Checkout
              <ArrowRight size={18}/>
            </button>

            <div className="flex items-center justify-center gap-2 mt-5 text-xs text-slate-400">
              <ShieldCheck size={16} className="text-green-500"/>
              Secure and safe checkout
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Cart
