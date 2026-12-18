import React, { useState, useEffect } from "react";

function Matching() {
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [resumeId, setResumeId] = useState("");
  const [jobId, setJobId] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/resumes/")
      .then(response => response.json())
      .then(data => {
        console.log("Resume Data:", data);
        setResumes(data);
      })
      .catch(error => console.log("Resume Error:", error));

    fetch("http://127.0.0.1:8000/api/jobs/")
      .then(response => response.json())
      .then(data => {
        console.log("Job Data:", data);
        setJobs(data);
      })
      .catch(error => console.log("Job Error:", error));
  }, []);

  const handleMatch = async () => {
    if (!resumeId || !jobId) {
      alert("Please select Resume and Job");
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/matching/${resumeId}/${jobId}/`
      );

      const data = await response.json();

      if (response.ok) {
        setResult(data);
      } else {
        alert("Matching failed!");
      }
    } catch (error) {
      console.log(error);
      alert("Backend connection failed!");
    }
  };

  return (
    <div className="matching-container">
      <h2>AI Job Matching</h2>

      <h3>Select Resume</h3>

      <select
        value={resumeId}
        onChange={(e) => setResumeId(e.target.value)}
      >
        <option value="">Select Resume</option>

        {resumes.map(resume => (
          <option key={resume.id} value={resume.id}>
            {resume.name}
          </option>
        ))}
      </select>

      <h3>Select Job</h3>

      <select
        value={jobId}
        onChange={(e) => setJobId(e.target.value)}
      >
        <option value="">Select Job</option>

        {jobs.map(job => (
          <option key={job.id} value={job.id}>
            {job.title} - {job.company}
          </option>
        ))}
      </select>

      <br /><br />

      <button onClick={handleMatch}>
        Find Match
      </button>

      {result && (
        <div className="result-container">
          <h2>Matching Result</h2>

          <p>Candidate: {result.candidate}</p>
          <p>Job: {result.job}</p>

          <h2>Match Score: {result.match_score}%</h2>

          <h3>Matching Skills</h3>
          {result.matching_skills.map((skill, index) => (
            <p key={index}>✅ {skill}</p>
          ))}

          <h3>Missing Skills</h3>
          {result.missing_skills.map((skill, index) => (
            <p key={index}>❌ {skill}</p>
          ))}

          <h3>{result.explanation}</h3>
        </div>
      )}
    </div>
  );
}

export default Matching;