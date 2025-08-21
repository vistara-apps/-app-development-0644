import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-openai-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateEmbedding = async (text) => {
  try {
    const response = await openai.embeddings.create({
      model: 'text-embedding-ada-002',
      input: text,
    });
    return response.data[0].embedding;
  } catch (error) {
    console.error('Error generating embedding:', error);
    throw error;
  }
};

export const generateOutreachMessage = async (jobDescription, candidateProfile) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert recruiter. Generate a personalized, professional outreach message for a candidate based on the job description and their profile. Keep it concise, engaging, and highlight relevant skills.'
        },
        {
          role: 'user',
          content: `Job Description: ${jobDescription}\n\nCandidate Profile: ${JSON.stringify(candidateProfile)}\n\nGenerate a personalized outreach message:`
        }
      ],
      max_tokens: 300,
      temperature: 0.7
    });
    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error generating outreach message:', error);
    throw error;
  }
};

export const findSimilarCandidates = async (jobEmbedding, candidates) => {
  // Calculate cosine similarity between job embedding and candidate embeddings
  const similarities = candidates.map(candidate => {
    if (!candidate.skillsEmbedding) return { ...candidate, score: 0 };
    
    const similarity = cosineSimilarity(jobEmbedding, candidate.skillsEmbedding);
    return { ...candidate, score: Math.round(similarity * 100) };
  });
  
  return similarities.sort((a, b) => b.score - a.score);
};

function cosineSimilarity(a, b) {
  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dotProduct / (magnitudeA * magnitudeB);
}