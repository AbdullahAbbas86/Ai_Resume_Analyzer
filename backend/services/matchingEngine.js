export const calculateMatchScore = (jobSkills, resumeSkills) => {
  if (!jobSkills || jobSkills.length === 0) return 100;
  
  const matchedSkills = resumeSkills.filter(skill =>
    jobSkills.some(jobSkill => 
      jobSkill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(jobSkill.toLowerCase())
    )
  );

  return Math.round((matchedSkills.length / jobSkills.length) * 100);
};

export const getMissingSkills = (jobSkills, resumeSkills) => {
  return jobSkills.filter(jobSkill =>
    !resumeSkills.some(resumeSkill =>
      jobSkill.toLowerCase().includes(resumeSkill.toLowerCase()) ||
      resumeSkill.toLowerCase().includes(jobSkill.toLowerCase())
    )
  );
};

export const rankCandidates = (candidates) => {
  return candidates.sort((a, b) => {
    // Sort by interview score first, then by match score
    if (b.interviewScore !== a.interviewScore) {
      return b.interviewScore - a.interviewScore;
    }
    return b.matchScore - a.matchScore;
  });
};
