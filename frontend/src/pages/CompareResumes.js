import React, { useState, useEffect } from "react";

function CompareResumes() {
  const [jobs, setJobs] = useState([]);
  const [jobId, setJobId] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/jobs/")
      .then(response => response.json())
      .then(data => {
        setJobs(data);
      })
      .catch(error => {
        console.log("Job Error:", error);
      });
  }, []);

  const handleCompare = async () => {
    if (!jobId) {
      alert("Please select a job");
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/matching/compare/${jobId}/`
      );

      const data = await response.json();

      if (response.ok) {
        setResults(data);
      } else {
        alert("Comparison failed!");
      }
    } catch (error) {
      console.log(error);
      alert("Backend connection failed!");
    }
  };

  return (
    <div className="compare-container">

      <h2>Multiple Resume Comparison</h2>

      <h3>Select Job</h3>

      <select
        value={jobId}
        onChange={e => setJobId(e.target.value)}
      >
        <option value="">Select Job</option>

        {jobs.map(job => (
          <option key={job.id} value={job.id}>
            {job.title} - {job.company}
          </option>
        ))}
      </select>

      <br /><br />

      <button onClick={handleCompare}>
        Compare Resumes
      </button>

      {results.length > 0 && (
        <div>
          <h2>Comparison Results</h2>

          <table border="1" cellPadding="10">

            <thead>
              <tr>
                <th>Rank</th>
                <th>Candidate</th>
                <th>Email</th>
                <th>Match Score</th>
                <th>Matching Skills</th>
                <th>Missing Skills</th>
                <th>Explanation</th>
              </tr>
            </thead>

            <tbody>
              {results.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.candidate_name}</td>
                  <td>{item.email}</td>
                  <td>{item.match_score}%</td>
                  <td>{item.matching_skills.join(", ")}</td>
                  <td>{item.missing_skills.join(", ")}</td>
                  <td>{item.explanation}</td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

      {results.length === 0 && (
        <p>No Comparison Results Yet</p>
      )}

    </div>
  );
}

export default CompareResumes;