import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const STORAGE_KEY = "uploadedImage";
  const [image, setImage] = useState(null);

  // Load saved image from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setImage(saved);
  }, []);

  // Handle file selection
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
      localStorage.setItem(STORAGE_KEY, reader.result); // saving
    };
    reader.readAsDataURL(file);
  };

  // Remove image
  const removeImage = () => {
    setImage(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="container">
      <h2>Simple Image Upload & Preview</h2>

      <div className="preview-box">
        {image ? (
          <img src={image} alt="preview" className="preview-img" />
        ) : (
          <p>No Image Selected</p>
        )}
      </div>

      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="file-input"
      />

      {image && (
        <button className="remove-btn" onClick={removeImage}>
          Remove Image
        </button>
      )}
    </div>
  );
}

export default App;
