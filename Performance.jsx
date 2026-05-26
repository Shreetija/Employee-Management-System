import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Performance.css'

function PerformanceReport({ ratings }) {
  const chartData = ratings.map((rating, index) => ({
    displayIndex: `Period ${index + 1}`,
    value: rating
  }));

  const avg = (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(2);
  const best = Math.max(...ratings).toFixed(1);
  const latest = ratings[ratings.length - 1].toFixed(1);

  return (
    <div className="performance-wrapper">
      <div className="performance-header">
        <span className="performance-title">Performance Ratings</span>
        <span className="performance-tag">{ratings.length} periods</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="displayIndex" />
            <YAxis domain={[0, 5]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="value" stroke="#7c6aff" name="Rating" strokeWidth={2} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="rating-summary">
        <div className="rating-pill">Avg <span>{avg}</span></div>
        <div className="rating-pill">Best <span>{best}</span></div>
        <div className="rating-pill">Latest <span>{latest}</span></div>
      </div>
    </div>
  )
}

export default PerformanceReport;
