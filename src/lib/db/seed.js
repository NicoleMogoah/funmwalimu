import { connectToDatabase } from './connect.js';
import { sampleQuestions } from './sampleData.js';

export async function seedDatabase() {
  console.log('🚀 Starting database seeding process...');
  
  try {
    // 1. Connect to database
    console.log('🔗 Connecting to database...');
    const { db } = await connectToDatabase();
    console.log('✅ Database connection established');

    // 2. Clear existing data
    console.log('🧹 Clearing existing questions...');
    const deleteResult = await db.collection('questions').deleteMany({});
    console.log(`🗑️ Deleted ${deleteResult.deletedCount} existing questions`);

    // 3. Insert sample questions
    console.log(`📝 Inserting ${sampleQuestions.length} sample questions...`);
    const insertResult = await db.collection('questions').insertMany(sampleQuestions);
    
    // 4. Verify insertion
    const actualCount = await db.collection('questions').countDocuments();
    console.log(`✅ Successfully inserted ${insertResult.insertedCount} questions`);
    console.log(`📊 Total questions in database: ${actualCount}`);

    // 5. Create indexes
    console.log('🔍 Creating indexes...');
    await db.collection('questions').createIndex({ topic: 1 });
    await db.collection('questions').createIndex({ curriculum: 1 });
    console.log('🎯 Indexes created successfully');

    return {
      success: true,
      insertedCount: insertResult.insertedCount,
      deletedCount: deleteResult.deletedCount
    };

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    return {
      success: false,
      error: error.message
    };
  } finally {
    console.log('🏁 Seeding process completed');
  }
}

// For direct execution when running the file
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase().then(result => {
    if (!result.success) process.exit(1);
  });
}