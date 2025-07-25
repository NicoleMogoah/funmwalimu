export const QuestionSchema = {
  questionText: { type: String, required: true },
  options: { 
    type: [String], 
    required: true,
    validate: {
      validator: v => v.length >= 2 && v.length <= 5,
      message: 'Questions must have 2-5 options'
    }
  },
  correctAnswer: { type: String, required: true },
  topic: { type: String, required: true },
  curriculum: { type: String, enum: ['cbc', '844'], required: true },
  difficulty: { type: Number, min: 1, max: 3, default: 2 },
  createdAt: { type: Date, default: Date.now }
};

export async function createQuestionCollection() {
  const { db } = await connectToDatabase();
  
  await db.createCollection('questions', {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: Object.keys(QuestionSchema).filter(k => QuestionSchema[k].required),
        properties: QuestionSchema
      }
    }
  });

  await db.collection('questions').createIndex({ topic: 1, curriculum: 1 });
}