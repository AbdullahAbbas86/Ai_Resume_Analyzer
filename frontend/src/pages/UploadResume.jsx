import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { resumeAPI } from '../services/api';

export default function UploadResume() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setError('');
    } else {
      setError('Please select a valid PDF file');
      setFile(null);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile);
      setError('');
    } else {
      setError('Please drop a valid PDF file');
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('resume', file);

    try {
      await resumeAPI.uploadResume(formData);
      setSuccess('Resume uploaded successfully! Redirecting...');
      setTimeout(() => navigate('/jobseeker/dashboard'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload resume');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg-professional overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-8 sm:px-8">
            <h1 className="text-3xl font-bold text-white mb-2">Upload Your Resume</h1>
            <p className="text-primary-100">Help us analyze your qualifications and find matching opportunities</p>
          </div>

          {/* Content */}
          <div className="px-6 py-8 sm:px-8">
            {error && (
              <div className="error-message mb-6">
                <div className="flex items-start space-x-3">
                  <span className="text-lg">⚠️</span>
                  <div>
                    <p className="font-semibold">Upload Error</p>
                    <p className="text-sm mt-1">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {success && (
              <div className="success-message mb-6">
                <div className="flex items-start space-x-3">
                  <span className="text-lg">✅</span>
                  <div>
                    <p className="font-semibold">Success!</p>
                    <p className="text-sm mt-1">{success}</p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleUpload} className="space-y-6">
              {/* Drag and Drop Area */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-all duration-200 ${
                  dragActive
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-300 bg-gray-50 hover:border-primary-400 hover:bg-primary-50/50'
                }`}
              >
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  id="resume-input"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={loading}
                />
                
                <label htmlFor="resume-input" className="cursor-pointer block">
                  <div className="flex justify-center mb-4">
                    <div className="text-5xl">📄</div>
                  </div>
                  <p className="text-lg font-semibold text-gray-900 mb-1">
                    Drag and drop your resume here
                  </p>
                  <p className="text-sm text-gray-600 mb-4">
                    or click to browse your computer
                  </p>
                  <p className="text-xs text-gray-500">
                    Supported format: PDF (Max 10MB)
                  </p>
                </label>
              </div>

              {/* Selected File Info */}
              {file && (
                <div className="bg-success-50 border border-success-200 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">✓</span>
                    <div className="flex-1">
                      <p className="font-semibold text-success-900">{file.name}</p>
                      <p className="text-sm text-success-700">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFile(null)}
                      className="text-danger-600 hover:text-danger-700 font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}

              {/* Upload Button */}
              <button
                type="submit"
                disabled={loading || !file}
                className="w-full py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center space-x-2">
                    <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>Uploading Resume...</span>
                  </span>
                ) : (
                  '⬆️ Upload Resume'
                )}
              </button>
            </form>

            {/* Info Section */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">What happens next?</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary-100 rounded-full text-primary-600 font-semibold text-sm">
                    1
                  </span>
                  <p className="text-gray-700">
                    <span className="font-medium">AI Analysis:</span> Your resume will be analyzed to extract skills, education, and experience
                  </p>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary-100 rounded-full text-primary-600 font-semibold text-sm">
                    2
                  </span>
                  <p className="text-gray-700">
                    <span className="font-medium">Job Matching:</span> We'll match you with relevant job opportunities
                  </p>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary-100 rounded-full text-primary-600 font-semibold text-sm">
                    3
                  </span>
                  <p className="text-gray-700">
                    <span className="font-medium">AI Interviews:</span> Participate in AI-powered interviews for matched positions
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
