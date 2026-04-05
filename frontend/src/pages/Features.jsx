export default function Features() {
  const features = [
    {
      title: "AI Resume Analysis",
      description: "Get a comprehensive quality score and detailed feedback on your resume's structure, content, and presentation.",
     
      benefits: [
        "Quality score from 0-100",
        "Skill extraction",
        "Strengths identification",
        "Actionable improvement suggestions"
      ]
    },
    {
      title: "Job Matching Engine",
      description: "Compare your resume against job descriptions and discover exactly what skills employers are looking for.",
    
      benefits: [
        "Match percentage scoring",
        "Keyword analysis",
        "Matched skills highlighting",
        "Missing keywords identification"
      ]
    },
    {
      title: "AI Chatbot Assistant",
      description: "Have an interactive conversation with our AI to get personalized resume improvement tips in real-time.",
      
      benefits: [
        "Real-time suggestions",
        "Multiple question categories",
        "Contextual feedback",
        "Improvement recommendations"
      ]
    },
    {
      title: "Resume Parser",
      description: "Automatically extract and structure data from your resume in PDF or Word format.",
     
      benefits: [
        "Multi-format support (PDF, Word)",
        "Automatic data extraction",
        "Skill identification",
        "Experience extraction"
      ]
    },
    {
      title: "Performance Metrics",
      description: "Track your resume improvements over time and see exactly how your changes impact job match percentages.",
     
      benefits: [
        "Score tracking",
        "Progress visualization",
        "Comparison tools",
        "Historical data"
      ]
    },
    {
      title: "No Signup Required for Preview",
      description: "Try our analysis tool right away with a quick signup - no credit card needed, completely free!",
      
      benefits: [
        "Quick signup",
        "Free access",
        "No credit card",
        "Instant analysis"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Powerful Features</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Everything you need to create an impressive resume and land your dream job
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition p-8 border border-gray-100"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 mb-6">{feature.description}</p>
              
              <ul className="space-y-2">
                {feature.benefits.map((benefit, bidx) => (
                  <li key={bidx} className="flex items-start gap-3">
                    <span className="text-green-500 font-bold">✓</span>
                    <span className="text-gray-700 text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Comparison Section */}
        <div className="mt-20 bg-white rounded-2xl shadow-lg p-12">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Why Choose Us?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-green-600 mb-6">✓ Our Platform</h3>
              <ul className="space-y-3">
                <li className="flex gap-3 items-start">
                  <span className="text-green-500 font-bold">✓</span>
                  <span className="text-gray-700">AI-powered analysis</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-green-500 font-bold">✓</span>
                  <span className="text-gray-700">Real-time feedback</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-green-500 font-bold">✓</span>
                  <span className="text-gray-700">Job matching engine</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-green-500 font-bold">✓</span>
                  <span className="text-gray-700">100% free to use</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-green-500 font-bold">✓</span>
                  <span className="text-gray-700">Interactive chatbot</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-green-500 font-bold">✓</span>
                  <span className="text-gray-700">PDF & Word support</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-blue-600 mb-6">Impact</h3>
              <ul className="space-y-4">
                <li>
                  <div className="font-bold text-gray-900">+45% Better Match Rate</div>
                  <p className="text-gray-600 text-sm">After applying our improvement suggestions</p>
                </li>
                <li>
                  <div className="font-bold text-gray-900">+200+ Keywords Analyzed</div>
                  <p className="text-gray-600 text-sm">From job descriptions to identify matches</p>
                </li>
                <li>
                  <div className="font-bold text-gray-900">3+ Analysis Tabs</div>
                  <p className="text-gray-600 text-sm">Upload, Analyze, Match, and Chat features</p>
                </li>
                <li>
                  <div className="font-bold text-gray-900">Instant Results</div>
                  <p className="text-gray-600 text-sm">Get feedback in seconds, not days</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
