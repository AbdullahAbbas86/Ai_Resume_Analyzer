export const extractSkills = (text) => {
  // Common technical skills to look for
  const skillsList = [
    'JavaScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'PHP', 'Go', 'Rust',
    'React', 'Angular', 'Vue', 'Node.js', 'Express', 'Django', 'Spring',
    'MongoDB', 'MySQL', 'PostgreSQL', 'Oracle', 'Redis', 'Firebase',
    'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Jenkins',
    'Git', 'Linux', 'Windows', 'macOS', 'REST API', 'GraphQL',
    'HTML', 'CSS', 'SASS', 'TypeScript', 'SQL', 'NoSQL'
  ];

  const foundSkills = [];
  const textLower = text.toLowerCase();

  skillsList.forEach(skill => {
    if (textLower.includes(skill.toLowerCase())) {
      foundSkills.push(skill);
    }
  });

  return [...new Set(foundSkills)]; // Remove duplicates
};

export const extractEducation = (text) => {
  const degreePatterns = [
    /bachelor(?:'s)?.*(?:of\s+)?(?:science|arts|technology|engineering)?/gi,
    /master(?:'s)?.*(?:of\s+)?(?:science|arts|technology|engineering)?/gi,
    /phd|doctorate/gi,
    /diploma/gi
  ];

  const education = [];
  degreePatterns.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) {
      education.push(...matches);
    }
  });

  return [...new Set(education)];
};

export const calculateResumeScore = (extractedData) => {
  let score = 0;

  // Skills (max 40 points)
  if (extractedData.skills && extractedData.skills.length > 0) {
    score += Math.min(extractedData.skills.length * 5, 40);
  }

  // Education (max 20 points)
  if (extractedData.education && extractedData.education.length > 0) {
    score += 20;
  }

  // Experience (max 30 points)
  if (extractedData.experience && extractedData.experience.length > 0) {
    score += Math.min(extractedData.experience.length * 10, 30);
  }

  // Certifications (max 10 points)
  if (extractedData.certifications && extractedData.certifications.length > 0) {
    score += Math.min(extractedData.certifications.length * 5, 10);
  }

  return Math.min(score, 100);
};
