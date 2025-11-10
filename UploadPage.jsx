import React, { useState } from "react";
import "./UploadPage.css";

const UploadPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setMessage("");
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage("⚠️ Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch("http://localhost:5000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ File uploaded successfully!");
        console.log("Uploaded file:", data);
      } else {
        setMessage("❌ Upload failed. Try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("❌ Server error. Try again.");
    }
  };

  return (
    <div className="upload-container">
      <h1 className="title">Deepfake Detector</h1>
      <p className="subtitle">Upload a Video or Image</p>

      <div className="upload-box">
        <input type="file" onChange={handleFileChange} />
        <button onClick={handleUpload}>Upload</button>
      </div>

      <p className="message">{message}</p>
    </div>
  );
};

export default UploadPage;
