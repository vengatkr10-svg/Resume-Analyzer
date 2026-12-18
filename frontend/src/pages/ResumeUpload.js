import React, { useState } from "react";

function ResumeUpload() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [file, setFile] = useState(null);
  const [details, setDetails] = useState(null);

  const handleUpload = async () => {
    if (!name || !email || !file) {
      alert("Please fill all fields");
      return;
    }

    const formData = new FormData();

    formData.append("name", name);
    formData.append("email", email);
    formData.append("resume_file", file);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/resumes/",
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        const data = await response.json();

        alert("Resume uploaded successfully!");

        // Resume Parsing API
        const parseResponse = await fetch(
          `http://127.0.0.1:8000/api/resumes/${data.id}/text/`
        );

        const parseData = await parseResponse.json();

        setDetails(parseData.resume_details);

        setName("");
        setEmail("");
        setFile(null);

      } else {
        alert("Resume upload failed!");
      }

    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="upload-container">

      <h2>Upload Your Resume</h2>

      <input
        type="text"
        placeholder="Enter Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Your Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <button onClick={handleUpload}>
        Upload Resume
      </button>

      {details && (
        <div>
          <h2>Resume Analysis Result</h2>

          <p>Name: {details.name}</p>

          <p>Email: {details.email}</p>

          <h3>Skills</h3>
          {details.skills.map((skill, index) => (
            <p key={index}>{skill}</p>
          ))}

          <h3>Education</h3>
          {details.education.map((edu, index) => (
            <p key={index}>{edu}</p>
          ))}
        </div>
      )}

    </div>
  );
}

export default ResumeUpload;