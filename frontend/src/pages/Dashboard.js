import React, { useState, useEffect } from "react";

function Dashboard() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/matching/dashboard/")
      .then(response => response.json())
      .then(data => {
        setResults(data);
      })
      .catch(error => {
        console.log("Dashboard Error:", error);
      });
  }, []);

  const totalCandidates = new Set(
    results.map(item => item.email)
  ).size;

  const totalJobs = new Set(
    results.map(item => item.job_title)
  ).size;

  const averageScore = results.length > 0
    ? (
        results.reduce(
          (total, item) => total + item.match_score,
          0
        ) / results.length
      ).toFixed(1)
    : 0;

  return (
    <div className="dashboard-container">

      <h2>Recruitment Dashboard</h2>

      <div className="summary-cards">

        <div className="summary-card">
          <h3>Total Candidates</h3>
          <h1>{totalCandidates}</h1>
        </div>

        <div className="summary-card">
          <h3>Total Jobs</h3>
          <h1>{totalJobs}</h1>
        </div>

        <div className="summary-card">
          <h3>Average Match Score</h3>
          <h1>{averageScore}%</h1>
        </div>

      </div>

      <h2>Matching Results</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Candidate</th>
            <th>Email</th>
            <th>Job Title</th>
            <th>Company</th>
            <th>Match Score</th>
            <th>Matching Skills</th>
            <th>Missing Skills</th>
          </tr>
        </thead>

        <tbody>
          {results.map((item, index) => (
            <tr key={index}>
              <td>{item.candidate_name}</td>
              <td>{item.email}</td>
              <td>{item.job_title}</td>
              <td>{item.company}</td>

              <td>
                <span
                  className={
                    item.match_score >= 75
                      ? "score-high"
                      : item.match_score >= 50
                      ? "score-medium"
                      : "score-low"
                  }
                >
                  {item.match_score}%
                </span>
              </td>

              <td>{item.matching_skills}</td>
              <td>{item.missing_skills}</td>
            </tr>
          ))}
        </tbody>

      </table>

      {results.length === 0 && (
        <p>No Matching Results Found</p>
      )}

    </div>
  );
}

export default Dashboard;