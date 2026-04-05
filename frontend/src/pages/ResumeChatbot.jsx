import { useState } from 'react';
import { resumeAPI } from '../services/api';

export default function ResumeChatbot() {
  const [resumeText, setResumeText] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSuggestions([]);

    if (!resumeText.trim()) {
      setError('Please paste or type your resume text first.');
      return;
    }

    setLoading(true);
    try {
      const response = await resumeAPI.getImprovementSuggestions(resumeText);
      if (response.data?.suggestions) {
        setSuggestions(response.data.suggestions);
        setSuccess('AI suggestions generated successfully!');
      } else {
        setError('Unexpected AI response format.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch AI suggestions');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-8">
            <h1 className="text-3xl font-bold text-white">AI Resume Chatbot</h1>
            <p className="text-primary-100 mt-2">Get instant, actionable resume improvement guidance.</p>
          </div>

          <div className="p-6 space-y-6">
            {error && <div className="text-red-600 bg-red-50 p-4 rounded-lg">{error}</div>}
            {success && <div className="text-green-600 bg-green-50 p-4 rounded-lg">{success}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-sm font-semibold text-gray-700">Paste resume text here (or type job-specific focus).</label>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                rows={10}
                className="w-full border border-gray-300 rounded-lg p-3 focus:border-primary-500 focus:ring-primary-200"
                placeholder="e.g., Professional Summary..., Experience..., Education..."
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : '📈 Get Improvement Suggestions'}
              </button>
            </form>

            <div className="border-t border-gray-200 pt-4">
              <h2 className="text-xl font-bold text-gray-900 mb-3">AI Suggestions</h2>
              {suggestions.length === 0 ? (
                <p className="text-gray-600">No suggestions yet. Submit your resume text.</p>
              ) : (
                <ul className="space-y-2">
                  {suggestions.map((item, idx) => (
                    <li key={idx} className="bg-primary-50 border border-primary-100 rounded-lg p-3">
                      <span className="font-semibold">{idx + 1}.</span> {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
