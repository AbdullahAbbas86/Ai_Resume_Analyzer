import axios from 'axios';

export const analyzeResumeWithAI = async (text) => {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an expert resume analyzer. Extract and analyze resume data.'
          },
          {
            role: 'user',
            content: `Analyze this resume and extract: education, skills, experience summary, and overall score (0-100). Return as JSON. Resume text:\n${text}`
          }
        ],
        temperature: 0.3,
        max_tokens: 1000
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return JSON.parse(response.data.choices[0].message.content);
  } catch (error) {
    console.error('AI Analysis Error:', error);
    throw new Error('Failed to analyze resume with AI');
  }
};

export const generateInterviewQuestions = async (skills, jobTitle) => {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an experienced technical interviewer. Generate interview questions.'
          },
          {
            role: 'user',
            content: `Generate 5 technical interview questions for a ${jobTitle} position with these skills: ${skills.join(', ')}. Return as JSON array with fields: question, topic, difficulty (EASY/MEDIUM/HARD).`
          }
        ],
        temperature: 0.7,
        max_tokens: 1500
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return JSON.parse(response.data.choices[0].message.content);
  } catch (error) {
    console.error('Question Generation Error:', error);
    throw new Error('Failed to generate interview questions');
  }
};

export const evaluateAnswer = async (question, answer, topic) => {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a technical expert evaluating interview answers. Be fair and provide constructive feedback.'
          },
          {
            role: 'user',
            content: `Question (${topic}): ${question}\n\nCandidate's Answer: ${answer}\n\nEvaluate this answer and provide: isCorrect (boolean), score (0-100), feedback (string). Return as JSON.`
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return JSON.parse(response.data.choices[0].message.content);
  } catch (error) {
    console.error('Answer Evaluation Error:', error);
    throw new Error('Failed to evaluate answer');
  }
};

export const suggestResumeImprovements = async (resumeText) => {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an expert career coach and resume optimization assistant.'
          },
          {
            role: 'user',
            content: `Review this resume content and provide 5 actionable improvement suggestions for clarity, keyword optimization, structure, and impact. Return as JSON { suggestions: [string] }. Resume text:\n${resumeText}`
          }
        ],
        temperature: 0.5,
        max_tokens: 600
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return JSON.parse(response.data.choices[0].message.content);
  } catch (error) {
    console.error('Resume Suggestion Error:', error);
    throw new Error('Failed to get resume improvement suggestions');
  }
};
