'use client';

import { useState } from 'react';
import Image from 'next/image';
import { menuItems } from '@/data/menu';
import { useOrder } from '@/context/OrderContext';

export default function Menu() {
  const { addToCart } = useOrder();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(menuItems.map((item) => item.category)))];

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Category Filters */}
      <div className="sticky top-0 z-10 bg-gray-100 dark:bg-gray-900 py-4 -mx-4 px-4 md:mx-0 md:px-0 md:static md:bg-transparent md:py-0 mb-8">
        <div className="flex overflow-x-auto gap-2 pb-2 md:pb-0 scrollbar-hide">
            {categories.map((category) => (
            <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                }`}
            >
                {category}
            </button>
            ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="border rounded-lg shadow-md overflow-hidden flex flex-col bg-white dark:bg-gray-800 hover:shadow-lg transition-shadow">
            {/* Image */}
            <div className="relative h-48 w-full">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <span className="text-gray-400">No Image</span>
                </div>
              )}
            </div>
            
            {/* Content */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">{item.name}</h3>
                  <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300 border border-gray-500">
                    {item.category}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-2">{item.description}</p>
              </div>
              
              <div className="flex justify-between items-center mt-2 pt-4 border-t border-gray-100 dark:border-gray-700">
                <span className="text-lg font-bold text-blue-600 dark:text-blue-400">${item.price.toFixed(2)}</span>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
