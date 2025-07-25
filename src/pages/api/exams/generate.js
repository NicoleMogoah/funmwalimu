import { connectDB } from '../../../lib/db';
import { validateExamRequest } from '../../../lib/validators';
import { generateExamPDF } from '../../../lib/pdf-generator';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // 1. Validate request
    const { error, value } = validateExamRequest(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { topics, questionCount, userId, curriculum } = value;

    // 2. Connect to database
    const db = await connectDB();

    // 3. Fetch questions from database
    const questions = await db.collection('questions').aggregate([
      { 
        $match: { 
          topic: { $in: topics },
          curriculum: curriculum
        } 
      },
      { $sample: { size: questionCount } },
      { $project: { _id: 0, questionText: 1, options: 1, correctAnswer: 1 } }
    ]).toArray();

    if (questions.length < questionCount) {
      return res.status(400).json({ 
        error: `Not enough questions found. Only ${questions.length} available for selected topics.`
      });
    }

    // 4. Generate exam PDF
    const pdfBuffer = await generateExamPDF({
      title: `${curriculum.toUpperCase()} Exam`,
      questions,
      date: new Date().toLocaleDateString()
    });

    // 5. Save exam record
    const examRecord = {
      examId: Date.now().toString(),
      userId,
      curriculum,
      topics,
      questionCount,
      generatedAt: new Date(),
      questions: questions.map(q => ({ 
        questionText: q.questionText, 
        correctAnswer: q.correctAnswer 
      }))
    };

    await db.collection('exams').insertOne(examRecord);

    // 6. Return response
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=exam.pdf');
    res.send(pdfBuffer);

  } catch (error) {
    console.error('Exam generation failed:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}