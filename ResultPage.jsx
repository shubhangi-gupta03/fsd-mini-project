import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ResultPage.css";

const ResultPage = () => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const res = await axios.get("http://localhost:5000/results");
      setResults(res.data);
    } catch (error) {
      console.error("Error fetching results:", error);
    }
  };

  return (
    <div className="result-container">
      <h1 className="result-title">Uploaded Results</h1>
      <table className="result-table">
        <thead>
          <tr>
            <th>Filename</th>
            <th>Result</th>
            <th>Accuracy (%)</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {results.length === 0 ? (
            <tr><td colSpan="4">No results found</td></tr>
          ) : (
            results.map((res, idx) => (
              <tr key={idx}>
                <td>{res.filename}</td>
                <td style={{ color: res.result === "Real" ? "lime" : "red" }}>{res.result}</td>
                <td>{res.accuracy}</td>
                <td>{new Date(res.date).toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ResultPage;
