'use client';

import { useState, useEffect } from 'react';
import Menu from "@/components/Menu";
import Cart from "@/components/Cart";
import { useOrder } from "@/context/OrderContext";

export default function Home() {
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { cart, total } = useOrder();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <main className="min-h-screen bg-gray-100 dark:bg-gray-900 pb-24 lg:pb-0">
      <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-20 lg:relative">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
            Cafe Menu
          </h1>
        </div>
      </header>
      
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
             <Menu />
          </div>
          
          {/* Desktop Cart */}
          <div className="hidden lg:block lg:col-span-1">
             <Cart />
          </div>
        </div>
      </div>

      {/* Mobile Cart Overlay */}
      {isMobile && isMobileCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setIsMobileCartOpen(false)}>
           <div 
             className="absolute bottom-0 left-0 right-0 h-[90vh] rounded-t-xl overflow-hidden"
             onClick={(e) => e.stopPropagation()}
           >
             <Cart isMobileOpen={true} onClose={() => setIsMobileCartOpen(false)} />
           </div>
        </div>
      )}

      {/* Mobile Floating Action Button */}
      {isMobile && cart.length > 0 && !isMobileCartOpen && (
        <div className="fixed bottom-4 left-4 right-4 z-40">
          <button 
            onClick={() => setIsMobileCartOpen(true)}
            className="w-full bg-black dark:bg-white text-white dark:text-black font-bold py-4 px-6 rounded-xl shadow-xl flex justify-between items-center"
          >
            <div className="flex items-center gap-2">
              <span className="bg-white dark:bg-black text-black dark:text-white text-xs font-bold px-2 py-1 rounded-full">
                {cartItemCount}
              </span>
              <span>View Order</span>
            </div>
            <span>${total.toFixed(2)}</span>
          </button>
        </div>
      )}
    </main>
  );
}
