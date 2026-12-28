const { GoogleGenAI } = require('@google/genai');

const REVIEW_INSTRUCTIONS = [
  'Act as a careful code reviewer.',
  'Review submitted source for correctness, security, reliability, performance, and maintainability.',
  'Prioritize concrete defects over style preferences.',
  'For each finding, state severity, code location when possible, why it matters, and a practical fix.',
  'Do not claim code was executed or tested unless execution evidence is provided.',
  'If context is missing, state the limitation instead of guessing.',
  'Avoid inventing vulnerabilities, dependencies, or runtime behaviour.',
  'Finish with a concise summary and recommended tests.'
].join(' ');

async function reviewCode(code) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const error = new Error('GEMINI_API_KEY is not configured.');
    error.statusCode = 503;
    throw error;
  }

  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
    contents: code,
    config: {
      systemInstruction: REVIEW_INSTRUCTIONS,
      thinkingConfig: { thinkingBudget: 1 }
    }
  });

  return response.text || 'The model returned an empty review.';
}

module.exports = reviewCode;
