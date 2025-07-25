import { connectToDatabase } from '../connect';

const UserSchema = {
  name: { type: String, required: true },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ 
  },
  password: { type: String, required: true },
  role: { type: String, enum: ['teacher', 'student', 'admin'], default: 'student' },
  createdAt: { type: Date, default: Date.now }
};

export async function createUserCollection() {
  const { db } = await connectToDatabase();
  
  await db.createCollection('users', {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: Object.keys(UserSchema).filter(k => UserSchema[k].required),
        properties: UserSchema
      }
    }
  });

  await db.collection('users').createIndex({ email: 1 }, { unique: true });
}