"use client";

import React, { useState } from "react";

const UploadScreenshot: React.FC = () => {
  const [labels, setLabels] = useState<string[]>([]);
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/predict/", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Failed to fetch predictions");
      }

      const data = await res.json();
      setLabels(data.predictions || []);
    } catch (err) {
      console.error(err);
      alert("Error uploading file. Check console for details.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload a Screenshot</h2>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button onClick={handleUpload} style={{ marginLeft: "10px" }}>
        Upload
      </button>

      {typeof window !== "undefined" && file && (
        <div style={{ marginTop: "20px" }}>
          <h3>Uploaded Screenshot:</h3>
          <img
            src={URL.createObjectURL(file)}
            alt="Uploaded"
            style={{ maxWidth: "400px", border: "1px solid #ccc" }}
          />
        </div>
      )}

      <h3>Predicted UI Components:</h3>
      <ul>
        {labels.map((label, i) => (
          <li key={i}>{label}</li>
        ))}
      </ul>
    </div>
  );
};

export default UploadScreenshot;
