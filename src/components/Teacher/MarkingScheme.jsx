import { useState } from 'react';
import Card from '../UI/Card';

const MarkingScheme = () => {
  const [schemes, setSchemes] = useState([
    { id: 1, title: 'Mathematics Form 1 Term 1', subject: 'Mathematics', downloads: 124 },
    { id: 2, title: 'English Form 2 Mid-Term', subject: 'English', downloads: 89 },
    { id: 3, title: 'Biology Form 4 CAT 2', subject: 'Biology', downloads: 156 }
  ]);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-6">Marking Schemes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schemes.map(scheme => (
          <Card key={scheme.id} className="p-6 hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-lg mb-2">{scheme.title}</h3>
            <p className="text-gray-600 mb-4">Subject: {scheme.subject}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">{scheme.downloads} downloads</span>
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                Download
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MarkingScheme;