import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./AnalysisPage.css";

const COLORS = ["#00FF00", "#FF0000"]; // Green = Real, Red = Fake

const AnalysisPage = () => {
  const [data, setData] = useState(null);
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res1 = await axios.get("http://localhost:5000/analysis");
        const res2 = await axios.get("http://localhost:5000/results");

        setData(res1.data);
        setRecords(res2.data);
      } catch (err) {
        setError("Failed to fetch analysis data");
      }
    };
    fetchAnalysis();
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p className="loading">Loading analysis...</p>;

  const pieData = [
    { name: "Real", value: data.realCount },
    { name: "Fake", value: data.fakeCount },
  ];

  const barData = records.map((r, index) => ({
    name: r.filename || `File ${index + 1}`,
    accuracy: parseFloat(r.accuracy) || 0,
  }));

  return (
    <div className="analysis-container">
      <h1>Analysis Overview</h1>
      <div className="analysis-card">
        <p>Total Files Analyzed: <strong>{data.total}</strong></p>
        <p>Real Files: <strong style={{ color: "lime" }}>{data.realCount}</strong></p>
        <p>Fake Files: <strong style={{ color: "red" }}>{data.fakeCount}</strong></p>
        <p>Average Accuracy: <strong>{data.avgAccuracy}%</strong></p>
      </div>

      {/* Pie Chart */}
      <div className="chart-container">
        <h2>Real vs Fake Distribution</h2>
        <ResponsiveContainer width="80%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              dataKey="value"
              label={({ name, value }) => `${name}: ${value}`}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="chart-container">
        <h2>Accuracy per File</h2>
        <ResponsiveContainer width="90%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="name" stroke="#00ff99" />
            <YAxis stroke="#00ff99" />
            <Tooltip />
            <Legend />
            <Bar dataKey="accuracy" fill="#00ff99" name="Accuracy (%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalysisPage;
