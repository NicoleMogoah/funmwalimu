import { useState } from 'react';

const CurriculumSelector = ({ onSelect }) => {
  const [selectedCurriculum, setSelectedCurriculum] = useState('cbc');

  const handleChange = (e) => {
    setSelectedCurriculum(e.target.value);
    onSelect(e.target.value);
  };

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">Select Curriculum:</label>
      <div className="flex space-x-4">
        <label className="inline-flex items-center">
          <input
            type="radio"
            value="cbc"
            checked={selectedCurriculum === 'cbc'}
            onChange={handleChange}
            className="h-4 w-4 text-blue-600"
          />
          <span className="ml-2">CBC Curriculum</span>
        </label>
        <label className="inline-flex items-center">
          <input
            type="radio"
            value="844"
            checked={selectedCurriculum === '844'}
            onChange={handleChange}
            className="h-4 w-4 text-blue-600"
          />
          <span className="ml-2">8-4-4 Curriculum</span>
        </label>
      </div>
    </div>
  );
};

export default CurriculumSelector;