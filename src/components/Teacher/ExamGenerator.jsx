import { useState } from 'react';
import Button from '../UI/Button';

const ExamGenerator = ({ subjects }) => {
  const [selectedTopics, setSelectedTopics] = useState([]);
  
  const handleGenerate = () => {
    // Exam generation logic
  };

  return (
    <div className="exam-generator">
      <h2>Create New Exam</h2>
      <div className="topic-selection">
        {subjects.map(subject => (
          <div key={subject.id} className="topic-card">
            {subject.name}
          </div>
        ))}
      </div>
      <Button onClick={handleGenerate}>Generate Exam</Button>
    </div>
  );
};

export default ExamGenerator;