import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UploadList from "../../components/UploadList";
import { uploadCsvFiles, listFiles } from "../../api/fleet";

const UploadsPage = () => {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");
  const [uploadProgress, setUploadProgress] = useState("");

  useEffect(() => {
    loadFiles();
  }, []);

  const loadFiles = async () => {
    try {
      const response = await listFiles();
      if (response.success && response.files) {
        setFiles(response.files);
      }
    } catch (error) {
      console.error("Error loading files:", error);
    }
  };

  const handleFileUpload = async (e) => {
    const selectedFiles = Array.from(e.target.files);

    if (selectedFiles.length === 0) return;

    setUploading(true);
    setUploadStatus("");
    setUploadProgress(`Uploading ${selectedFiles.length} file(s)...`);

    try {
      // Upload files to the backend API
      const response = await uploadCsvFiles(selectedFiles, {
        calculateEfficiency: true,
      });

      if (response.success) {
        const uploadedCount = response.uploaded || 0;
        const fileDetails = response.files || [];

        setUploadStatus(
          `Successfully uploaded ${uploadedCount} file(s) with efficiency analysis completed.`
        );

        // Log detailed results
        fileDetails.forEach((fileInfo) => {
          console.log(
            `✓ ${fileInfo.filename || fileInfo.plate}: ${
              fileInfo.trips_count
            } trips, Efficiency Score: ${
              fileInfo.efficiency?.overall_efficiency_score?.toFixed(2) || "N/A"
            }`
          );
        });

        // Reload the file list
        await loadFiles();

        // Auto-redirect to dashboard after 2 seconds
        setTimeout(() => {
          navigate("/dashboard");
        }, 2000);
      } else {
        setUploadStatus(
          response.message || "Upload completed with some issues."
        );
      }
    } catch (error) {
      console.error("Upload error:", error);
      setUploadStatus(
        error.message || "Error uploading files. Please try again."
      );
    } finally {
      setUploading(false);
      setUploadProgress("");
      // Reset file input
      e.target.value = "";
    }
  };

  const handleDelete = () => {
    loadFiles();
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
              Upload Fleet Data
            </h1>
            <p className="text-slate-600 mt-1">
              Upload CSV files to analyze route efficiency
            </p>
          </div>
          <button
            onClick={() => navigate("/dashboard")}
            className="hidden md:flex items-center gap-2 px-6 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-xl font-medium hover:bg-blue-50 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            View Dashboard
          </button>
        </div>

        {/* Upload Card */}
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-slate-200">
          <label
            htmlFor="file-upload"
            className={`relative block border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-200 ${
              uploading
                ? "border-blue-300 bg-blue-50/50"
                : "border-slate-300 hover:border-blue-500 hover:bg-blue-50/30"
            }`}
          >
            <div className="flex flex-col items-center gap-4">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 ${
                  uploading
                    ? "bg-blue-100 animate-pulse"
                    : "bg-blue-100 group-hover:bg-blue-200"
                }`}
              >
                {uploading ? (
                  <svg
                    className="w-8 h-8 text-blue-600 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-8 h-8 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                )}
              </div>

              <div>
                <p className="text-xl font-semibold text-slate-700 mb-1">
                  {uploading ? "Uploading..." : "Drop CSV files here"}
                </p>
                <p className="text-sm text-slate-500">
                  {uploading
                    ? "Processing and analyzing efficiency..."
                    : "or click to browse your files"}
                </p>
              </div>

              {!uploading && (
                <span className="mt-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 inline-block">
                  Choose Files
                </span>
              )}
            </div>
          </label>

          <input
            id="file-upload"
            type="file"
            accept=".csv"
            multiple
            onChange={handleFileUpload}
            disabled={uploading}
            className="hidden"
          />

          {/* Progress Message */}
          {uploadProgress && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-center gap-3">
              <div className="flex-shrink-0">
                <svg
                  className="w-5 h-5 text-blue-600 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-blue-900">
                {uploadProgress}
              </p>
            </div>
          )}

          {/* Status Message */}
          {uploadStatus && (
            <div
              className={`mt-6 p-4 rounded-xl border flex items-start gap-3 ${
                uploadStatus.includes("Error")
                  ? "bg-red-50 border-red-200"
                  : "bg-green-50 border-green-200"
              }`}
            >
              <div className="flex-shrink-0 mt-0.5">
                {uploadStatus.includes("Error") ? (
                  <svg
                    className="w-5 h-5 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                )}
              </div>
              <p
                className={`text-sm font-medium ${
                  uploadStatus.includes("Error")
                    ? "text-red-900"
                    : "text-green-900"
                }`}
              >
                {uploadStatus}
              </p>
            </div>
          )}
        </div>

        {/* Mobile Dashboard Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="md:hidden w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          View Dashboard
        </button>

        {/* Upload List */}
        <UploadList files={files} onDelete={handleDelete} />
      </div>
    </main>
  );
};

export default UploadsPage;
