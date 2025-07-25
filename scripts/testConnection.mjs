import { config } from 'dotenv';
config({ path: '../.env.local' }); // Adjust path if needed

import { connectToDatabase } from '../src/lib/db/connect.js';

(async () => {
  try {
    console.log('🧪 Starting MongoDB connection test...');
    console.log('Using URI:', process.env.MONGODB_URI ? '***REDACTED***' : 'UNDEFINED');
    
    const { db } = await connectToDatabase();
    console.log('✅ Connection successful!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection test failed:', error.message);
    process.exit(1);
  }
})();