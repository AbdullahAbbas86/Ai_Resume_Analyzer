import { useState } from 'react';

export default function Opportunities() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const jobs = [
    {
      id: 1,
      title: "Senior Full Stack Developer",
      company: "Tech Corp",
      location: "San Francisco, CA",
      salary: "$120k - $180k",
      type: "Full-time",
      skills: ["React", "Node.js", "MongoDB", "AWS"],
      description: "Looking for an experienced full stack developer to lead our engineering team.",
      postedDate: "2 days ago"
    },
    {
      id: 2,
      title: "Data Scientist",
      company: "AI Innovations",
      location: "Remote",
      salary: "$110k - $160k",
      type: "Full-time",
      skills: ["Python", "Machine Learning", "TensorFlow", "SQL"],
      description: "Join our data science team to build cutting-edge machine learning models.",
      postedDate: "1 week ago"
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "Design Studio",
      location: "New York, NY",
      salary: "$80k - $130k",
      type: "Full-time",
      skills: ["Figma", "Adobe XD", "User Research", "Prototyping"],
      description: "Create beautiful and intuitive user experiences for our products.",
      postedDate: "3 days ago"
    },
    {
      id: 4,
      title: "DevOps Engineer",
      company: "Cloud Systems",
      location: "Austin, TX",
      salary: "$100k - $150k",
      type: "Full-time",
      skills: ["Docker", "Kubernetes", "CI/CD", "AWS"],
      description: "Manage and optimize our cloud infrastructure and deployment pipelines.",
      postedDate: "5 days ago"
    },
    {
      id: 5,
      title: "Frontend Developer",
      company: "Web Services Inc",
      location: "Boston, MA",
      salary: "$90k - $140k",
      type: "Full-time",
      skills: ["React", "TypeScript", "CSS", "Testing"],
      description: "Build responsive and performant web applications using React.",
      postedDate: "1 day ago"
    },
    {
      id: 6,
      title: "Product Manager",
      company: "StartupXYZ",
      location: "Remote",
      salary: "$95k - $150k",
      type: "Full-time",
      skills: ["Product Strategy", "Analytics", "Leadership", "Communication"],
      description: "Lead product strategy and roadmap for our growing SaaS platform.",
      postedDate: "4 days ago"
    }
  ];

  const filters = [
    { value: 'all', label: 'All Jobs' },
    { value: 'fulltime', label: 'Full-time' },
    { value: 'remote', label: 'Remote' },
    { value: 'tech', label: 'Tech' }
  ];

  const filteredJobs = jobs.filter(job => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'fulltime') return job.type === 'Full-time';
    if (selectedFilter === 'remote') return job.location === 'Remote';
    if (selectedFilter === 'tech') return ['developer', 'engineer', 'scientist'].some(word => job.title.toLowerCase().includes(word));
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">🎯 Job Opportunities</h1>
          <p className="text-xl text-gray-700">
            Discover amazing job opportunities tailored for you
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {filters.map(filter => (
            <button
              key={filter.value}
              onClick={() => setSelectedFilter(filter.value)}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                selectedFilter === filter.value
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-600'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredJobs.map(job => (
            <div
              key={job.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition p-8 border border-gray-100 group"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition">
                    {job.title}
                  </h3>
                  <p className="text-gray-600 font-semibold">{job.company}</p>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                  {job.type}
                </span>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-gray-700">
                  <span>📍</span>
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <span>💰</span>
                  <span className="font-semibold">{job.salary}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <span>⏱️</span>
                  <span>Posted {job.postedDate}</span>
                </div>
              </div>

              <p className="text-gray-700 mb-6">{job.description}</p>

              {/* Skills */}
              <div className="mb-6">
                <label className="text-sm font-semibold text-gray-700 block mb-2">Required Skills:</label>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-sm border border-purple-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:shadow-lg transition">
                  ✨ Apply Now
                </button>
                <button className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition">
                  📊 Match Score
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <p className="text-gray-700">Active Job Postings</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">150+</div>
              <p className="text-gray-700">Companies</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-pink-600 mb-2">$120k</div>
              <p className="text-gray-700">Average Salary</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
