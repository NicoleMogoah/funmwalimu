import { Bar } from 'react-chartjs-2';

const ProgressChart = ({ scores }) => {
  const data = {
    labels: scores.map(item => item.subject),
    datasets: [{
      label: 'Test Scores',
      data: scores.map(item => item.score),
      backgroundColor: '#9b59b6'
    }]
  };

  return (
    <div className="progress-chart">
      <Bar data={data} />
    </div>
  );
};

export default ProgressChart;