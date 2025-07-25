import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
let cachedClient = null;
let cachedDb = null;

export async function connectDB() {
  if (cachedDb) return cachedDb;

  if (!cachedClient) {
    cachedClient = await MongoClient.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  }

  cachedDb = cachedClient.db('funmwalimu');
  return cachedDb;
}