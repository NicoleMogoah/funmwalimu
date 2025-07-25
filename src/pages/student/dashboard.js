import { useState } from 'react';
import { FaBook, FaFileDownload, FaChartLine } from 'react-icons/fa';
import ProgressChart from '../../../components/ProgressChart';
import styles from '../../styles/Student/Dashboard.module.css';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('notes');

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <h3>Menu</h3>
        <ul>
          <li 
            className={activeTab === 'notes' ? 'active' : ''}
            onClick={() => setActiveTab('notes')}
          >
            <FaBook /> Notes
          </li>
          <li 
            className={activeTab === 'exams' ? 'active' : ''}
            onClick={() => setActiveTab('exams')}
          >
            <FaFileDownload /> Exams
          </li>
          <li 
            className={activeTab === 'progress' ? 'active' : ''}
            onClick={() => setActiveTab('progress')}
          >
            <FaChartLine /> Progress
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {activeTab === 'notes' && <NotesList />}
        {activeTab === 'exams' && <ExamsList />}
        {activeTab === 'progress' && <ProgressChart />}
      </div>
    </div>
  );
};

export default StudentDashboard;