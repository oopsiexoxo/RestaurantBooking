import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET: Fetch current inventory levels
export async function GET() {
  const query = `
    SELECT 
      i.id, 
      i.name, 
      i.stock_level, 
      i.reorder_point,
      c.name as category
    FROM inventory i
    JOIN categories c ON i.category_id = c.id
    WHERE i.is_active = true
    ORDER BY i.name ASC
  `;

  try {
    // Execute the simulated query
    await db.query(query);
    
    // Return mock data (since we don't have a real DB connected)
    const mockInventory = [
      { id: 1, name: 'Avocados', stock_level: 45, reorder_point: 20, category: 'Produce' },
      { id: 2, name: 'Espresso Beans (kg)', stock_level: 12, reorder_point: 5, category: 'Dry Goods' },
      { id: 3, name: 'Sourdough Loaves', stock_level: 8, reorder_point: 10, category: 'Bakery' },
    ];
    
    return NextResponse.json({ success: true, data: mockInventory });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch inventory' }, 
      { status: 500 }
    );
  }
}

// POST: Update inventory (e.g., receiving a shipment)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { itemId, quantity, type } = body;

    // Transaction to update stock and log the movement
    const updateQuery = `
      BEGIN;
      
      UPDATE inventory 
      SET stock_level = stock_level + $1, updated_at = NOW()
      WHERE id = $2;
      
      INSERT INTO inventory_logs (item_id, change_amount, reason)
      VALUES ($2, $1, $3);
      
      COMMIT;
    `;

    await db.query(updateQuery, [quantity, itemId, type]);

    return NextResponse.json({ 
      success: true, 
      message: 'Inventory updated successfully' 
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Transaction failed' }, 
      { status: 500 }
    );
  }
}
