import { useState } from 'react';
import { FaChalkboardTeacher, FaFileAlt, FaKey, FaChartBar, FaDownload, FaCog } from 'react-icons/fa';
import styles from '../../styles/TeacherDashboard.module.css';
import ExamGenerator from '../../components/Teacher/ExamGenerator';
import Navbar from '../../components/Layout/Navbar';

const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <h3>Menu</h3>
        <ul>
          <li 
            className={activeTab === 'dashboard' ? 'active' : ''}
            onClick={() => setActiveTab('dashboard')}
          >
            <FaChalkboardTeacher /> Dashboard
          </li>
          <li 
            className={activeTab === 'exams' ? 'active' : ''}
            onClick={() => setActiveTab('exams')}
          >
            <FaFileAlt /> Exam Generator
          </li>
          <li 
            className={activeTab === 'marking' ? 'active' : ''}
            onClick={() => setActiveTab('marking')}
          >
            <FaKey /> Marking Schemes
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {activeTab === 'dashboard' && <TeacherHome />}
        {activeTab === 'exams' && <ExamGenerator />}
        {activeTab === 'marking' && <MarkingSchemes />}
      </div>
    </div>
  );
};

export default TeacherDashboard;