import React from "react";
import "./App.css";

import ResumeUpload from "./pages/ResumeUpload";
import JobDescription from "./pages/JobDescription";
import Matching from "./pages/Matching";
import Dashboard from "./pages/Dashboard";
import CompareResumes from "./pages/CompareResumes";

function App() {
  return (
    <div className="app">

      <h1>AI Resume Analyzer</h1>

      <p>
        Upload your resume and find out how well your skills
        match the job requirements.
      </p>

      <ResumeUpload />

      <hr />

      <JobDescription />

      <hr />

      <Matching />

      <hr />

      <Dashboard />

      <hr />

      <CompareResumes />

    </div>
  );
}

export default App;