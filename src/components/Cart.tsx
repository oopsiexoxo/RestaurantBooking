'use client';

import { useOrder } from '@/context/OrderContext';

interface CartProps {
  isMobileOpen?: boolean;
  onClose?: () => void;
}

export default function Cart({ isMobileOpen = false, onClose }: CartProps) {
  const { cart, removeFromCart, updateQuantity, total } = useOrder();

  if (cart.length === 0) {
    return (
      <div className={`${isMobileOpen ? 'p-6' : 'p-6 border rounded-lg shadow-sm bg-gray-50 dark:bg-gray-900'} text-center`}>
        <p className="text-gray-500">Your cart is empty</p>
        {isMobileOpen && (
          <button 
            onClick={onClose}
            className="mt-4 text-blue-600 underline"
          >
            Back to Menu
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`
      bg-white dark:bg-gray-800 
      ${isMobileOpen 
        ? 'fixed inset-0 z-50 p-6 overflow-y-auto animate-in slide-in-from-bottom-full duration-300' 
        : 'border rounded-lg shadow-md p-6 sticky top-4'}
    `}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Your Order</h2>
        {isMobileOpen && (
          <button 
            onClick={onClose}
            className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            ✕
          </button>
        )}
      </div>
      
      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between items-center border-b pb-4 last:border-0">
            <div className="flex-1">
              <h4 className="font-semibold">{item.name}</h4>
              <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-8 h-8 flex items-center justify-center bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                -
              </button>
              <span className="w-4 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 flex items-center justify-center bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                +
              </button>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 ml-2"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t">
        <div className="flex justify-between items-center text-xl font-bold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg">
          Checkout
        </button>
      </div>
    </div>
  );
}
