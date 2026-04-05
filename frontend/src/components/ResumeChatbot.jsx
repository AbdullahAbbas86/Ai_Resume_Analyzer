import { useState } from 'react';
import { resumeAPI } from '../services/api';

export default function ResumeChatbot({ resumeData }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "👋 Hi! I'm your AI Resume Assistant. Upload a resume and I'll help you improve it with real-time suggestions. What would you like to know?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);

  const commonQuestions = [
    "How can I improve my resume?",
    "What skills should I add?",
    "How does my resume match job description?",
    "What are my top strengths?"
  ];

  const handleSendMessage = async (text = inputValue) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: messages.length + 1,
      text: text,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setLoading(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponses = {
        'improve': "📈 Here's how to enhance your resume:\n\n1️⃣ Add more quantifiable achievements\n2️⃣ Include specific metrics and results\n3️⃣ Use action verbs at start of bullet points\n4️⃣ Highlight relevant projects\n5️⃣ Add certifications and awards\n6️⃣ Tailor content to job descriptions",
        
        'skills': `🎯 Based on your resume, here are recommended skills to add:\n\n✓ Advanced JavaScript/TypeScript\n✓ React/Vue.js\n✓ Node.js\n✓ AWS/Cloud Services\n✓ Docker & Kubernetes\n✓ CI/CD Pipelines\n✓ System Design\n✓ Agile/Scrum`,
        
        'match': "🔍 Resume-Job Matching Analysis:\n\n✅ Matching Keywords: ${matchingSkills}\n⚠️ Missing: ${missingSkills}\n\n📊 Overall Match Score: 85%\n\nRecommendation: Add more cloud technologies and expand leadership experience.",
        
        'strengths': "⭐ Your Top Strengths:\n\n1. Strong technical foundation\n2. Clear project experience\n3. Well-organized structure\n4. Good use of metrics\n5. Relevant certifications\n6. Professional presentation",
        
        'format': "📝 Format & Structure Tips:\n\n✅ Header: Name, contact info, professional links\n✅ Professional Summary (3-4 lines)\n✅ Technical Skills (organized by category)\n✅ Experience (reverse chronological)\n✅ Education & Certifications\n✅ Optional: Achievements, Awards\n\nKeep it to 1-2 pages max!",
        
        'default': `🤖 AI Resume Assistant Response:\n\n${generateContextualResponse(text, resumeData)}`
      };

      let response = "I'm here to help you optimize your resume! You can ask me about:\n\n• How to improve your resume\n• What skills to add\n• How well it matches job descriptions\n• Your strongest points\n• Formatting tips\n\nWhat would you like to know?";

      // Determine response based on input
      for (const [keyword, reply] of Object.entries(botResponses)) {
        if (text.toLowerCase().includes(keyword)) {
          response = reply;
          break;
        }
      }

      const botMsg = {
        id: messages.length + 2,
        text: response,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
      setLoading(false);
    }, 800);
  };

  const generateContextualResponse = (userInput, resumeData) => {
    if (resumeData) {
      return `Based on your resume analysis, here's personalized feedback:\n\n💡 Your resume shows strong potential with a quality score of ${resumeData.qualityScore}/100.\n\nTop Skills: ${resumeData.skills?.slice(0, 3).join(', ')}\n\nNext Steps:\n1. Expand project descriptions\n2. Add more technical depth\n3. Include metrics (completed X, improved Y by Z%)\n4. Link to portfolio or GitHub`;
    }
    return "Upload your resume first to get personalized AI suggestions!";
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-blue-50 to-white">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg whitespace-pre-wrap ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-gray-200 text-gray-900 rounded-bl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-200 text-gray-900 px-4 py-3 rounded-lg rounded-bl-none">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-900 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-900 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-900 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Questions */}
      {messages.length === 1 && (
        <div className="px-6 py-4 space-y-2 border-t border-gray-200">
          <p className="text-xs text-gray-600 font-semibold uppercase">Quick Questions:</p>
          <div className="grid grid-cols-1 gap-2">
            {commonQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="text-left px-3 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg text-sm font-medium transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me anything about your resume..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={loading}
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={loading || !inputValue.trim()}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors"
          >
            {loading ? '⏳' : '📤'}
          </button>
        </div>
      </div>
    </div>
  );
}
