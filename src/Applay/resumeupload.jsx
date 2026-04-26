import { useState } from "react";

const UploadResume = () => {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];

    if (
      selected &&
      (selected.type === "application/pdf" ||
        selected.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
    ) {
      setFile(selected);
    } else {
      alert("Only PDF or DOCX allowed");
    }
  };

  const handleUpload = () => {
    if (!file) return alert("Please select a file");

    console.log("Uploading:", file);

    // later connect backend (Multer / Cloudinary)
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center mb-6">
          Upload Your Resume
        </h2>

        {/* Upload Box */}
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-blue-500">
          <input type="file" className="hidden" onChange={handleFileChange} />
          <p className="text-gray-500">Drag & drop your resume here or click</p>
          <p className="text-sm text-gray-400 mt-2">PDF or DOCX only</p>
        </label>

        {/* File Preview */}
        {file && (
          <div className="mt-4 p-3 bg-gray-100 rounded">
            <p className="text-sm">📄 {file.name}</p>
          </div>
        )}

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Upload Resume
        </button>
      </div>
    </div>
  );
};

export default UploadResume;
