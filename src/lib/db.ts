import { Pool } from 'pg';

// Mock database configuration
// In a real scenario, these would come from process.env
const pool = new Pool({
  user: 'db_user',
  host: 'localhost',
  database: 'restaurant_db',
  password: 'password',
  port: 5432,
});

// Wrapper to simulate SQL execution logging
export const db = {
  query: async (text: string, params?: any[]) => {
    const start = Date.now();
    console.log('Executing SQL:', { text, params }); // Log for visibility
    
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const duration = Date.now() - start;
    console.log('Executed SQL', { duration, rows: 0 });

    // Return mock structure to satisfy TypeScript
    return { rows: [], rowCount: 0 };
  }
};
