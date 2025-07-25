import { FiDownload } from 'react-icons/fi';

const NotesCard = ({ title, subject, topic, downloadUrl }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-medium text-lg">{title}</h3>
        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
          {subject}
        </span>
      </div>
      <p className="text-gray-600 mb-4">{topic}</p>
      <a 
        href={downloadUrl} 
        className="inline-flex items-center text-blue-600 hover:text-blue-800"
        download
      >
        <FiDownload className="mr-2" />
        Download Notes
      </a>
    </div>
  );
};

export default NotesCard;