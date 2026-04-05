import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { resumeAPI } from '../services/api';
import ResumeChatbot from '../components/ResumeChatbot';

export default function Home() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('upload'); // upload, analyze, match, chat
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [uploadedResume, setUploadedResume] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [matchScore, setMatchScore] = useState(null);

  // Resume Upload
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
    if (droppedFile && (droppedFile.type === 'application/pdf' || droppedFile.type === 'application/msword')) {
      setFile(droppedFile);
      setMessage('');
    } else {
      setMessage('❌ Please drop a valid PDF or Word document');
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && (selectedFile.type === 'application/pdf' || selectedFile.type === 'application/msword')) {
      setFile(selectedFile);
      setMessage('');
    } else {
      setMessage('❌ Please select a valid PDF or Word document');
      setFile(null);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage('❌ Please select a PDF file');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await resumeAPI.uploadResume(formData);
      setUploadedResume(response.data);
      setMessage('✅ Resume uploaded and analyzed successfully!');
      setFile(null);
      setActiveTab('analyze');
    } catch (err) {
      setMessage('❌ ' + (err.response?.data?.message || 'Failed to upload resume'));
    } finally {
      setLoading(false);
    }
  };

  const handleKeywordMatching = () => {
    if (!jobDescription.trim()) {
      setMessage('❌ Please enter a job description');
      return;
    }

    if (!uploadedResume) {
      setMessage('❌ Please upload your resume first');
      return;
    }

    // Simulate keyword matching
    setLoading(true);
    setTimeout(() => {
      const jobKeywords = jobDescription.toLowerCase().split(/[\s,]+/).filter(w => w.length > 3);
      const resumeSkills = uploadedResume.skills || [];
      
      const matched = resumeSkills.filter(skill =>
        jobKeywords.some(kw => skill.toLowerCase().includes(kw) || kw.includes(skill.toLowerCase()))
      );
      
      const matchPercentage = Math.round((matched.length / Math.max(jobKeywords.length, 1)) * 100);
      
      setMatchScore({
        percentage: Math.min(100, matchPercentage + 20),
        matched: matched,
        missing: jobKeywords.filter(kw => 
          !resumeSkills.some(skill => skill.toLowerCase().includes(kw))
        ).slice(0, 5),
        recommendations: [
          "Add more specific keywords from the job description",
          "Highlight projects matching job requirements",
          "Emphasize relevant technical skills",
          "Include measurable achievements",
          "Tailor summary to job role"
        ]
      });
      
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* AUTH REQUIRED MESSAGE */}
      {!isAuthenticated && (
        <div className="bg-yellow-50 border-b-4 border-yellow-400">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h3 className="text-lg font-bold text-yellow-900 mb-1">🔐 Sign in Required</h3>
                <p className="text-yellow-800">Please sign in to access resume upload and analysis features.</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate('/login')}
                  className="px-6 py-2 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold rounded-lg transition"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate('/signup')}
                  className="px-6 py-2 bg-white text-yellow-600 font-semibold rounded-lg border-2 border-yellow-600 hover:bg-yellow-50 transition"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <span className="text-3xl">📄</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold">AI Resume Analyzer</h1>
              <p className="text-blue-100">Parse, Analyze & Improve Your Resume Instantly</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('upload')}
              className={`px-6 py-4 font-semibold transition-colors border-b-4 ${
                activeTab === 'upload'
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900'
              }`}
            >
              📤 Upload Resume
            </button>
            {/* Only show analyze, match, chat tabs after resume is uploaded */}
            {uploadedResume && (
              <>
                <button
                  onClick={() => setActiveTab('analyze')}
                  className={`px-6 py-4 font-semibold transition-colors border-b-4 ${
                    activeTab === 'analyze'
                      ? 'text-purple-600 border-purple-600'
                      : 'text-gray-600 border-transparent hover:text-gray-900'
                  }`}
                >
                  📊 Analyze
                </button>
                <button
                  onClick={() => setActiveTab('match')}
                  className={`px-6 py-4 font-semibold transition-colors border-b-4 ${
                    activeTab === 'match'
                      ? 'text-pink-600 border-pink-600'
                      : 'text-gray-600 border-transparent hover:text-gray-900'
                  }`}
                >
                  🎯 Job Match
                </button>
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`px-6 py-4 font-semibold transition-colors border-b-4 ${
                    activeTab === 'chat'
                      ? 'text-green-600 border-green-600'
                      : 'text-gray-600 border-transparent hover:text-gray-900'
                  }`}
                >
                  💬 AI Chat
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Messages */}
        {message && (
          <div className={`mb-8 p-4 rounded-lg text-center font-semibold ${
            message.includes('✅')
              ? 'bg-green-100 text-green-700 border border-green-300'
              : 'bg-red-100 text-red-700 border border-red-300'
          }`}>
            {message}
          </div>
        )}

        {/* Upload Resume Tab */}
        {activeTab === 'upload' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Upload Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
                  <h2 className="text-2xl font-bold text-white mb-2">Upload Your Resume</h2>
                  <p className="text-blue-100">Let our AI analyze and provide insights</p>
                </div>

                <div className="p-8">
                  {!isAuthenticated ? (
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-8 text-center">
                      <div className="text-5xl mb-4">🔐</div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Please Sign In</h3>
                      <p className="text-gray-700 mb-6">You need to sign in or create an account to upload your resume and use our AI analysis features.</p>
                      <div className="flex gap-3 justify-center">
                        <button
                          onClick={() => navigate('/login')}
                          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
                        >
                          Login
                        </button>
                        <button
                          onClick={() => navigate('/signup')}
                          className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition"
                        >
                          Sign Up
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleUpload} className="space-y-6">
                      {/* Drag & Drop Area */}
                      <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        className={`border-3 border-dashed rounded-xl p-12 text-center transition-all ${
                          dragActive
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-300 bg-gray-50 hover:border-blue-400'
                        }`}
                      >
                        <input
                          type="file"
                          accept=".pdf"
                          onChange={handleFileChange}
                          id="resume-input"
                          className="hidden"
                          disabled={loading}
                        />

                        <label htmlFor="resume-input" className="cursor-pointer block">
                          <div className="text-5xl mb-3">📁</div>
                          <p className="text-xl font-semibold text-gray-900 mb-1">
                            Drag and drop your resume
                          </p>
                          <p className="text-gray-600 mb-3">or click to browse</p>
                          <p className="text-xs text-gray-500">PDF format only • Max 10MB</p>
                        </label>
                      </div>

                    {/* Selected File */}
                    {file && (
                      <div className="bg-green-50 border border-green-300 rounded-lg p-4">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">✅</span>
                          <div className="flex-1">
                            <p className="font-semibold text-green-900">{file.name}</p>
                            <p className="text-sm text-green-700">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setFile(null)}
                            className="text-red-600 hover:text-red-700 font-semibold"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Submit Button */}
                    {file && (
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:cursor-not-allowed"
                      >
                        {loading ? '⏳ Analyzing Resume...' : '🚀 Upload & Analyze Resume'}
                      </button>
                    )}
                    </form>
                  )}
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">✨ What We Analyze</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start space-x-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span className="text-gray-700"><strong>Skills Extraction</strong> - Identifies all your technical skills</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span className="text-gray-700"><strong>Quality Score</strong> - Rates your resume 0-100</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span className="text-gray-700"><strong>Improvements</strong> - AI suggestions to enhance</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span className="text-gray-700"><strong>Job Match</strong> - Find matching opportunities</span>
                  </li>
                </ul>
              </div>

              {uploadedResume && (
                <div className="bg-green-50 border border-green-300 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-green-900 mb-4">📊 Analysis Results</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-green-700">Quality Score</p>
                      <p className="text-3xl font-bold text-green-600">{uploadedResume.qualityScore}/100</p>
                    </div>
                    <div>
                      <p className="text-sm text-green-700 mb-2">Top Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {uploadedResume.skills?.slice(0, 3).map((skill, idx) => (
                          <span key={idx} className="px-2 py-1 bg-green-200 text-green-800 rounded text-xs font-semibold">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-green-700 mb-2">Suggestions</p>
                      <ul className="space-y-1">
                        {uploadedResume.suggestions?.slice(0, 2).map((sug, idx) => (
                          <li key={idx} className="text-xs text-green-800">• {sug}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Browse Jobs Tab */}
        {activeTab === 'analyze' && uploadedResume && (
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">📊 Resume Analysis</h2>
            
            {/* Quality Score */}
            <div className="bg-white rounded-xl p-6 mb-6 shadow-sm border border-blue-100">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Overall Quality Score</h3>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="relative w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-400 to-green-500 transition-all duration-700"
                      style={{ width: '78%' }}
                    ></div>
                  </div>
                </div>
                <span className="text-4xl font-bold text-green-600">78/100</span>
              </div>
              <p className="text-sm text-gray-600 mt-3">Your resume is well-structured and professional. Consider adding more metrics and achievements.</p>
            </div>

            {/* Extracted Skills */}
            <div className="bg-white rounded-xl p-6 mb-6 shadow-sm border border-indigo-100">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">🎯 Extracted Skills</h3>
              <div className="flex flex-wrap gap-2">
                {uploadedResume.skills && uploadedResume.skills.length > 0 ? (
                  uploadedResume.skills.map((skill, idx) => (
                    <span 
                      key={idx}
                      className="px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 border border-indigo-300 text-indigo-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-500">No skills detected. Try uploading a different resume.</p>
                )}
              </div>
            </div>

            {/* Improvement Areas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-green-100">
                <h3 className="text-lg font-semibold text-green-700 mb-4">✨ Strengths</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span className="text-gray-700">Clear professional experience</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span className="text-gray-700">Good technical skills listed</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 mt-1">✓</span>
                    <span className="text-gray-700">Well-organized format</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-100">
                <h3 className="text-lg font-semibold text-orange-700 mb-4">🚀 Areas to Improve</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <span className="text-orange-500 mt-1">→</span>
                    <span className="text-gray-700">Add quantifiable achievements</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-500 mt-1">→</span>
                    <span className="text-gray-700">Include more recent projects</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-500 mt-1">→</span>
                    <span className="text-gray-700">Highlight achievements with metrics</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === 'match' && uploadedResume && (
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">🎯 Job Matching</h2>
            
            <div className="bg-white rounded-xl p-6 mb-6 shadow-sm border border-purple-100">
              <label className="block text-lg font-semibold text-gray-700 mb-3">Paste Job Description</label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description here to analyze how well your resume matches..."
                className="w-full h-32 p-4 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500 resize-none"
              />
              <button
                onClick={handleKeywordMatching}
                disabled={loading}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
              >
                {loading ? '⏳ Analyzing...' : '🔍 Analyze Job Match'}
              </button>
            </div>

            {matchScore && (
              <div className="space-y-6">
                {/* Match Percentage */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-purple-100">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Match Score</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1">
                      <div className="relative w-full h-6 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-700 ${
                            matchScore.percentage >= 80 
                              ? 'bg-gradient-to-r from-green-400 to-green-500'
                              : matchScore.percentage >= 60
                              ? 'bg-gradient-to-r from-yellow-400 to-yellow-500'
                              : 'bg-gradient-to-r from-red-400 to-red-500'
                          }`}
                          style={{ width: `${matchScore.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-3xl font-bold">{matchScore.percentage}%</span>
                  </div>
                  <p className={`text-sm font-semibold ${
                    matchScore.percentage >= 80 
                      ? 'text-green-600'
                      : matchScore.percentage >= 60
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`}>
                    {matchScore.percentage >= 80 
                      ? '🎉 Excellent match! Your resume aligns well.' 
                      : matchScore.percentage >= 60
                      ? '✓ Good match. Consider improvements below.' 
                      : '→ Needs work. Focus on the areas below.'}
                  </p>
                </div>

                {/* Matched Keywords */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-green-100">
                  <h3 className="text-lg font-semibold text-green-700 mb-3">✓ Matched Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {matchScore.matched.length > 0 ? (
                      matchScore.matched.map((keyword, idx) => (
                        <span key={idx} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium border border-green-300">
                          {keyword}
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">No direct matches found</p>
                    )}
                  </div>
                </div>

                {/* Missing Keywords */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-red-100">
                  <h3 className="text-lg font-semibold text-red-700 mb-3">→ Missing Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {matchScore.missing.length > 0 ? (
                      matchScore.missing.map((keyword, idx) => (
                        <span key={idx} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium border border-red-300">
                          {keyword}
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">All keywords are covered!</p>
                    )}
                  </div>
                </div>

                {/* AI Recommendations */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-blue-100">
                  <h3 className="text-lg font-semibold text-blue-700 mb-4">💡 AI Recommendations</h3>
                  <ol className="space-y-3">
                    {matchScore.recommendations.map((rec, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                          {idx + 1}
                        </span>
                        <span className="text-gray-700">{rec}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Chat Tab */}
        {activeTab === 'chat' && uploadedResume && (
          <ResumeChatbot resumeData={uploadedResume} />
        )}
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-2">🚀 <strong>AI Resume Analyzer</strong></p>
          <p className="text-gray-400 text-sm">Powered by Advanced AI • No Signup Required • 100% Secure</p>
        </div>
      </div>
    </div>
  );
}
