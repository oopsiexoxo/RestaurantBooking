import { MenuItem } from '@/types';

export const menuItems: MenuItem[] = [
  // Signatures
  {
    id: '1',
    name: 'Signature Avocado Toast',
    description: 'Sourdough bread topped with smashed avocado, poached egg, chili flakes, and our secret sauce.',
    price: 14.50,
    category: 'Signatures',
    image: 'https://images.unsplash.com/photo-1603046891744-1f76eb10aec1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '4',
    name: 'The Ultimate Burger',
    description: 'Double wagyu beef patty with truffle mayo, aged cheddar, caramelized onions on a brioche bun.',
    price: 18.00,
    category: 'Signatures',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
  },
  
  // Food
  {
    id: '3',
    name: 'Classic Caesar Salad',
    description: 'Crisp romaine lettuce, homemade croutons, shaved parmesan, and creamy caesar dressing.',
    price: 11.00,
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '6',
    name: 'Chocolate Croissant',
    description: 'Freshly baked buttery pastry filled with rich dark chocolate.',
    price: 4.50,
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '7',
    name: 'Truffle Fries',
    description: 'Golden fries tossed in truffle oil and parmesan cheese.',
    price: 8.00,
    category: 'Food',
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=80',
  },

  // Beverages
  {
    id: '2',
    name: 'Artisan Cappuccino',
    description: 'Rich espresso with perfectly textured steamed milk and microfoam art.',
    price: 5.00,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '5',
    name: 'Iced Vanilla Latte',
    description: 'Espresso shot poured over ice and milk with a hint of vanilla syrup.',
    price: 6.00,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '8',
    name: 'Matcha Green Tea Latte',
    description: 'Premium Japanese matcha whisked with steamed milk.',
    price: 5.50,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1515823664972-6d9094792766?auto=format&fit=crop&w=800&q=80',
  }
];
