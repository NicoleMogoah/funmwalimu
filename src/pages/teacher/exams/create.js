import { useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import ExamPDF from '../../../components/ExamPDF';

const ExamGenerator = () => {
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [numQuestions, setNumQuestions] = useState(10);

  const topics = [
    "Algebraic Expressions",
    "Linear Equations",
    "Quadratic Expressions",
    "Angles and Plane Figures",
    "Trigonometry"
  ];

  const toggleTopic = (topic) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter(t => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
    }
  };

  const generateExam = () => {
    // Fetch questions from backend based on selectedTopics
    return { questions: [], subject: "Mathematics" };
  };

  return (
    <div className="exam-generator">
      <h2>Create New Exam</h2>
      
      <div className="form-group">
        <label>Number of Questions:</label>
        <select value={numQuestions} onChange={(e) => setNumQuestions(e.target.value)}>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={30}>30</option>
        </select>
      </div>

      <h3>Select Topics:</h3>
      <div className="topics-grid">
        {topics.map(topic => (
          <div 
            key={topic}
            className={`topic-item ${selectedTopics.includes(topic) ? 'selected' : ''}`}
            onClick={() => toggleTopic(topic)}
          >
            {topic}
          </div>
        ))}
      </div>

      <div className="actions">
        <button 
          className="btn-clear"
          onClick={() => setSelectedTopics([])}
        >
          Clear Selection
        </button>

        <PDFDownloadLink
          document={<ExamPDF exam={generateExam()} />}
          fileName="exam.pdf"
        >
          {({ loading }) => (
            <button className="btn-generate" disabled={loading}>
              {loading ? 'Generating...' : 'Generate Exam'}
            </button>
          )}
        </PDFDownloadLink>
      </div>
    </div>
  );
};

export default ExamGenerator;