import React from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

function ResultDisplay({ result }) {
  const { total_footprint, breakdown, per_capita, us_avg, trees_needed, suggestion, catchy_phrase } = result;
  const pieData = {
    labels: Object.keys(breakdown),
    datasets: [
      {
        data: Object.values(breakdown),
        backgroundColor: [
          '#34d399', // food
          '#60a5fa', // energy
          '#fbbf24'  // transportation
        ],
        borderWidth: 1
      }
    ]
  };

  return (
    <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
      <h2 className="text-xl font-bold mb-2 text-green-700">Your Results</h2>
      <div className="mb-2">Total Footprint: <span className="font-bold">{total_footprint} tonnes CO₂/year</span></div>
      <div className="mb-2">Per Capita: <span className="font-bold">{per_capita} t</span> (US avg: {us_avg} t)</div>
      <div className="mb-2">{catchy_phrase}</div>
      <div className="mb-2">Motivational Tip: <span className="italic">{suggestion}</span></div>
      <div className="mb-4">
        <Pie data={pieData} />
      </div>
      <div className="mb-2">
        <span className="font-semibold">Breakdown:</span>
        <ul className="list-disc ml-6">
          <li>Food: {breakdown.food} t</li>
          <li>Energy: {breakdown.energy} t</li>
          <li>Transportation: {breakdown.transportation} t</li>
        </ul>
      </div>
    </div>
  );
}

export default ResultDisplay;
