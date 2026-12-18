import React, { useState } from "react";

function JobDescription() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const jobData = {
      title: title,
      company: company,
      description: description,
      required_skills: skills
    };

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/jobs/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(jobData)
        }
      );

      if (response.ok) {
        alert("Job Added Successfully!");

        setTitle("");
        setCompany("");
        setDescription("");
        setSkills("");
      } else {
        alert("Job Adding Failed!");
      }

    } catch (error) {
      alert("Backend Connection Failed!");
    }
  };

  return (
    <div className="job-container">

      <h2>Add Job Description</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />

        <br /><br />

        <textarea
          placeholder="Job Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Required Skills (Python, Django, MySQL)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          Add Job
        </button>

      </form>

    </div>
  );
}

export default JobDescription;