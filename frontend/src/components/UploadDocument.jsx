import { useState } from "react";
import API from "../services/api";

export default function UploadDocument({
  onUploadSuccess
}) {

  const [file, setFile] = useState(null);

  const [message, setMessage] = useState("");

  const handleUpload = async () => {

    console.log("Upload button clicked");

    if (!file) {
      alert("Please select a file first");
      return;
    }

    console.log(
      "Selected File:",
      file.name
    );

    const formData = new FormData();

    formData.append(
      "file",
      file
    );

    try {

      const response = await API.post(
        "/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      console.log(
        "Success:",
        response.data
      );

      setMessage(
        response.data.message
      );

      // Refresh documents list
      if (onUploadSuccess) {
        onUploadSuccess();
      }

      // Clear selected file
      setFile(null);

    } catch (error) {

      console.error(
        "Upload Error:",
        error
      );

      setMessage(
        "Upload failed"
      );
    }
  };

  return (

    <div className="bg-[#0E1A3D] p-5 rounded-2xl">

      <h3 className="font-bold mb-3">
        📤 Upload Medical Document
      </h3>

      <input
        type="file"
        accept=".docx,.txt,.pdf"
        onChange={(e) => {

          const selectedFile =
            e.target.files[0];

          if (selectedFile) {

            console.log(
              "Selected File:",
              selectedFile.name
            );

            setFile(
              selectedFile
            );
          }
        }}
        className="mb-3 w-full text-sm"
      />

      {file && (
        <div className="text-green-400 text-sm mb-3">
          Selected: {file.name}
        </div>
      )}

      <button
        onClick={handleUpload}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl hover:opacity-90"
      >
        Upload
      </button>

      {message && (
        <div className="mt-3 text-green-400">
          {message}
        </div>
      )}

    </div>

  );
}