import { useState } from "react";
import api from "../services/api";

export default function UploadCSV() {
  const [file, setFile] = useState(null);

  const uploadFile = async () => {
    if (!file) {
      alert("Please select a CSV file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      await api.post("/upload", formData);
      alert("CSV uploaded and tasks distributed successfully");
    } catch (err) {
      alert("Upload failed");
    }
  };

  return (
    <div>
      <h3>Upload CSV</h3>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      <button onClick={uploadFile}>Upload</button>
    </div>
  );
}
