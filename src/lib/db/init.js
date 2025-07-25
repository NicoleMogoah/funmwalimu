import { createUserCollection } from './models/User';
import { createQuestionCollection } from './models/Question';

export async function initializeDatabase() {
  await createUserCollection();
  await createQuestionCollection();
  console.log('✅ Database initialized');
}

// Run once during setup
// initializeDatabase();