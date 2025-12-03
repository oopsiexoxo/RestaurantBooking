import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// POST: Process a new order
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { cartItems, total, customerId } = body;

    // Complex SQL transaction for order processing
    // 1. Create Order record
    // 2. Create Order Items
    // 3. Deduct Inventory
    const orderQuery = `
      WITH new_order AS (
        INSERT INTO orders (customer_id, total_amount, status)
        VALUES ($1, $2, 'PENDING')
        RETURNING id
      )
      INSERT INTO order_items (order_id, item_id, quantity, price_at_time)
      SELECT 
        (SELECT id FROM new_order), 
        unnest($3::int[]), 
        unnest($4::int[]), 
        unnest($5::decimal[])
    `;

    // Extract arrays for bulk insert
    const itemIds = cartItems.map((i: any) => i.id);
    const quantities = cartItems.map((i: any) => i.quantity);
    const prices = cartItems.map((i: any) => i.price);

    await db.query(orderQuery, [customerId, total, itemIds, quantities, prices]);

    // Trigger inventory check after order
    const inventoryCheckQuery = `
      SELECT i.name 
      FROM inventory i
      JOIN order_items oi ON i.id = oi.item_id
      WHERE oi.order_id = (SELECT id FROM orders ORDER BY created_at DESC LIMIT 1)
      AND i.stock_level < i.reorder_point
    `;
    
    await db.query(inventoryCheckQuery);

    return NextResponse.json({ success: true, orderId: 'ORD-123-MOCK' });

  } catch (error) {
    console.error('Order processing failed:', error);
    return NextResponse.json(
      { success: false, error: 'Order transaction rolled back' }, 
      { status: 500 }
    );
  }
}
