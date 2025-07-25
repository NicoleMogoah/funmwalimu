import { MongoClient } from 'mongodb';

// Validate and process environment variable
const uri = (process.env.MONGODB_URI || '').trim();

// Connection cache with health tracking
const connectionCache = {
  client: null,
  db: null,
  lastUsed: null,
  isHealthy: false
};

// Connection parameters (adjust based on your needs)
const CONNECTION_OPTIONS = {
  connectTimeoutMS: 10000,          // 10 seconds connection timeout
  socketTimeoutMS: 45000,           // 45 seconds socket timeout
  serverSelectionTimeoutMS: 10000,  // 10 seconds server selection
  maxPoolSize: 50,                  // Increased connection pool
  minPoolSize: 5,                   // Minimum connections to maintain
  maxIdleTimeMS: 30000,             // Close idle connections after 30s
  retryWrites: true,
  retryReads: true,
  heartbeatFrequencyMS: 10000       // Check connection health every 10s
};

export async function connectToDatabase() {
  // Validate connection string
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not defined in .env.local');
  }

  if (!uri.startsWith('mongodb+srv://')) {
    throw new Error('Invalid MongoDB connection string - must use SRV format');
  }

  // Return cached connection if available and healthy
  if (connectionCache.isHealthy && connectionCache.client && connectionCache.db) {
    console.log('♻️ Using existing database connection');
    connectionCache.lastUsed = new Date();
    return { 
      client: connectionCache.client, 
      db: connectionCache.db 
    };
  }

  try {
    console.log('🔌 Establishing new MongoDB connection...');
    
    const client = new MongoClient(uri, CONNECTION_OPTIONS);
    await client.connect();

    // Verify connection with a ping command
    const db = client.db('funmwalimu_prod');
    await db.command({ ping: 1 });
    
    console.log('✅ Database connection established and verified');
    console.log(`📊 Server version: ${(await db.admin().serverInfo()).version}`);

    // Update cache
    connectionCache.client = client;
    connectionCache.db = db;
    connectionCache.lastUsed = new Date();
    connectionCache.isHealthy = true;

    // Setup event listeners for connection health
    client.on('serverDescriptionChanged', (event) => {
      if (event.newDescription.error) {
        connectionCache.isHealthy = false;
        console.warn('⚠️ Connection health issue detected');
      } else {
        connectionCache.isHealthy = true;
      }
    });

    return { client, db };

  } catch (error) {
    console.error('❌ FATAL: MongoDB connection failed:', error.message);
    
    // Reset cache on failure
    connectionCache.client = null;
    connectionCache.db = null;
    connectionCache.isHealthy = false;
    
    // Enhanced error information
    throw new Error(`Database connection failed: ${error.message}. Verify:
1. MONGODB_URI in .env.local is correct
2. IP is whitelisted in MongoDB Atlas
3. Database user credentials are valid`);
  }
}

// Connection cleanup handlers
const cleanup = async () => {
  if (connectionCache.client) {
    try {
      await connectionCache.client.close();
      console.log('🛑 Database connection closed gracefully');
    } catch (e) {
      console.error('Error closing connection:', e.message);
    } finally {
      connectionCache.client = null;
      connectionCache.db = null;
      connectionCache.isHealthy = false;
    }
  }
};

// Handle process termination
process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
process.on('exit', cleanup);

// Optional: Periodic connection health check
setInterval(async () => {
  if (connectionCache.client && connectionCache.isHealthy) {
    try {
      await connectionCache.db.command({ ping: 1 });
    } catch (e) {
      connectionCache.isHealthy = false;
      console.warn('🩺 Connection health check failed');
    }
  }
}, 30000); // Every 30 seconds

// Export connection health status
export function getConnectionStatus() {
  return {
    isHealthy: connectionCache.isHealthy,
    lastUsed: connectionCache.lastUsed,
    poolSize: connectionCache.client?.topology?.connections?.length || 0
  };
}